
"use client"

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Users, BookOpen, Trophy } from 'lucide-react'

export default function LiveStats() {
  const [onlineUsers, setOnlineUsers] = useState(0)
  const [recentSignups, setRecentSignups] = useState(0)

  useEffect(() => {
    // Simulate live stats
    setOnlineUsers(Math.floor(Math.random() * 50) + 20)
    
    const interval = setInterval(() => {
      setOnlineUsers(prev => Math.max(15, prev + Math.floor(Math.random() * 5) - 2))
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => {
      setRecentSignups(Math.floor(Math.random() * 10) + 3)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="fixed bottom-8 left-8 z-40 space-y-3 hidden lg:block">
      {/* Online users */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-4 rounded-xl shadow-lg"
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <Users className="w-5 h-5 text-purple-500" />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"
            />
          </div>
          <div>
            <p className="text-xs text-gray-500">Сейчас на сайте</p>
            <p className="font-bold text-gray-800">{onlineUsers} родителей</p>
          </div>
        </div>
      </motion.div>

      {/* Recent signups */}
      {recentSignups > 0 && (
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ delay: 1 }}
          className="glass-card p-4 rounded-xl shadow-lg bg-gradient-to-br from-orange-50 to-orange-100"
        >
          <div className="flex items-center gap-3">
            <Trophy className="w-5 h-5 text-orange-500" />
            <div>
              <p className="text-xs text-orange-700">За последний час</p>
              <p className="font-bold text-orange-900">{recentSignups} записались</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
