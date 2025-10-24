
"use client"

import { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Clock, Users, Trophy, Star, ChevronDown, ChevronUp, BookOpen, Target, Gift, Award, Zap, Rocket, Sparkles, Code2, Lightbulb, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Course } from '@/lib/courses-data'
import Image from 'next/image'
import Link from 'next/link'

interface CourseDetailClientProps {
  course: Course
}

export default function CourseDetailClient({ course }: CourseDetailClientProps) {
  const [showFullCurriculum, setShowFullCurriculum] = useState(false)
  
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, 50])
  const y2 = useTransform(scrollY, [0, 300], [0, -50])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <div className="pt-20 pb-12">
      {/* Hero Image Section */}
      <div className="relative h-[50vh] min-h-[350px] max-h-[500px] overflow-hidden mb-12">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src={course?.image || '/courses/scratch.jpg'}
            alt={course?.title || 'Course'}
            fill
            className="object-cover"
            priority
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r ${course?.gradient || 'from-purple-500 to-pink-500'} mb-6 shadow-lg`}>
            <span className="text-4xl">{course?.icon || '🎮'}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
            {course?.title || 'Course Title'}
          </h1>
          
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            {course?.fullDescription || course?.description}
          </p>
          
          {/* Course Meta */}
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm">
              <Users className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-gray-900">{course?.ageRange || '8-14 лет'}</span>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm">
              <Clock className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-gray-900">{course?.duration || '50 минут'}</span>
            </div>
            <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="font-bold text-purple-600 text-lg">
                {course?.price ? `${course.price}₽` : '3500₽'} / урок
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* CTA Buttons Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          {/* Buy Lessons Button */}
          <Button 
            asChild 
            size="lg"
            className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white font-bold text-lg px-8 py-6 rounded-xl shadow-lg"
          >
            <Link href={`/purchase?courseId=${course.id}`} className="flex items-center justify-center space-x-3">
              <ShoppingCart className="w-6 h-6" />
              <span>Купить уроки</span>
            </Link>
          </Button>

          {/* Trial Lesson Button */}
          <Button 
            asChild 
            size="lg"
            variant="outline"
            className="w-full sm:w-auto border-2 border-purple-600 text-purple-600 hover:bg-purple-50 font-bold text-lg px-8 py-6 rounded-xl"
          >
            <Link href="/quiz" className="flex items-center justify-center space-x-3">
              <Gift className="w-6 h-6" />
              <span>Пробный урок бесплатно</span>
            </Link>
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
            {/* What We'll Learn Section */}
            <section className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 rounded-lg bg-purple-100">
                  <Trophy className="w-6 h-6 text-purple-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Что изучим</h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course?.skills?.map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-purple-200 hover:bg-purple-50 transition-all"
                  >
                    <div className="w-2 h-2 rounded-full bg-purple-600" />
                    <span className="font-medium text-gray-900">{skill}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Curriculum Section */}
            <section className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 rounded-lg bg-blue-100">
                  <BookOpen className="w-6 h-6 text-blue-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Программа курса</h2>
              </div>
              
              <div className="space-y-3">
                {course?.curriculum?.slice(0, showFullCurriculum ? undefined : 5)?.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-4 rounded-lg bg-gray-50 border border-gray-100 hover:border-blue-200 hover:bg-blue-50 transition-all"
                  >
                    <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                      {index + 1}
                    </div>
                    <p className="font-medium text-gray-900 flex-1">{item}</p>
                  </div>
                ))}
              </div>
              
              {(course?.curriculum?.length || 0) > 5 && (
                <div className="mt-6">
                  <Button
                    type="button"
                    onClick={() => setShowFullCurriculum(!showFullCurriculum)}
                    aria-label={showFullCurriculum ? "Свернуть программу" : "Показать всю программу"}
                    aria-expanded={showFullCurriculum}
                    variant="outline"
                    className="w-full border-2 border-purple-600 text-purple-600 hover:bg-purple-50 font-semibold"
                  >
                    {showFullCurriculum ? (
                      <>
                        Свернуть программу <ChevronUp className="w-4 h-4 ml-2" />
                      </>
                    ) : (
                      <>
                        Показать всю программу <ChevronDown className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              )}
            </section>

            {/* Projects Section */}
            <section className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 rounded-lg bg-green-100">
                  <Rocket className="w-6 h-6 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900">Что создадим</h2>
              </div>
              
              <p className="text-gray-600 mb-6">
                На каждом уроке ребёнок будет создавать настоящие работающие проекты:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {course?.projects?.map((project, index) => (
                  <div
                    key={index}
                    className="p-5 rounded-lg bg-gray-50 border border-gray-100 hover:border-green-200 hover:bg-green-50 transition-all"
                  >
                    <div className="text-3xl mb-3">🚀</div>
                    <h3 className="font-bold text-lg mb-2 text-gray-900">
                      {project}
                    </h3>
                    <div className="flex items-center text-sm text-gray-600">
                      <Award className="w-4 h-4 mr-1" />
                      <span>Практический проект</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>


        </div>
      </div>
    </div>
  )
}
