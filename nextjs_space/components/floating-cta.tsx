
"use client"

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { X, Sparkles, ArrowRight, Gamepad2, Trophy } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300 && !isDismissed) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isDismissed])

  if (isDismissed) return null

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="fixed top-32 right-4 z-50"
        >
          <motion.div
            animate={{ 
              y: [0, -12, 0],
              rotate: [0, 2, -2, 0]
            }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              ease: "easeInOut",
              repeatDelay: 0.5
            }}
            className="relative"
          >
            {/* Enhanced glow effect */}
            <motion.div 
              className="absolute -inset-2 bg-gradient-to-r from-yellow-400 via-orange-400 to-orange-500 rounded-3xl blur-2xl"
              animate={{ 
                opacity: [0.4, 0.7, 0.4],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 2.5, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <div className="relative bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 text-gray-900 p-5 rounded-3xl shadow-2xl border-3 border-yellow-300 max-w-xs">
              <button
                onClick={() => setIsDismissed(true)}
                className="absolute -top-3 -right-3 bg-white text-gray-700 rounded-full p-1.5 shadow-xl hover:bg-gray-100 transition-all hover:rotate-90 duration-300 z-10"
              >
                <X className="w-4 h-4" />
              </button>
              
              {/* Decorative stars */}
              <motion.div 
                className="absolute -top-2 -left-2"
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <Sparkles className="w-6 h-6 text-white drop-shadow-lg" />
              </motion.div>

              <motion.div 
                className="absolute -bottom-2 -right-2"
                animate={{ 
                  rotate: [360, 0],
                  scale: [1, 1.3, 1]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                <Trophy className="w-6 h-6 text-white drop-shadow-lg" />
              </motion.div>
              
              <div className="flex items-start gap-3">
                <motion.div
                  animate={{ 
                    rotate: [0, 15, -15, 0],
                    scale: [1, 1.15, 1]
                  }}
                  transition={{ 
                    duration: 2.5, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    repeatDelay: 0.3
                  }}
                  className="bg-white/30 backdrop-blur-sm p-3 rounded-2xl shadow-lg"
                >
                  <Gamepad2 className="w-7 h-7 text-gray-900" />
                </motion.div>
                
                <div className="flex-1">
                  <motion.p 
                    className="font-black text-base mb-1.5 drop-shadow-sm"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    🎮 Пройди Квиз!
                  </motion.p>
                  <p className="text-sm font-bold text-gray-800 mb-3 leading-tight drop-shadow-sm">
                    Узнай какой курс подходит твоему ребёнку
                  </p>
                  
                  <Button
                    asChild
                    size="sm"
                    className="w-full bg-gray-900 text-yellow-400 hover:bg-gray-800 font-bold group shadow-xl border-2 border-gray-800 hover:scale-105 transition-all duration-300"
                  >
                    <Link href="/quiz" className="flex items-center justify-center gap-2">
                      <motion.span
                        animate={{ x: [0, 3, 0] }}
                        transition={{ 
                          duration: 1.5, 
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        Начать игру
                      </motion.span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>
              
              {/* Animated dots */}
              <div className="absolute top-3 right-14 flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      scale: [1, 1.5, 1], 
                      opacity: [0.4, 1, 0.4],
                      y: [0, -3, 0]
                    }}
                    transition={{ 
                      duration: 1.8, 
                      repeat: Infinity, 
                      delay: i * 0.3,
                      ease: "easeInOut"
                    }}
                    className="w-2 h-2 bg-white rounded-full shadow-lg"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
