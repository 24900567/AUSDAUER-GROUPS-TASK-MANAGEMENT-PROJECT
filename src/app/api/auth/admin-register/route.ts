import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { User } from '@/models';
import { hashPassword, createToken } from '@/lib/auth';

// Admin registration - Create super user
export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const { email, password, fullName, adminSecret } = await request.json();

    // Validate input
    if (!email || !password || !fullName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Verify admin secret key
    const ADMIN_SECRET = process.env.ADMIN_SECRET_KEY || 'admin-super-secret-2025';
    if (adminSecret !== ADMIN_SECRET) {
      return NextResponse.json(
        { error: 'Invalid admin secret key' },
        { status: 401 }
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create admin user
    const adminUser = new User({
      email,
      password: hashedPassword,
      fullName,
      role: 'admin',
      status: 'active',
    });

    await adminUser.save();

    // Create token with admin role
    const token = createToken(adminUser._id.toString(), 'admin');

    return NextResponse.json(
      {
        message: 'Admin user created successfully',
        user: {
          id: adminUser._id,
          email: adminUser.email,
          fullName: adminUser.fullName,
          role: adminUser.role,
          status: adminUser.status,
        },
        token,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Admin registration error:', error);
    return NextResponse.json(
      { error: 'Failed to create admin user' },
      { status: 500 }
    );
  }
}
