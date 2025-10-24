
"use client"

import { motion } from 'framer-motion'
import { Rocket, Code, Gamepad2, Trophy, Star, Zap } from 'lucide-react'

const pathSteps = [
  {
    level: "Новичок",
    title: "Первые шаги",
    description: "Scratch, основы алгоритмов",
    icon: Rocket,
    color: "from-green-400 to-emerald-500",
    duration: "2-4 месяца",
    skills: ["Логика", "Алгоритмы", "Циклы"]
  },
  {
    level: "Исследователь",
    title: "Расширяем горизонты",
    description: "Python, веб-разработка",
    icon: Code,
    color: "from-blue-400 to-cyan-500",
    duration: "4-8 месяцев",
    skills: ["Переменные", "Функции", "HTML/CSS"]
  },
  {
    level: "Создатель",
    title: "Создаём проекты",
    description: "Unity, мобильные приложения",
    icon: Gamepad2,
    color: "from-purple-400 to-pink-500",
    duration: "8-12 месяцев",
    skills: ["ООП", "Базы данных", "API"]
  },
  {
    level: "Мастер",
    title: "Профессиональный уровень",
    description: "ИИ, продвинутые технологии",
    icon: Trophy,
    color: "from-orange-400 to-red-500",
    duration: "12+ месяцев",
    skills: ["ML", "Backend", "DevOps"]
  }
]

export default function LearningPathInfographic() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scale: [1, 1.2, 1],
              x: [0, Math.random() * 100 - 50, 0],
              y: [0, Math.random() * 100 - 50, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            className="absolute w-2 h-2 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-4">
            <Star className="w-5 h-5 text-yellow-400" />
            <span className="text-sm font-semibold text-white">Путь разработчика</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            От новичка до мастера программирования
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Пошаговая программа развития навыков для вашего ребёнка
          </p>
        </motion.div>

        {/* Desktop view - horizontal path */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connection line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-purple-500 to-orange-500" />

            <div className="grid grid-cols-4 gap-8">
              {pathSteps.map((step, index) => {
                const Icon = step.icon
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="relative"
                  >
                    {/* Node */}
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="relative z-10"
                    >
                      <div className={`bg-gradient-to-br ${step.color} p-1 rounded-3xl mb-4 mx-auto w-fit`}>
                        <div className="bg-slate-900 p-6 rounded-3xl">
                          <Icon className="w-12 h-12 text-white mx-auto" />
                        </div>
                      </div>

                      {/* Card */}
                      <div className="bg-slate-900/90 backdrop-blur-md border-2 border-white/30 p-6 rounded-2xl shadow-2xl">
                        <div className={`inline-block bg-gradient-to-r ${step.color} px-3 py-1 rounded-full mb-3`}>
                          <span className="text-white text-xs font-bold">{step.level}</span>
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                        <p className="text-white/90 text-sm mb-3">{step.description}</p>
                        
                        <div className="flex items-center gap-2 text-white/80 text-xs mb-3">
                          <Zap className="w-4 h-4" />
                          <span>{step.duration}</span>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {step.skills.map((skill, idx) => (
                            <span
                              key={idx}
                              className="bg-white/20 text-white text-xs px-2 py-1 rounded-full"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>

                    {/* Arrow */}
                    {index < pathSteps.length - 1 && (
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 + 0.5, duration: 0.5 }}
                        className="absolute top-1/2 -right-4 w-8 h-0.5 bg-white/50 origin-left"
                      />
                    )}
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Mobile view - vertical path */}
        <div className="lg:hidden space-y-6">
          {pathSteps.map((step, index) => {
            const Icon = step.icon
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="flex gap-4"
              >
                {/* Icon */}
                <div className={`flex-shrink-0 bg-gradient-to-br ${step.color} p-4 rounded-2xl w-16 h-16 flex items-center justify-center`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>

                {/* Card */}
                <div className="flex-1 bg-slate-900/90 backdrop-blur-md border-2 border-white/30 p-4 rounded-2xl shadow-2xl">
                  <div className={`inline-block bg-gradient-to-r ${step.color} px-3 py-1 rounded-full mb-2`}>
                    <span className="text-white text-xs font-bold">{step.level}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-1">{step.title}</h3>
                  <p className="text-white/90 text-sm mb-2">{step.description}</p>
                  
                  <div className="flex items-center gap-2 text-white/80 text-xs mb-2">
                    <Zap className="w-4 h-4" />
                    <span>{step.duration}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {step.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="bg-white/20 text-white text-xs px-2 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-white/80 mb-6 text-lg">
            Начните путь вашего ребёнка в программировании уже сегодня!
          </p>
          <motion.a
            href="/quiz"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold px-8 py-4 rounded-full shadow-2xl"
          >
            Записаться на бесплатный урок
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
