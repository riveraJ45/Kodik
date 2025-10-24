
"use client"

import { motion } from 'framer-motion'
import { Clock, Coffee, Code, Gamepad2, Trophy, Star, Book, Rocket } from 'lucide-react'

const timeline = [
  {
    time: "16:00",
    title: "Начало урока",
    description: "Приветствие преподавателя и обсуждение прогресса",
    icon: Clock,
    color: "from-purple-500 to-pink-500"
  },
  {
    time: "16:05",
    title: "Разминка",
    description: "Короткие задачки для активации мышления",
    icon: Coffee,
    color: "from-orange-500 to-red-500"
  },
  {
    time: "16:15",
    title: "Новая тема",
    description: "Изучение нового материала с примерами",
    icon: Book,
    color: "from-blue-500 to-cyan-500"
  },
  {
    time: "16:30",
    title: "Практика",
    description: "Написание кода и создание проекта",
    icon: Code,
    color: "from-green-500 to-emerald-500"
  },
  {
    time: "16:45",
    title: "Домашнее задание",
    description: "Получение задания для закрепления",
    icon: Gamepad2,
    color: "from-indigo-500 to-purple-500"
  },
  {
    time: "16:50",
    title: "Завершение",
    description: "Подведение итогов и ответы на вопросы",
    icon: Trophy,
    color: "from-yellow-500 to-orange-500"
  }
]

export default function StudentJourney() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-50" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-100 to-purple-100 px-4 py-2 rounded-full mb-4">
            <Star className="w-5 h-5 text-orange-500" />
            <span className="text-sm font-semibold text-purple-700">День из жизни ученика</span>
          </div>
          <h2 className="text-4xl font-bold mb-4 gradient-text">
            Как проходит типичный урок?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            50 минут увлекательного обучения программированию
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-orange-500 to-purple-500 hidden lg:block" />

          <div className="space-y-12">
            {timeline.map((item, index) => {
              const Icon = item.icon
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`relative flex items-center ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8`}
                >
                  {/* Content card */}
                  <div className="flex-1">
                    <motion.div
                      whileHover={{ scale: 1.05, y: -5 }}
                      className={`glass-card p-6 rounded-2xl shadow-lg ${isEven ? 'lg:text-right' : 'lg:text-left'}`}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className={`bg-gradient-to-r ${item.color} p-2 rounded-lg`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-500">{item.time}</p>
                          <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
                        </div>
                      </div>
                      <p className="text-gray-600">{item.description}</p>
                    </motion.div>
                  </div>

                  {/* Timeline dot */}
                  <div className="hidden lg:block absolute left-1/2 -translate-x-1/2">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                      className={`w-6 h-6 rounded-full bg-gradient-to-r ${item.color} shadow-lg ring-4 ring-white`}
                    />
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="flex-1 hidden lg:block" />
                </motion.div>
              )
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="glass-card p-8 rounded-3xl inline-block bg-gradient-to-r from-purple-50 to-orange-50">
            <Rocket className="w-16 h-16 mx-auto mb-4 text-purple-500" />
            <h3 className="text-2xl font-bold mb-2 gradient-text">
              Готовы начать свой путь в программировании?
            </h3>
            <p className="text-gray-600 mb-4">
              Запишитесь на бесплатный пробный урок прямо сейчас!
            </p>
            <motion.a
              href="/quiz"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold px-8 py-3 rounded-full"
            >
              Попробовать бесплатно
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
