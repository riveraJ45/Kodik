"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import MegaMenu from '@/components/mega-menu'
import Footer from '@/components/footer'
import { courses } from '@/lib/courses-data'
import { Button } from '@/components/ui/button'
import AnimatedCounter from '@/components/animated-counter'
import Link from 'next/link'
import Image from 'next/image'
import CourseLevelIndicator from '@/components/course-level-indicator'

export default function CoursesPage() {
  const [selectedLevel, setSelectedLevel] = useState<string>('all')

  const levels = [
    { id: 'all', label: 'Все уровни' },
    { id: 'beginner', label: 'Новичок' },
    { id: 'intermediate', label: 'Опытный' },
    { id: 'advanced', label: 'Мастер' }
  ]

  const filteredCourses = courses.filter(course => {
    const levelMatch = selectedLevel === 'all' || course.level === selectedLevel
    return levelMatch
  })

  return (
    <main className="min-h-screen" style={{
      background: '#f9fafb',
      color: '#1f2937'
    }}>
      <MegaMenu />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-purple-600 via-purple-500 to-orange-500 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Наши курсы программирования
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8"
          >
            <AnimatedCounter end={courses.length} /> увлекательных курсов для детей от 8 до 15 лет
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex justify-center gap-8"
          >
            <div className="text-center">
              <div className="text-4xl font-bold mb-1">
                <AnimatedCounter end={1000} suffix="+" />
              </div>
              <p className="text-white/80 text-sm">Довольных учеников</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-1">
                <AnimatedCounter end={50} />%
              </div>
              <p className="text-white/80 text-sm">Скидка на пробный урок</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-1">
                <AnimatedCounter end={5} suffix="+" />
              </div>
              <p className="text-white/80 text-sm">Лет опыта</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filters Section - Только уровень */}
      <section className="py-6 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Фильтр по уровню</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {levels.map(level => (
                <button
                  key={level.id}
                  onClick={() => setSelectedLevel(level.id)}
                  className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                    selectedLevel === level.id
                      ? 'bg-gradient-to-r from-purple-500 to-orange-500 text-white shadow-lg transform scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                  }`}
                >
                  {level.label}
                </button>
              ))}
            </div>
            
            {/* Results count */}
            <div className="mt-4 text-sm text-gray-600">
              Найдено курсов: <span className="font-bold text-purple-600">{filteredCourses.length}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-200"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gray-200">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${course.gradient} opacity-40`} />
                  
                  {/* Icon Badge */}
                  <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded-lg shadow-md">
                    <span className="text-xl">{course.icon}</span>
                  </div>
                  
                  {/* Level Badge */}
                  <div className="absolute top-3 right-3">
                    <CourseLevelIndicator level={course.level} showLabel={false} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 bg-white">
                  <h3 className="text-lg font-bold mb-2 text-gray-900 line-clamp-2 min-h-[3.5rem]" style={{ color: '#1f2937' }}>
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-900 mb-4 line-clamp-2 min-h-[2.5rem]" style={{ color: '#1f2937' }}>
                    {course.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-900 mb-4 pb-4 border-b border-gray-200" style={{ color: '#1f2937' }}>
                    <span className="flex items-center gap-1">👥 {course.ageRange}</span>
                    <span className="flex items-center gap-1">⏱️ {course.duration}</span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-2xl font-bold text-purple-900" style={{ color: '#581c87' }}>
                        {course.price} ₽
                      </span>
                      <span className="text-xs text-gray-900 ml-1" style={{ color: '#1f2937' }}>/ урок</span>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="space-y-2">
                    <Link href={`/courses/${course.id}`} className="block">
                      <Button className="w-full bg-gradient-to-r from-purple-600 to-orange-500 hover:from-purple-700 hover:to-orange-600 text-white font-semibold py-2.5">
                        Подробнее о курсе
                      </Button>
                    </Link>
                    <Link href={`/purchase?courseId=${course.id}`} className="block">
                      <Button 
                        variant="outline" 
                        className="w-full border-2 border-green-800 hover:bg-green-50 font-semibold py-2.5 bg-white"
                        style={{ color: '#0a3d1d', borderColor: '#0a3d1d' }}
                      >
                        <span style={{ color: '#0a3d1d' }}>Купить урок • {course.price} ₽</span>
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600 mb-4">
                Курсы с выбранным уровнем не найдены
              </p>
              <Button
                onClick={() => {
                  setSelectedLevel('all')
                }}
                className="bg-gradient-to-r from-purple-500 to-orange-500"
              >
                Показать все курсы
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
