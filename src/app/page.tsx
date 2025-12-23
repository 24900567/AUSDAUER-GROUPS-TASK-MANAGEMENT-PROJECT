'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Rocket, Users, BarChart3, Bell, Lock, Zap } from 'lucide-react';

const features = [
  {
    icon: Rocket,
    title: 'Mission-Control Interface',
    description: 'Experience a cutting-edge task management system designed for real-time control and urgency.',
  },
  {
    icon: Users,
    title: 'Role-Based Dashboards',
    description: 'Employees and Chairs each have tailored views suited to their specific responsibilities.',
  },
  {
    icon: BarChart3,
    title: 'Performance Analytics',
    description: 'Track completion rates, performance scores, and team leaderboards in real-time.',
  },
  {
    icon: Lock,
    title: 'Chair Security',
    description: 'Enhanced authentication with secret password requirement for executive access.',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description: 'Get instant alerts for task assignments, priority changes, and approaching deadlines.',
  },
  {
    icon: Zap,
    title: 'Fast & Responsive',
    description: 'Built with Next.js for lightning-fast performance and seamless experience.',
  },
];

export default function Home() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user) {
      setIsAuthenticated(true);
      const parsedUser = JSON.parse(user);
      router.push(parsedUser.role === 'employee' ? '/employee' : '/chair');
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-black overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2"
          >
            <Link href="/" className="flex items-center">
              <Image src="/ausdauer-logo.png" alt="Ausdauer" width={200} height={48} className="object-contain h-12" />
            </Link>
          </motion.div>
          <div className="hidden sm:flex items-center gap-6">
            <a href="#features" className="text-gray-300 hover:text-white transition text-sm">Features</a>
            <a href="#about" className="text-gray-300 hover:text-white transition text-sm">About</a>
          </div>
        </nav>

        {/* Hero section */}
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="inline-block px-4 py-2 bg-purple-500/20 border border-purple-500/50 rounded-full mb-6">
              <p className="text-sm text-purple-300 font-semibold">🚀 Mission Control Activated</p>
            </div>
            <h1 className="text-6xl md:text-7xl font-black mb-6 leading-tight">
              Task Management
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Reimagined
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
              Take control of your team&apos;s workflow with Ausdauer Portal—a mission-control themed task management system designed for modern organizations.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-purple-500/50 transition"
              >
                Login to Portal
              </motion.button>
            </Link>
            <Link href="/signup">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 border border-white/20 text-white font-bold rounded-lg hover:bg-white/20 transition"
              >
                Create Account
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Features section */}
        <div id="features" className="max-w-7xl mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-white mb-4">Powerful Features</h2>
            <p className="text-gray-400 text-lg">Everything you need to manage tasks effectively</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 hover:border-white/20 transition group"
              >
                <div className="mb-4 p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg w-fit group-hover:scale-110 transition">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* About section */}
        <div id="about" className="max-w-4xl mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-12"
          >
            <h2 className="text-3xl font-bold text-white mb-6">About Ausdauer Portal</h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Ausdauer Portal is built for organizations that demand excellence in task management. With a mission-control interface, it brings clarity, urgency, and accountability to every project.
              </p>
              <p>
                Whether you&apos;re an employee tracking your daily tasks or a chair overseeing team performance, our platform provides the insights and tools you need to succeed.
              </p>
              <p>
                Experience real-time notifications, performance analytics, secure authentication, and a beautiful interface that makes task management feel like commanding a spaceship.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="max-w-7xl mx-auto px-4 py-12 border-t border-white/10 mt-12">
          <div className="text-center">
            <p className="text-gray-400 text-sm">© 2025 Ausdauer Groups. All rights reserved.</p>
            <p className="text-gray-500 text-xs mt-2">Designed with Mission Control Precision</p>
          </div>
        </div>
      </div>
    </div>
  );
}
