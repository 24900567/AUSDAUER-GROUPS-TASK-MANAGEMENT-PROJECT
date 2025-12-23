'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Trophy, Medal } from 'lucide-react';
import Navbar from '@/components/Navbar';

interface Performance {
  userId: any;
  tasksCompleted: number;
  totalTasksAssigned: number;
  score: number;
  onTimeCompletion: number;
}

export default function LeaderboardPage() {
  const [leaderboard, setLeaderboard] = useState<Performance[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (!storedUser || !token) {
      router.push('/login');
      return;
    }

    const parsedUser = JSON.parse(storedUser);
    setUser(parsedUser);
    fetchLeaderboard(token);
  }, [router]);

  const fetchLeaderboard = async (token: string) => {
    try {
      const response = await fetch('/api/leaderboard', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      setLeaderboard(data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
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
          <p className="text-gray-300">Loading leaderboard...</p>
        </div>
      </div>
    );
  }

  const medals = [
    { emoji: '🥇', color: 'from-yellow-400 to-yellow-600' },
    { emoji: '🥈', color: 'from-gray-300 to-gray-500' },
    { emoji: '🥉', color: 'from-orange-400 to-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-black">
      <Navbar user={user} onLogout={handleLogout} />

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trophy className="w-10 h-10 text-yellow-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              Performance Leaderboard
            </h1>
            <Trophy className="w-10 h-10 text-yellow-400" />
          </div>
          <p className="text-gray-400">Top performing team members</p>
        </motion.div>

        {/* Leaderboard */}
        <div className="space-y-3">
          {leaderboard.map((entry, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-gradient-to-r ${idx < 3 ? medals[idx].color : 'from-blue-500/20 to-purple-500/20'} p-6 rounded-xl border ${idx < 3 ? 'border-white/30' : 'border-white/10'} backdrop-blur-md`}
            >
              <div className="flex items-center gap-4">
                {/* Rank */}
                <div className="text-4xl font-bold text-white w-16 text-center">
                  {idx < 3 ? medals[idx].emoji : `#${idx + 1}`}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white">{entry.userId?.fullName}</h3>
                  <p className="text-sm text-gray-300">{entry.userId?.email}</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 text-right">
                  <div>
                    <p className="text-2xl font-bold text-white">{entry.tasksCompleted}</p>
                    <p className="text-xs text-gray-400">Tasks Completed</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">{Math.round(entry.onTimeCompletion)}%</p>
                    <p className="text-xs text-gray-400">On Time</p>
                  </div>
                </div>

                {/* Score */}
                <div className="text-center pl-4 border-l border-white/20">
                  <p className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    {Math.round(entry.score)}
                  </p>
                  <p className="text-xs text-gray-400">Score</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {leaderboard.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Trophy className="w-16 h-16 text-gray-400 mx-auto mb-4 opacity-50" />
            <p className="text-gray-400 text-lg">No performance data available yet.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
