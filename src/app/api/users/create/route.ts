import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { User } from '@/models';
import { hashPassword, createToken, verifyToken } from '@/lib/auth';

// Create new user (admin only)
export async function POST(request: NextRequest) {
  try {
    // Verify admin token
    const token = request.headers.get('authorization')?.split(' ')[1];
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== 'admin') {
      return NextResponse.json(
        { error: 'Only admin can create users' },
        { status: 403 }
      );
    }

    await dbConnect();

    const { email, password, fullName, role, department, chairSecret } = await request.json();

    // Validate input
    if (!email || !password || !fullName || !role) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate chair secret for chair role
    if (role === 'chair') {
      const CHAIR_SECRET = process.env.CHAIR_SECRET_PASS || 'ausdauer-chair-2025';
      if (chairSecret !== CHAIR_SECRET) {
        return NextResponse.json(
          { error: 'Invalid chair secret password' },
          { status: 401 }
        );
      }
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

    // Create user
    const newUser = new User({
      email,
      password: hashedPassword,
      fullName,
      role,
      department: department || '',
      status: 'active',
    });

    await newUser.save();

    // Generate token
    const userToken = createToken(newUser._id.toString(), newUser.role);

    return NextResponse.json(
      {
        message: `${role === 'employee' ? 'Employee' : 'Chair'} created successfully`,
        user: {
          id: newUser._id,
          email: newUser.email,
          fullName: newUser.fullName,
          role: newUser.role,
          department: newUser.department,
        },
        token: userToken,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create user error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
