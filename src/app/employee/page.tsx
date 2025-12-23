'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { LogOut, Clock, AlertCircle, CheckCircle2, Menu, X } from 'lucide-react';
import TaskCard from '@/components/TaskCard';
import Navbar from '@/components/Navbar';

interface Task {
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
}

export default function EmployeeDashboard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'in-progress' | 'completed' | 'overdue'>('all');
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (!storedUser || !token) {
      router.push('/login');
      return;
    }

    setUser(JSON.parse(storedUser));
    fetchTasks(token);

    // Poll for task updates every 3 seconds so employees see their updates reflected
    const interval = setInterval(() => {
      fetchTasks(token);
    }, 3000);

    return () => clearInterval(interval);
  }, [router]);

  const fetchTasks = async (token: string) => {
    try {
      setFetchError(null);
      const response = await fetch('/api/tasks', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        const message = err?.error || `Failed to fetch tasks: ${response.status}`;
        console.error(message);
        setFetchError(message);
        setTasks([]);
        setLoading(false);
        return;
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        console.error('Unexpected tasks response:', data);
        setFetchError('Unexpected tasks response from server');
        setTasks([]);
      } else {
        setTasks(data);
      }
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
      setFetchError('Failed to fetch tasks');
      setTasks([]);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  const filteredTasks = filter === 'all' ? tasks : tasks.filter((t) => t.status === filter);

  const safeTasks = Array.isArray(tasks) ? tasks : [];
  const stats = {
    total: safeTasks.length,
    pending: safeTasks.filter((t) => t.status === 'pending').length,
    inProgress: safeTasks.filter((t) => t.status === 'in-progress').length,
    completed: safeTasks.filter((t) => t.status === 'completed').length,
    overdue: safeTasks.filter((t) => t.status === 'overdue').length,
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400 mx-auto mb-4"></div>
          <p className="text-gray-300">Loading mission control...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-black">
      <Navbar user={user} onLogout={handleLogout} />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Welcome section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome back, <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">{user?.fullName}</span>
          </h1>
          <p className="text-gray-400">Your mission dashboard - {new Date().toLocaleDateString()}</p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total Tasks', value: stats.total, icon: '📋', color: 'from-blue-500 to-cyan-500' },
            { label: 'Pending', value: stats.pending, icon: '⏳', color: 'from-yellow-500 to-orange-500' },
            { label: 'In Progress', value: stats.inProgress, icon: '🚀', color: 'from-purple-500 to-pink-500' },
            { label: 'Completed', value: stats.completed, icon: '✅', color: 'from-green-500 to-emerald-500' },
            { label: 'Overdue', value: stats.overdue, icon: '🚨', color: 'from-red-500 to-pink-500' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05, y: -5 }}
              className={`bg-gradient-to-br ${stat.color} p-6 rounded-xl text-white shadow-lg`}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="text-sm opacity-90">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {(['all', 'pending', 'in-progress', 'completed', 'overdue'] as const).map((f) => (
            <motion.button
              key={f}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-full font-semibold transition whitespace-nowrap ${
                filter === f
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {f.toUpperCase()}
            </motion.button>
          ))}
        </div>

        {/* Tasks grid */}
        {filteredTasks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTasks.map((task, idx) => (
              <motion.div
                key={task._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <TaskCard task={task} userRole="employee" onUpdate={() => fetchTasks(localStorage.getItem('token')!)} />
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">🎯</div>
            <p className="text-gray-400 text-lg">No {filter === 'all' ? 'tasks' : filter + ' tasks'} at this time.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
