
"use client"

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Sparkles, Code, Rocket, Trophy } from 'lucide-react'

const comicPanels = [
  {
    title: "Знакомство",
    text: "Привет! Я сова Кодик! 🦉\nХочешь научиться программировать?",
    icon: Sparkles,
    color: "from-purple-500 to-pink-500",
    owlExpression: "happy"
  },
  {
    title: "Обучение",
    text: "Я покажу тебе мир кода!\nЭто легко и весело! 💻",
    icon: Code,
    color: "from-blue-500 to-cyan-500",
    owlExpression: "excited"
  },
  {
    title: "Практика",
    text: "Создадим твою первую игру\nили сайт вместе! 🎮",
    icon: Rocket,
    color: "from-orange-500 to-red-500",
    owlExpression: "working"
  },
  {
    title: "Успех",
    text: "Поздравляю! Теперь ты\nюный программист! 🏆",
    icon: Trophy,
    color: "from-yellow-500 to-orange-500",
    owlExpression: "proud"
  }
]

export default function OwlComic() {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-orange-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-purple-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-orange-200/30 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 gradient-text">
            Кодик объясняет программирование
          </h2>
          <p className="text-xl text-gray-600">
            Простые истории о сложных вещах 🦉
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {comicPanels.map((panel, index) => {
            const Icon = panel.icon
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -10, rotateY: 5 }}
                className="relative group"
                style={{ perspective: '1000px' }}
              >
                {/* Comic panel */}
                <div className="glass-card rounded-3xl overflow-hidden shadow-xl border-4 border-white group-hover:shadow-2xl transition-all">
                  {/* Panel header with number */}
                  <div className={`bg-gradient-to-r ${panel.color} p-4 relative`}>
                    <div className="absolute top-2 left-2 bg-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-gray-800">
                      {index + 1}
                    </div>
                    <Icon className="w-12 h-12 text-white mx-auto" />
                  </div>

                  {/* Owl character */}
                  <div className="relative h-48 bg-gradient-to-br from-purple-100 to-orange-100">
                    <motion.div
                      animate={{ 
                        y: [0, -5, 0],
                        rotate: [0, 2, 0, -2, 0]
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity,
                        delay: index * 0.5
                      }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="relative w-32 h-32">
                        <Image
                          src="/owl-logo.png"
                          alt="Кодик"
                          fill
                          className="object-contain drop-shadow-lg"
                        />
                      </div>
                    </motion.div>

                    {/* Sparkles around owl */}
                    <motion.div
                      animate={{ 
                        opacity: [0.5, 1, 0.5],
                        scale: [0.8, 1, 0.8]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute top-4 right-4"
                    >
                      <Sparkles className="w-6 h-6 text-yellow-400" />
                    </motion.div>
                  </div>

                  {/* Speech bubble */}
                  <div className="p-6 relative">
                    <div className="bg-white rounded-2xl p-4 shadow-md relative">
                      {/* Speech bubble tail */}
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-b-8 border-transparent border-b-white" />
                      
                      <h3 className="font-bold text-lg mb-2 text-gray-800 text-center">
                        {panel.title}
                      </h3>
                      <p className="text-sm text-gray-600 text-center whitespace-pre-line leading-relaxed">
                        {panel.text}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Hover effect glow */}
                <div className={`absolute inset-0 bg-gradient-to-r ${panel.color} opacity-0 group-hover:opacity-20 rounded-3xl blur-xl transition-opacity -z-10`} />
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="inline-block glass-card p-8 rounded-3xl bg-white/60 backdrop-blur-lg">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="relative w-16 h-16">
                <Image
                  src="/owl-logo.png"
                  alt="Кодик"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="text-left">
                <p className="text-2xl font-bold gradient-text">Присоединяйся!</p>
                <p className="text-gray-600">Начни своё приключение в мире кода</p>
              </div>
            </div>
            <motion.a
              href="/quiz"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold px-8 py-3 rounded-full shadow-lg"
            >
              Записаться на пробный урок
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
