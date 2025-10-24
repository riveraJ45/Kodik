
"use client"

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

interface CourseLevelIndicatorProps {
  level: 'beginner' | 'intermediate' | 'advanced'
  showLabel?: boolean
}

const levelConfig = {
  beginner: {
    label: 'Новичок',
    stars: 1,
    color: 'text-green-500',
    bgColor: 'bg-green-100',
    description: 'Отлично для начинающих'
  },
  intermediate: {
    label: 'Опытный',
    stars: 2,
    color: 'text-orange-500',
    bgColor: 'bg-orange-100',
    description: 'Требует базовых знаний'
  },
  advanced: {
    label: 'Мастер',
    stars: 3,
    color: 'text-purple-500',
    bgColor: 'bg-purple-100',
    description: 'Для продвинутых'
  }
}

export default function CourseLevelIndicator({ level, showLabel = true }: CourseLevelIndicatorProps) {
  const config = levelConfig[level]

  return (
    <div className="flex items-center gap-2">
      <div className={`flex items-center gap-1 ${config.bgColor} px-3 py-1 rounded-full`}>
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: i < config.stars ? 1 : 0.3, scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Star
              className={`w-4 h-4 ${i < config.stars ? config.color : 'text-gray-300'}`}
              fill={i < config.stars ? 'currentColor' : 'none'}
            />
          </motion.div>
        ))}
      </div>
      
      {showLabel && (
        <div className="text-sm">
          <p className={`font-semibold ${config.color}`}>{config.label}</p>
          <p className="text-xs text-gray-500">{config.description}</p>
        </div>
      )}
    </div>
  )
}
