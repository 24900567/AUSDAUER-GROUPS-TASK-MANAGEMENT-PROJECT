'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, AlertCircle, CheckCircle2, ChevronDown, Save, RotateCcw } from 'lucide-react';
import { useEffect } from 'react';

interface TaskCardProps {
  task: {
    _id: string;
    title: string;
    description: string;
    assignedBy?: { _id?: string; fullName?: string; email?: string };
    assignedTo?: { _id?: string; fullName?: string; email?: string }[];
    priority: 'low' | 'medium' | 'high' | 'critical';
    status: 'pending' | 'in-progress' | 'completed' | 'overdue';
    deadline: string;
    progress: number;
    comments: any[];
  };
  userRole: 'employee' | 'chair';
  onUpdate?: () => void; // callback to refresh parent
}

const priorityColors: Record<string, string> = {
  low: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  medium: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  high: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  critical: 'bg-red-500/20 text-red-300 border-red-500/30',
};

const statusIcons: Record<string, React.ReactNode> = {
  'pending': <Clock className="w-4 h-4" />,
  'in-progress': <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2 }}><AlertCircle className="w-4 h-4" /></motion.div>,
  'completed': <CheckCircle2 className="w-4 h-4" />,
  'overdue': <AlertCircle className="w-4 h-4" />,
};

export default function TaskCard({ task, userRole, onUpdate }: TaskCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  
  // Local state for edits
  const [formData, setFormData] = useState({
    progress: task.progress,
    status: task.status,
  });

  // keep local form data in sync when parent task prop changes
  useEffect(() => {
    setFormData({ progress: task.progress, status: task.status });
  }, [task.progress, task.status]);

  const deadline = new Date(task.deadline);
  const now = new Date();
  const daysLeft = Math.ceil((deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  const handleAddComment = async () => {
    if (!newComment.trim()) return;

    const token = localStorage.getItem('token');
    setUpdating(true);
    try {
      await fetch(`/api/tasks/${task._id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ comment: newComment }),
      });
      setNewComment('');
      setMessage({ type: 'success', text: '✅ Comment added!' });
      setTimeout(() => setMessage(null), 2000);
      onUpdate?.();
    } catch (error) {
      console.error('Failed to add comment:', error);
      setMessage({ type: 'error', text: '❌ Failed to add comment' });
    } finally {
      setUpdating(false);
    }
  };

  const handleUpdateTask = async () => {
    const token = localStorage.getItem('token');
    setUpdating(true);
    try {
      const response = await fetch(`/api/tasks/${task._id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          progress: formData.progress,
          status: formData.status,
        }),
      });

      if (response.ok) {
        setMessage({ type: 'success', text: '✅ Task updated! Chair will see in ~5 seconds' });
        setEditMode(false);
        setTimeout(() => setMessage(null), 3000);
        onUpdate?.();
      } else {
        setMessage({ type: 'error', text: '❌ Failed to update task' });
      }
    } catch (error) {
      console.error('Failed to update task:', error);
      setMessage({ type: 'error', text: '❌ Connection error' });
    } finally {
      setUpdating(false);
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition"
    >
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-white mb-2">{task.title}</h3>
            <p className="text-sm text-gray-400 line-clamp-2">{task.description}</p>
            <div className="text-xs text-gray-400 mt-2 space-y-1">
              <p>Assigned to: <span className="font-semibold text-white">{task.assignedTo && task.assignedTo.length > 0 ? task.assignedTo.map((u: any) => u?.fullName ?? '—').join(', ') : '—'}</span></p>
              <p>Assigned by: <span className="font-semibold text-white">{task.assignedBy?.fullName ?? '—'}</span></p>
            </div>
          </div>
          <div className="ml-4 flex items-center gap-2">
            {userRole === 'employee' && (
              <button
                onClick={() => setEditMode((s) => !s)}
                className={`px-3 py-1 text-xs rounded-md font-semibold ${editMode ? 'bg-white/10 text-white' : 'bg-white/5 text-gray-200'}`}
              >
                {editMode ? 'Editing' : 'Edit'}
              </button>
            )}
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => setExpanded(!expanded)}
            >
              <ChevronDown
                className={`w-5 h-5 text-gray-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
              />
            </motion.button>
          </div>
        </div>

        {/* Priority badge */}
        <div className="flex items-center gap-3">
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${priorityColors[task.priority]}`}>
            {task.priority.toUpperCase()}
          </span>
          <span className="text-xs text-gray-400">{statusIcons[task.status]}</span>
        </div>
      </div>

      {/* Deadline and progress */}
      <div className="px-6 py-4 space-y-3 border-b border-white/10">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-400">Progress</span>
          <span className="text-sm font-semibold text-white">{task.progress}%</span>
        </div>
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${task.progress}%` }}
            transition={{ duration: 0.5 }}
            className="h-full bg-gradient-to-r from-blue-400 to-purple-400"
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Deadline</span>
          <span className={`font-semibold ${daysLeft < 0 ? 'text-red-400' : daysLeft < 3 ? 'text-yellow-400' : 'text-green-400'}`}>
            {daysLeft < 0 ? `Overdue by ${Math.abs(daysLeft)} days` : daysLeft === 0 ? 'Due today' : `${daysLeft} days left`}
          </span>
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="px-6 py-4 space-y-4 border-t border-white/10"
        >
          {/* Edit controls for employee */}
          {editMode && userRole === 'employee' && (
            <div className="space-y-3 bg-white/3 p-4 rounded-lg">
              <h4 className="text-sm font-semibold text-white">Update Progress & Status</h4>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={formData.progress}
                  onChange={(e) => setFormData((s) => ({ ...s, progress: Number(e.target.value) }))}
                  className="flex-1"
                />
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={formData.progress}
                  onChange={(e) => setFormData((s) => ({ ...s, progress: Number(e.target.value) }))}
                  className="w-20 px-2 py-1 bg-white/5 rounded text-sm text-white"
                />
              </div>

              <div className="flex items-center gap-3">
                <label className="text-sm text-gray-300">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData((s) => ({ ...s, status: e.target.value as any }))}
                  className="px-3 py-1 bg-white/5 rounded text-sm text-white"
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                  <option value="overdue">Overdue</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleUpdateTask}
                  disabled={updating}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-semibold hover:bg-green-600 transition disabled:opacity-50"
                >
                  {updating ? 'Saving...' : 'Save'}
                </button>
                <button
                  onClick={() => { setFormData({ progress: task.progress, status: task.status }); setEditMode(false); }}
                  className="px-4 py-2 bg-white/5 text-white rounded-lg text-sm font-semibold hover:bg-white/10 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
          {/* Comments */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-3">Comments ({task.comments.length})</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto mb-3">
              {task.comments.map((comment, idx) => (
                <div key={idx} className="bg-white/5 p-3 rounded-lg">
                  <p className="text-xs text-gray-400 mb-1">{new Date(comment.createdAt).toLocaleDateString()}</p>
                  <p className="text-sm text-gray-300">{comment.text}</p>
                </div>
              ))}
            </div>

            {userRole === 'employee' && (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-400"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAddComment}
                  className="px-4 py-2 bg-purple-500 text-white rounded-lg text-sm font-semibold hover:bg-purple-600 transition"
                >
                  Send
                </motion.button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
