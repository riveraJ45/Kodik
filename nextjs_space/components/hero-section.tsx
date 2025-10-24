
"use client"

import { motion } from 'framer-motion'
import { ArrowRight, Users, Clock, Wifi, Sparkles } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Simplified Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-700 via-purple-600 to-orange-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6"
            >
              <Sparkles className="w-4 h-4 text-yellow-300 mr-2" />
              <span className="text-sm text-white/90">✨ Лучшая онлайн школа для детей</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white"
            >
              Программирование<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-300 via-orange-400 to-yellow-300">
                для детей
              </span><br />
              <span className="text-white/80 text-3xl md:text-4xl lg:text-5xl">от 8 до 15 лет</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-white mb-8 max-w-2xl"
            >
              Изучаем <span className="text-yellow-300 font-bold">19 курсов</span> от Scratch до Python. Создаём<br />
              игры, сайты и мобильные приложения. <span className="font-bold">Бесплатный пробный урок!</span>
            </motion.p>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-6 justify-center lg:justify-start mb-8"
            >
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Users className="w-5 h-5 text-white" />
                <span className="text-sm text-white font-medium">Индивидуально</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Clock className="w-5 h-5 text-white" />
                <span className="text-sm text-white font-medium">50 минут</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <Wifi className="w-5 h-5 text-white" />
                <span className="text-sm text-white font-medium">Онлайн</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button 
                asChild 
                size="lg" 
                className="bg-white text-purple-700 hover:bg-gray-100 font-bold shadow-xl border-0 rounded-xl px-8"
              >
                <Link href="/quiz" className="flex items-center">
                  Попробовать бесплатно
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>

              <Button 
                variant="outline" 
                size="lg" 
                asChild 
                className="bg-transparent border-2 border-white hover:bg-white/10 text-white font-semibold rounded-xl px-8"
              >
                <Link href="/courses">
                  Смотреть курсы
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-sm mx-auto">
              <Image
                src="/owl-logo.png"
                alt="Кодик - сова в наушниках"
                fill
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>


    </section>
  )
}
