import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { User, Task, Notification } from '@/models';
import { verifyToken } from '@/lib/auth';

export async function GET(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.split(' ')[1];
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    await dbConnect();

    if (decoded.role === 'employee') {
      const tasks = await Task.find({ assignedTo: { $in: [decoded.userId] } })
        .populate('assignedBy', 'fullName email')
        .populate('assignedTo', 'fullName email')
        .sort({ deadline: 1 });
      return NextResponse.json(tasks);
    } else {
      const tasks = await Task.find()
        .populate('assignedBy', 'fullName email')
        .populate('assignedTo', 'fullName email')
        .sort({ deadline: 1 });
      return NextResponse.json(tasks);
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('Get tasks error:', errorMessage);
    console.error('Full error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: errorMessage },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = request.headers.get('authorization')?.split(' ')[1];
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== 'chair') {
      return NextResponse.json({ error: 'Only chairs can create tasks' }, { status: 403 });
    }

    await dbConnect();

    const { title, description, assignedTo, priority, deadline } = await request.json();

    const task = new Task({
      title,
      description,
      assignedTo,
      assignedBy: decoded.userId,
      priority,
      deadline: new Date(deadline),
    });

    await task.save();

    // Create notifications for assigned users
    for (const userId of assignedTo) {
      await Notification.create({
        userId,
        type: 'task-assigned',
        message: `You have been assigned a new task: ${title}`,
        taskId: task._id,
      });
    }

    return NextResponse.json(task, { status: 201 });
  } catch (error) {
    console.error('Create task error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
