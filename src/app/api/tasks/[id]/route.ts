import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { Task, Notification } from '@/models';
import { verifyToken } from '@/lib/auth';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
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

    const { status, progress, comment, priority } = await request.json();
    const task = await Task.findById(id);

    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    // Check authorization
    if (decoded.role === 'employee' && !task.assignedTo.includes(decoded.userId)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    // Update task
    if (progress !== undefined) {
      // ensure numeric
      const p = Number(progress);
      task.progress = isNaN(p) ? task.progress : p;
      // auto-mark completed when progress reaches 100
      if (task.progress >= 100) {
        task.progress = 100;
        task.status = 'completed';
      }
    }
    if (status) task.status = status;
    if (priority && decoded.role === 'chair') {
      const oldPriority = task.priority;
      task.priority = priority;
      if (oldPriority !== priority) {
        for (const userId of task.assignedTo) {
          await Notification.create({
            userId,
            type: 'priority-changed',
            message: `Task priority changed to ${priority}: ${task.title}`,
            taskId: task._id,
          });
        }
      }
    }

    // Add comment
    if (comment) {
      task.comments.push({
        userId: decoded.userId,
        text: comment,
        createdAt: new Date(),
      });
    }

    const saved = await task.save();

    // If task just completed, create notifications for assigned users
    if (saved.status === 'completed') {
      for (const userId of saved.assignedTo) {
        await Notification.create({
          userId,
          type: 'task-completed',
          message: `Task completed: ${saved.title}`,
          taskId: saved._id,
        });
      }
    }

    return NextResponse.json(saved, { status: 200 });
  } catch (error) {
    console.error('Update task error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const token = request.headers.get('authorization')?.split(' ')[1];
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded || decoded.role !== 'chair') {
      return NextResponse.json({ error: 'Only chairs can delete tasks' }, { status: 403 });
    }

    await dbConnect();

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Task deleted' }, { status: 200 });
  } catch (error) {
    console.error('Delete task error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
