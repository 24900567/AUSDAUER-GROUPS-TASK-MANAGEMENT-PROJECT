'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Users, BarChart3 } from 'lucide-react';
import Navbar from '@/components/Navbar';

interface TeamStats {
  totalEmployees: number;
  tasksAssigned: number;
  tasksCompleted: number;
  averageCompletionRate: number;
  teamHealth: string;
}

export default function TeamOverviewPage() {
  const [stats, setStats] = useState<TeamStats>({
    totalEmployees: 0,
    tasksAssigned: 0,
    tasksCompleted: 0,
    averageCompletionRate: 0,
    teamHealth: 'Good',
  });
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (!storedUser || !token) {
      router.push('/login');
      return;
    }

    const parsedUser = JSON.parse(storedUser);
    if (parsedUser.role !== 'chair') {
      router.push('/employee');
      return;
    }

    setUser(parsedUser);
    fetchTeamStats(token);

    // Poll team stats so chairs see updates when employees update tasks
    const interval = setInterval(() => {
      fetchTeamStats(token);
    }, 5000);

    return () => clearInterval(interval);
  }, [router]);

  const fetchTeamStats = async (token: string) => {
    try {
      const response = await fetch('/api/tasks', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const tasks = await response.json();

      const usersResponse = await fetch('/api/users', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const users = await usersResponse.json();

      const completed = tasks.filter((t: any) => t.status === 'completed').length;
      const rate = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;

      setStats({
        totalEmployees: users.length,
        tasksAssigned: tasks.length,
        tasksCompleted: completed,
        averageCompletionRate: rate,
        teamHealth: rate > 75 ? 'Excellent' : rate > 50 ? 'Good' : 'Needs Attention',
      });
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch team stats:', error);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-black flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400 mx-auto mb-4"></div>
          <p className="text-gray-300">Loading team overview...</p>
        </div>
      </div>
    );
  }

  const healthColor = stats.teamHealth === 'Excellent' ? 'from-green-500 to-emerald-500' : stats.teamHealth === 'Good' ? 'from-blue-500 to-cyan-500' : 'from-red-500 to-pink-500';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-black">
      <Navbar user={user} onLogout={handleLogout} />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-8 h-8 text-blue-400" />
            <h1 className="text-4xl font-bold text-white">Team Overview</h1>
          </div>
          <p className="text-gray-400">Real-time team performance metrics</p>
        </motion.div>

        {/* Health indicator */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`bg-gradient-to-r ${healthColor} p-8 rounded-xl mb-8 text-white shadow-lg`}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Team Health</h2>
              <p className="text-lg opacity-90">{stats.teamHealth}</p>
            </div>
            <BarChart3 className="w-16 h-16 opacity-80" />
          </div>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Team Members', value: stats.totalEmployees, icon: '👥', color: 'from-blue-500 to-cyan-500' },
            { label: 'Tasks Assigned', value: stats.tasksAssigned, icon: '📋', color: 'from-purple-500 to-pink-500' },
            { label: 'Tasks Completed', value: stats.tasksCompleted, icon: '✅', color: 'from-green-500 to-emerald-500' },
            { label: 'Completion Rate', value: `${stats.averageCompletionRate}%`, icon: '📈', color: 'from-orange-500 to-red-500' },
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

        {/* Status filters */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {['all', 'pending', 'in-progress', 'completed', 'overdue'].map((status) => (
            <motion.button
              key={status}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStatusFilter(status)}
              className={`px-6 py-2 rounded-full font-semibold transition whitespace-nowrap ${
                statusFilter === status
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {status.toUpperCase()}
            </motion.button>
          ))}
        </div>

        {/* Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8"
        >
          <h3 className="text-xl font-bold text-white mb-4">Team Insights</h3>
          <div className="space-y-3 text-gray-300">
            <p>📊 <span className="text-white font-semibold">{stats.averageCompletionRate}%</span> of all assigned tasks have been completed</p>
            <p>🎯 <span className="text-white font-semibold">{stats.totalEmployees}</span> team members are actively working</p>
            <p>⏱️ Average time to completion is being tracked and optimized</p>
            <p>🚀 Team is {stats.teamHealth === 'Excellent' ? 'exceeding targets' : stats.teamHealth === 'Good' ? 'meeting targets' : 'below targets'}</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
