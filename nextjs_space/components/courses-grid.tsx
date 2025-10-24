
"use client"

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Filter, Clock, Users, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { courses } from '@/lib/courses-data'

const categories = [
  { value: 'all', label: 'Все категории' },
  { value: 'games', label: 'Игры' },
  { value: 'web', label: 'Веб-разработка' },
  { value: 'mobile', label: 'Мобильные приложения' },
  { value: 'ai', label: 'Искусственный интеллект' },
  { value: 'design', label: 'Дизайн' },
  { value: 'robotics', label: 'Робототехника' },
  { value: 'other', label: 'Другое' }
]

const levels = [
  { value: 'all', label: 'Все уровни' },
  { value: 'beginner', label: 'Начинающий' },
  { value: 'intermediate', label: 'Средний' },
  { value: 'advanced', label: 'Продвинутый' }
]

const ages = [
  { value: 'all', label: 'Все возрасты' },
  { value: '8-10', label: '8-10 лет' },
  { value: '10-12', label: '10-12 лет' },
  { value: '12-14', label: '12-14 лет' }
]

export default function CoursesGrid() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')
  const [selectedAge, setSelectedAge] = useState('all')

  const filteredCourses = useMemo(() => {
    return courses?.filter(course => {
      const categoryMatch = selectedCategory === 'all' || course?.category === selectedCategory
      const levelMatch = selectedLevel === 'all' || course?.level === selectedLevel
      
      let ageMatch = true
      if (selectedAge !== 'all') {
        const [minAge, maxAge] = selectedAge?.split('-')?.map(Number) || [0, 100]
        ageMatch = course?.minAge <= (maxAge || 100) && course?.maxAge >= (minAge || 0)
      }
      
      return categoryMatch && levelMatch && ageMatch
    }) || []
  }, [selectedCategory, selectedLevel, selectedAge])

  return (
    <div className="space-y-8">
      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-6"
      >
        <div className="flex items-center space-x-3 mb-4">
          <Filter className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">Фильтры</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Категория</label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="glass-card border-white/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories?.map(cat => (
                  <SelectItem key={cat?.value || 'default'} value={cat?.value || 'all'}>
                    {cat?.label || 'Default'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Уровень</label>
            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
              <SelectTrigger className="glass-card border-white/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {levels?.map(level => (
                  <SelectItem key={level?.value || 'default'} value={level?.value || 'all'}>
                    {level?.label || 'Default'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Возраст</label>
            <Select value={selectedAge} onValueChange={setSelectedAge}>
              <SelectTrigger className="glass-card border-white/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ages?.map(age => (
                  <SelectItem key={age?.value || 'default'} value={age?.value || 'all'}>
                    {age?.label || 'Default'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </motion.div>

      {/* Results Count */}
      <div className="text-center">
        <p className="text-muted-foreground">
          Найдено курсов: <span className="text-primary font-semibold">{filteredCourses?.length || 0}</span>
        </p>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses?.map((course, index) => (
          <motion.div
            key={course?.id || `course-${index}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: Math.min(index * 0.1, 0.8) }}
            className="group"
          >
            <Link href={`/courses/${course?.id || 'default'}`}>
                  <div className="glass-card rounded-xl overflow-hidden h-full border border-gray-200 bg-white hover:shadow-xl transition-shadow duration-300">
                {/* Course Image */}
                <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
                  <Image
                    src={course?.image || '/courses/scratch.jpg'}
                    alt={course?.title || 'Course'}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  
                  {/* Level Badge */}
                  <div className="absolute top-3 left-3">
                    <div className="px-3 py-1 rounded-full bg-white/95 text-gray-800 text-xs font-semibold shadow">
                      {course?.level === 'beginner' && 'Начинающий'}
                      {course?.level === 'intermediate' && 'Средний'}
                      {course?.level === 'advanced' && 'Продвинутый'}
                      {!course?.level && 'Начинающий'}
                    </div>
                  </div>
                </div>
                
                {/* Course Content */}
                <div className="p-5">
                  {/* Course Title with Icon */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                      <span className="text-xl">{course?.icon || '🎮'}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 group-hover:text-purple-600 transition-colors">
                        {course?.title || 'Course Title'}
                      </h3>
                    </div>
                  </div>
                  
                  {/* Course Description */}
                  <p className="text-gray-600 mb-4 text-sm line-clamp-2">
                    {course?.description || 'Course description'}
                  </p>
                  
                  {/* Bottom Section */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    {/* Price */}
                    <div className="flex items-baseline gap-1">
                      <div className="text-xl font-bold text-purple-600">
                        {course?.price ? `${course.price}₽` : '1900₽'}
                      </div>
                      <span className="text-xs text-gray-500">/урок</span>
                    </div>
                    
                    {/* Duration */}
                    <div className="flex items-center gap-1 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">50 мин</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* No Results */}
      {filteredCourses?.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">Курсы не найдены</h3>
          <p className="text-muted-foreground mb-6">
            Попробуйте изменить фильтры поиска
          </p>
          <Button
            onClick={() => {
              setSelectedCategory('all')
              setSelectedLevel('all')
              setSelectedAge('all')
            }}
            variant="outline"
            className="glass-card"
          >
            Сбросить фильтры
          </Button>
        </div>
      )}
    </div>
  )
}
