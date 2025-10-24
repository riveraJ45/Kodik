
"use client"

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Clock, User, Trophy, Zap, Heart, Shield } from 'lucide-react'

const features = [
  {
    icon: User,
    title: 'Индивидуальные занятия',
    description: 'Персональный подход к каждому ребёнку. Преподаватель работает только с одним учеником.',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: Clock,
    title: 'Уроки по 50 минут',
    description: 'Оптимальная длительность занятия для максимального усвоения материала детьми.',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Trophy,
    title: 'Проектный подход',
    description: 'Создаём реальные игры, сайты и приложения. Каждый урок - шаг к готовому проекту.',
    gradient: 'from-orange-500 to-red-500'
  },
  {
    icon: Zap,
    title: 'Быстрый старт',
    description: 'Первые результаты уже на втором занятии. Мотивируем детей с самого начала.',
    gradient: 'from-yellow-500 to-orange-500'
  },
  {
    icon: Heart,
    title: 'Любовь к коду',
    description: 'Делаем программирование увлекательным и понятным. Дети влюбляются в IT.',
    gradient: 'from-pink-500 to-rose-500'
  },
  {
    icon: Shield,
    title: 'Безопасная среда',
    description: 'Онлайн-платформа с родительским контролем. Безопасность детей - наш приоритет.',
    gradient: 'from-green-500 to-emerald-500'
  }
]

export default function FeaturesSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Почему выбирают <span className="gradient-text">Кодик</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Мы создали идеальную образовательную среду для изучения программирования детьми
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features?.map((feature, index) => {
            const IconComponent = feature?.icon
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ 
                  duration: 0.5,
                  delay: index * 0.1
                }}
              >
                <div className="glass-card p-6 rounded-xl h-full hover:shadow-lg transition-shadow duration-300">
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${feature?.gradient || 'from-purple-500 to-pink-500'} mb-4`}>
                    {IconComponent && <IconComponent className="w-6 h-6 text-white" />}
                  </div>
                  
                  <h3 className="text-lg font-bold mb-3 text-gray-900">
                    {feature?.title || 'Feature Title'}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature?.description || 'Feature description goes here'}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
