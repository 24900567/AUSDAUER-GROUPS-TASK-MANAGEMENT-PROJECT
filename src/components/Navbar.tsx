'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, LogOut, Menu } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface NavbarProps {
  user?: any;
  onLogout?: () => void;
}

export default function Navbar({ user, onLogout }: NavbarProps) {
  const [showMenu, setShowMenu] = useState(false);
  
  // Get user from localStorage if not passed as prop
  const userRole = user?.role || (typeof window !== 'undefined' ? localStorage.getItem('userRole') : null);
  
  const getDashboardLink = () => {
    if (userRole === 'admin') return '/admin';
    if (userRole === 'employee') return '/employee';
    if (userRole === 'chair') return '/chair';
    return '/';
  };

  return (
    <nav className="bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo (image with visually-hidden text fallback for accessibility) */}
        <Link href={getDashboardLink()}>
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-3 cursor-pointer">
            <Image
              src="/ausdauer-logo.png"
              alt="Ausdauer Portal"
              width={200}
              height={48}
              priority
              className="h-12 w-auto object-contain"
            />
            <span className="sr-only">AUSDAUER PORTAL</span>
          </motion.div>
        </Link>

        {/* Center navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link href={getDashboardLink()} className="text-gray-300 hover:text-white transition text-sm font-medium">
            Dashboard
          </Link>
          {(userRole === 'chair' || userRole === 'admin') && (
            <>
              {userRole === 'chair' && (
                <>
                  <Link href="/chair/team" className="text-gray-300 hover:text-white transition text-sm font-medium">
                    Team Overview
                  </Link>
                  <Link href="/chair/leaderboard" className="text-gray-300 hover:text-white transition text-sm font-medium">
                    Leaderboard
                  </Link>
                </>
              )}
            </>
          )}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="relative p-2 text-gray-300 hover:text-white transition"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-300 border border-red-500/30 rounded-lg hover:bg-red-500/30 transition text-sm font-semibold"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            className="md:hidden p-2 text-gray-300 hover:text-white transition"
            onClick={() => setShowMenu(!showMenu)}
          >
            <Menu className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      {/* Mobile menu */}
      {showMenu && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden border-t border-white/10 bg-white/5 p-4 space-y-3"
        >
          <Link href={getDashboardLink()} className="block text-gray-300 hover:text-white transition text-sm">
            Dashboard
          </Link>
          {userRole === 'chair' && (
            <>
              <Link href="/chair/team" className="block text-gray-300 hover:text-white transition text-sm">
                Team Overview
              </Link>
              <Link href="/chair/leaderboard" className="block text-gray-300 hover:text-white transition text-sm">
                Leaderboard
              </Link>
            </>
          )}
        </motion.div>
      )}
    </nav>
  );
}
