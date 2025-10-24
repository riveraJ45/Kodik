
"use client"

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Trophy, Sparkles, Rocket, Star } from 'lucide-react'

const stories = [
  {
    name: "Максим Иванов",
    age: 12,
    achievement: "Создал свою первую игру",
    story: "Максим начал с курса Scratch в 10 лет. Через год перешёл на Unity и создал полноценную 3D игру с 5 уровнями, которую скачали уже 500+ человек!",
    image: "/students/unity_game_student.jpg",
    icon: Trophy,
    color: "from-yellow-400 to-orange-500",
    stats: [
      { label: "Создано игр", value: "3" },
      { label: "Скачивания", value: "500+" },
      { label: "Месяцев обучения", value: "18" }
    ]
  },
  {
    name: "София Петрова",
    age: 13,
    achievement: "Запустила свой первый сайт",
    story: "София прошла курсы HTML/CSS и JavaScript. Создала сайт-портфолио для своих художественных работ, который посетили более 1000 человек!",
    image: "/students/web_portfolio_student.jpg",
    icon: Rocket,
    color: "from-purple-400 to-pink-500",
    stats: [
      { label: "Создано сайтов", value: "4" },
      { label: "Посетителей", value: "1000+" },
      { label: "Месяцев обучения", value: "12" }
    ]
  },
  {
    name: "Артём Смирнов",
    age: 14,
    achievement: "Разработал Telegram-бота",
    story: "Артём освоил Python и создал Telegram-бота, который помогает школьникам с домашними заданиями. Ботом пользуются уже 200 учеников его школы!",
    image: "/students/telegram_bot_student.jpg",
    icon: Star,
    color: "from-blue-400 to-cyan-500",
    stats: [
      { label: "Создано ботов", value: "2" },
      { label: "Пользователей", value: "200+" },
      { label: "Месяцев обучения", value: "10" }
    ]
  }
]

export default function SuccessStories() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-900">
            Истории успеха
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Наши ученики создают удивительные проекты
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, index) => {
            const Icon = story.icon

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                {/* Image */}
                <div className="relative h-64 bg-gray-200">
                  <Image
                    src={story.image}
                    alt={story.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${story.color}`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {story.name}, {story.age} лет
                      </h3>
                      <p className="text-sm text-purple-600 font-semibold">{story.achievement}</p>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {story.story}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 pt-4 border-t border-gray-100">
                    {story.stats.map((stat, idx) => (
                      <div key={idx} className="text-center">
                        <p className="text-lg font-bold text-purple-600">
                          {stat.value}
                        </p>
                        <p className="text-xs text-gray-500">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
