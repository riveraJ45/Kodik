
"use client"

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock, Users, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { courses } from '@/lib/courses-data'

export default function CoursesPreview() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  // Показываем 6 самых популярных курсов
  const popularCourses = courses?.slice(0, 6) || []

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
            Популярные <span className="gradient-text">курсы</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Выберите направление, которое интересует вашего ребёнка больше всего
          </p>
          
          <Button asChild size="lg" variant="outline" className="glass-card">
            <Link href="/quiz">
              <TrendingUp className="w-4 h-4 mr-2" />
              Подобрать курс автоматически
            </Link>
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {popularCourses?.map((course, index) => (
            <motion.div
              key={course?.id || `course-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <Link href={`/courses/${course?.id || 'default'}`}>
                <motion.div 
                  className="glass-card rounded-2xl overflow-hidden h-full course-card-hover border border-border/50 bg-white/80 backdrop-blur-md relative"
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                >
                  {/* Animated Background Pattern */}
                  <div className="absolute inset-0 opacity-5 pointer-events-none">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary to-transparent rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-purple-500 to-transparent rounded-full blur-3xl"></div>
                  </div>

                  {/* Course Image with Gradient Overlay */}
                  <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                    <Image
                      src={course?.image || '/courses/scratch.jpg'}
                      alt={course?.title || 'Course'}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    {/* Enhanced Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${course?.gradient ? `from-${course.gradient.split(' ')[1].replace('to-', '')}/90 via-${course.gradient.split(' ')[1].replace('to-', '')}/40` : 'from-purple-500/90 via-purple-500/40'} to-transparent opacity-60 group-hover:opacity-70 transition-opacity duration-300`}></div>
                    
                    {/* Animated Sparkle Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-ping"></div>
                      <div className="absolute top-1/3 right-1/3 w-1.5 h-1.5 bg-white rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                      <div className="absolute bottom-1/3 left-1/2 w-1 h-1 bg-white rounded-full animate-ping" style={{animationDelay: '0.4s'}}></div>
                    </div>
                    
                    {/* Level Badge with Icon */}
                    <div className="absolute top-4 left-4 z-10">
                      <motion.div 
                        className="px-3 py-1.5 rounded-full bg-white/25 backdrop-blur-md border border-white/50 text-white text-xs font-medium shadow-lg flex items-center gap-1.5"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                      >
                        {course?.level === 'beginner' && '🎯 Начинающий'}
                        {course?.level === 'intermediate' && '⚡ Средний'}
                        {course?.level === 'advanced' && '🚀 Продвинутый'}
                        {!course?.level && '🎯 Начинающий'}
                      </motion.div>
                    </div>
                    
                    {/* Age Badge with Enhanced Style */}
                    <div className="absolute top-4 right-4 z-10">
                      <motion.div 
                        className="px-3 py-1.5 rounded-full bg-white/25 backdrop-blur-md border border-white/50 text-white text-xs font-medium shadow-lg"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                      >
                        👥 {course?.ageRange || '8-14 лет'}
                      </motion.div>
                    </div>

                    {/* Corner Decoration */}
                    <div className="absolute bottom-0 left-0 w-20 h-20 opacity-30">
                      <div className={`absolute bottom-0 left-0 w-full h-full bg-gradient-to-tr ${course?.gradient || 'from-purple-500 to-pink-500'} rounded-tr-full`}></div>
                    </div>
                  </div>
                  
                  {/* Course Content */}
                  <div className="p-6 relative">
                    {/* Decorative Corner Elements */}
                    <div className="absolute top-0 right-0 w-16 h-16 opacity-10 pointer-events-none">
                      <div className={`w-full h-full bg-gradient-to-bl ${course?.gradient || 'from-purple-500 to-pink-500'} rounded-bl-3xl`}></div>
                    </div>

                    {/* Course Title with Enhanced Icon */}
                    <div className="flex items-start gap-3 mb-3 relative z-10">
                      <motion.div 
                        className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-r ${course?.gradient || 'from-purple-500 to-pink-500'} flex items-center justify-center shadow-lg relative overflow-hidden`}
                        whileHover={{ rotate: [0, -10, 10, -10, 0], transition: { duration: 0.5 } }}
                      >
                        {/* Shine Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                        <span className="text-2xl relative z-10">{course?.icon || '🎮'}</span>
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors text-gray-800">
                          {course?.title || 'Course Title'}
                        </h3>
                      </div>
                    </div>
                    
                    {/* Course Description */}
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed line-clamp-2">
                      {course?.description || 'Course description'}
                    </p>
                    
                    {/* What Will Create */}
                    {course?.whatWillCreate && (
                      <motion.div 
                        className="mb-4 p-3 rounded-xl bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 relative overflow-hidden"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        {/* Animated Background Glow */}
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        <div className="flex items-start gap-2 relative z-10">
                          <motion.span 
                            className="text-base mt-0.5"
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                          >
                            🎨
                          </motion.span>
                          <div className="flex-1">
                            <div className="text-xs font-bold text-primary mb-1 flex items-center gap-1">
                              <span>Создадут:</span>
                              <div className="h-0.5 flex-1 bg-gradient-to-r from-primary/40 to-transparent"></div>
                            </div>
                            <div className="text-xs text-gray-700 leading-relaxed">{course.whatWillCreate}</div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                    
                    {/* Skills */}
                    {course?.skills && course.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {course.skills.slice(0, 3).map((skill, idx) => (
                          <motion.span 
                            key={idx} 
                            className={`text-xs px-2.5 py-1 rounded-full bg-gradient-to-r ${course?.gradient || 'from-purple-500 to-pink-500'} bg-opacity-10 text-gray-700 font-medium border border-gray-200 shadow-sm`}
                            whileHover={{ scale: 1.1, y: -2 }}
                            transition={{ duration: 0.2 }}
                          >
                            ✨ {skill}
                          </motion.span>
                        ))}
                        {course.skills.length > 3 && (
                          <motion.span 
                            className="text-xs px-2.5 py-1 rounded-full bg-gray-100 text-gray-700 font-medium border border-gray-200"
                            whileHover={{ scale: 1.1 }}
                          >
                            +{course.skills.length - 3}
                          </motion.span>
                        )}
                      </div>
                    )}
                    
                    {/* Divider with Gradient Animation */}
                    <div className="relative h-px mb-4 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-border to-transparent"></div>
                      <motion.div 
                        className={`absolute inset-0 bg-gradient-to-r from-transparent via-primary to-transparent`}
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      ></motion.div>
                    </div>
                    
                    {/* Bottom Section */}
                    <div className="flex items-center justify-between mb-4">
                      {/* Price with Enhanced Style */}
                      <motion.div 
                        className="flex items-baseline gap-1 relative"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-emerald-400 rounded-lg opacity-20 blur"></div>
                        <div className="text-2xl font-bold text-green-600 relative">
                          {course?.price ? `${course.price}₽` : '1900₽'}
                        </div>
                        <span className="text-xs text-muted-foreground font-medium">/урок</span>
                      </motion.div>
                      
                      {/* Duration Badge with Icon Animation */}
                      <motion.div 
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-gray-100 to-gray-50 border border-gray-200 shadow-sm"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                        >
                          <Clock className="w-3.5 h-3.5 text-gray-600" />
                        </motion.div>
                        <span className="text-xs font-medium text-gray-700">50 мин</span>
                      </motion.div>
                    </div>
                    
                    {/* CTA Button with Enhanced Style */}
                    <motion.div 
                      className="relative overflow-hidden rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 p-3"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      {/* Animated Background */}
                      <div className="absolute inset-0 bg-gradient-to-r from-green-100 to-emerald-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      <div className="flex items-center justify-between text-sm font-medium relative z-10">
                        <span className="text-green-700 font-bold flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                          Узнать подробнее
                        </span>
                        <motion.div
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <ArrowRight className="w-5 h-5 text-primary" />
                        </motion.div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <Button asChild size="lg">
            <Link href="/courses">
              Посмотреть все курсы
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
