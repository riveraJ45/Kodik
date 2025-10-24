
"use client"

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ExternalLink, Code, Gamepad2, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'

const projects = [
  {
    id: 1,
    title: "Космическая приключенческая игра",
    student: "Максим, 12 лет",
    course: "Scratch - визуальное программирование",
    description: "Игра на Scratch про космический корабль с 5 уровнями и боссами",
    image: "/students/scratch_space_game.jpg",
    type: "game",
    icon: Gamepad2,
    gradient: "from-indigo-500 to-purple-500",
    demoUrl: "#",
    isReal: true
  },
  {
    id: 2,
    title: "Сайт-портфолио художника",
    student: "Анна, 13 лет",
    course: "Веб-разработка HTML/CSS",
    description: "Адаптивный сайт с галереей работ и контактной формой",
    image: "/courses/web-dev.jpg",
    type: "web",
    icon: Globe,
    gradient: "from-blue-500 to-purple-500",
    demoUrl: "#",
    isReal: false
  },
  {
    id: 3,
    title: "Telegram-бот помощник",
    student: "Артём, 14 лет",
    course: "Создание ботов Telegram",
    description: "Бот для напоминаний о домашних заданиях с базой данных",
    image: "/courses/bots.jpg",
    type: "bot",
    icon: Code,
    gradient: "from-blue-500 to-cyan-500",
    demoUrl: "#",
    isReal: false
  }
]

export default function StudentProjects() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-purple-50 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4 gradient-text">
            Проекты наших учеников
          </h2>
          <p className="text-xl text-gray-600">
            Смотрите, что создают дети после обучения в Кодик!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group glass-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gray-200 relative">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} opacity-60`} />
                  
                  {/* Badge */}
                  {project.isReal && (
                    <div className="absolute top-4 left-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                      ⭐ Реальный проект
                    </div>
                  )}
                  
                  {/* Type Icon */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-lg">
                    <Icon className="w-5 h-5 text-purple-600" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-800 line-clamp-2">
                    {project.title}
                  </h3>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-orange-400 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {project.student.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-700">{project.student}</p>
                      <p className="text-xs text-gray-500">{project.course}</p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {!project.isReal && (
                    <div className="bg-gradient-to-r from-orange-50 to-purple-50 rounded-lg p-3 mb-4 border border-orange-200">
                      <p className="text-xs text-orange-700 text-center">
                        🚀 Скоро появится демо
                      </p>
                    </div>
                  )}

                  {project.isReal ? (
                    <Button
                      asChild
                      className="w-full bg-gradient-to-r from-purple-500 to-orange-500 hover:from-purple-600 hover:to-orange-600 text-white group/btn"
                    >
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        Посмотреть проект
                        <ExternalLink className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                      </a>
                    </Button>
                  ) : (
                    <Button
                      disabled
                      className="w-full"
                    >
                      Посмотреть проект
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-6">
            Ваш ребенок тоже может создать свой проект!
          </p>
          <Button
            asChild
            size="lg"
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold"
          >
            <a href="/quiz">
              Записаться на бесплатный урок
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
