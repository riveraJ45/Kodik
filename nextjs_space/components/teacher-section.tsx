
"use client"

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Image from 'next/image'
import { Award, BookOpen, Users, Code2, Heart, Star, Clock, Target } from 'lucide-react'

const achievements = [
  {
    icon: BookOpen,
    title: 'Педагогический опыт',
    description: '7+ лет в образовании',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Code2,
    title: 'Практический опыт',
    description: '12+ лет в программировании',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: Users,
    title: 'Учеников обучил',
    description: '500+ довольных детей',
    gradient: 'from-orange-500 to-red-500'
  },
  {
    icon: Award,
    title: 'Сертификации',
    description: '15+ профессиональных сертификатов',
    gradient: 'from-green-500 to-emerald-500'
  }
]

const approaches = [
  {
    icon: Heart,
    title: 'Индивидуальный подход',
    description: 'Каждый ребёнок уникален. Я адаптирую программу под интересы, способности и темп обучения каждого ученика.'
  },
  {
    icon: Target,
    title: 'Проектное обучение',
    description: 'Изучаем программирование через создание реальных проектов. Каждый урок - шаг к готовому результату.'
  },
  {
    icon: Star,
    title: 'Геймификация',
    description: 'Превращаю обучение в увлекательную игру с достижениями, челленджами и наградами.'
  },
  {
    icon: Clock,
    title: 'Терпение и поддержка',
    description: 'Понимаю особенности детской психологии. Всегда готов объяснить сложное простыми словами.'
  }
]

export default function TeacherSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <div className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Познакомьтесь с <span className="gradient-text">преподавателем</span>
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Александр Иванов - ведущий преподаватель школы "Кодик" с многолетним опытом в IT и педагогике
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Teacher Photo and Bio */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            className="space-y-6"
          >
            <div className="relative flex justify-center">
              <div className="relative">
                <div className="relative w-64 h-64 rounded-full overflow-hidden ring-8 ring-purple-500/20 shadow-2xl">
                  <Image
                    src="/teacher.jpg"
                    alt="Александр Иванов - преподаватель программирования"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 glass-card rounded-2xl p-3 shadow-xl">
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold">4.9/5</span>
                    <span className="text-gray-700 text-sm">(127 отзывов)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-2xl font-bold mb-4">Александр Иванов</h2>
              <p className="text-gray-700 mb-4">
                Ведущий преподаватель программирования для детей
              </p>
              <p className="text-sm leading-relaxed">
                Привет! Меня зовут Александр, и я увлечён программированием уже более 12 лет. 
                Последние 7 лет я посвятил обучению детей, потому что верю: программирование - 
                это не только навык будущего, но и отличный способ развить логическое мышление 
                и креативность.
              </p>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold">Достижения</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {achievements?.map((achievement, index) => {
                const IconComponent = achievement?.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: index * 0.1 }}
                    className="glass-card rounded-xl p-6 course-card-hover"
                  >
                    <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${achievement?.gradient || 'from-purple-500 to-pink-500'} mb-4`}>
                      {IconComponent && <IconComponent className="w-6 h-6 text-white" />}
                    </div>
                    <h4 className="font-semibold mb-2">{achievement?.title || 'Title'}</h4>
                    <p className="text-sm text-gray-700">{achievement?.description || 'Description'}</p>
                  </motion.div>
                )
              })}
            </div>

            {/* Education */}
            <div className="glass-card rounded-2xl p-6">
              <h4 className="text-lg font-semibold mb-4">Образование и сертификаты</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-medium">МГУ имени М.В. Ломоносова</p>
                    <p className="text-gray-700">Факультет ВМК, специальность "Программная инженерия"</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Google Developer Certificate</p>
                    <p className="text-gray-700">Certified in Android Development and Web Technologies</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Педагогическое образование</p>
                    <p className="text-gray-700">Курсы повышения квалификации по детской психологии</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Teaching Approach */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Мой подход к <span className="gradient-text">обучению</span>
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Каждый ребёнок способен освоить программирование. Главное - найти правильный подход и мотивацию.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {approaches?.map((approach, index) => {
              const IconComponent = approach?.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  className="glass-card rounded-2xl p-8 course-card-hover"
                >
                  <div className="flex items-start space-x-4">
                    <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex-shrink-0">
                      {IconComponent && <IconComponent className="w-6 h-6 text-white" />}
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">{approach?.title || 'Approach Title'}</h3>
                      <p className="text-gray-700">{approach?.description || 'Description'}</p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.section>

        {/* Experience and Philosophy */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="grid lg:grid-cols-2 gap-12"
        >
          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Опыт работы</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-2">2017-2025 - Онлайн школа "Кодик"</h4>
                <p className="text-gray-700 mb-2">Ведущий преподаватель программирования для детей</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Разработал 19 уникальных курсов</li>
                  <li>• Обучил более 500 детей</li>
                  <li>• Средний рейтинг от учеников: 4.9/5</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-2">2020-2023 - IT-компания "TechStart"</h4>
                <p className="text-gray-700 mb-2">Senior Full-Stack Developer</p>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Разработка веб-приложений на React/Node.js</li>
                  <li>• Ментор для junior-разработчиков</li>
                  <li>• Участие в open-source проектах</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Философия обучения</h3>
            <div className="space-y-4 text-gray-700">
              <p>
                <strong className="text-white">Программирование - это творчество.</strong> Я учу детей не просто писать код, 
                а создавать собственные миры, игры и приложения. Каждый урок - это новое приключение в мир технологий.
              </p>
              
              <p>
                <strong className="text-white">Ошибки - это часть обучения.</strong> Я создаю атмосферу, где дети не боятся 
                экспериментировать и делать ошибки. Именно через trial and error приходит настоящее понимание.
              </p>
              
              <p>
                <strong className="text-white">Каждый ребёнок уникален.</strong> У каждого свой темп, свои интересы и способности. 
                Моя задача - найти подход к каждому и помочь раскрыть потенциал.
              </p>

              <p>
                <strong className="text-white">Будущее за IT.</strong> Программирование уже не профессия будущего - это 
                настоящее. Чем раньше ребёнок начнёт изучать технологии, тем больше возможностей у него будет.
              </p>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  )
}
