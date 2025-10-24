
"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowLeft, CheckCircle, Sparkles, Target, Clock, Zap, Heart, Gamepad2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import Link from 'next/link'
import { courses, Course } from '@/lib/courses-data'

interface QuizQuestion {
  id: number
  question: string
  type: 'single' | 'multiple'
  options: {
    value: string
    label: string
    icon?: any
  }[]
}

interface QuizAnswers {
  age: string
  experience: string
  interests: string[]
  goal: string
  timeframe: string
  preferences: string[]
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'Сколько лет ребёнку?',
    type: 'single',
    options: [
      { value: '8-9', label: '8-9 лет', icon: '🧒' },
      { value: '10-11', label: '10-11 лет', icon: '👦' },
      { value: '12-14', label: '12-14 лет', icon: '👨‍🎓' }
    ]
  },
  {
    id: 2,
    question: 'Есть ли опыт программирования?',
    type: 'single',
    options: [
      { value: 'none', label: 'Совсем нет', icon: '🌱' },
      { value: 'little', label: 'Немного пробовал', icon: '🔍' },
      { value: 'some', label: 'Уже кое-что знает', icon: '💡' }
    ]
  },
  {
    id: 3,
    question: 'Что больше всего интересует ребёнка?',
    type: 'multiple',
    options: [
      { value: 'games', label: 'Игры и геймдизайн', icon: Gamepad2 },
      { value: 'websites', label: 'Сайты и веб-дизайн', icon: '🌐' },
      { value: 'apps', label: 'Мобильные приложения', icon: '📱' },
      { value: 'art', label: 'Дизайн и анимация', icon: '🎨' },
      { value: 'ai', label: 'Искусственный интеллект', icon: '🧠' },
      { value: 'video', label: 'Видео и контент', icon: '📹' }
    ]
  },
  {
    id: 4,
    question: 'Какой результат хочет получить ребёнок?',
    type: 'single',
    options: [
      { value: 'create-game', label: 'Создать свою игру', icon: Target },
      { value: 'build-website', label: 'Сделать крутой сайт', icon: '⚡' },
      { value: 'learn-programming', label: 'Научиться программировать', icon: '💻' },
      { value: 'make-app', label: 'Создать приложение', icon: '📲' },
      { value: 'be-youtuber', label: 'Стать блогером', icon: '📹' }
    ]
  },
  {
    id: 5,
    question: 'Как быстро хочет увидеть результат?',
    type: 'single',
    options: [
      { value: 'immediately', label: 'Прямо сейчас!', icon: Zap },
      { value: 'month', label: 'Через месяц', icon: Clock },
      { value: 'patient', label: 'Готов учиться долго', icon: Heart }
    ]
  },
  {
    id: 6,
    question: 'Что из этого особенно нравится?',
    type: 'multiple',
    options: [
      { value: 'minecraft', label: 'Minecraft', icon: '⛏️' },
      { value: 'roblox', label: 'Roblox', icon: '🎯' },
      { value: 'youtube', label: 'YouTube', icon: '📺' },
      { value: 'tiktok', label: 'TikTok', icon: '🎵' },
      { value: 'drawing', label: 'Рисование', icon: '🖌️' },
      { value: 'building', label: 'Конструкторы', icon: '🔧' }
    ]
  }
]

export default function QuizClient() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<QuizAnswers>({
    age: '',
    experience: '',
    interests: [],
    goal: '',
    timeframe: '',
    preferences: []
  })
  const [showResults, setShowResults] = useState(false)
  const [recommendedCourses, setRecommendedCourses] = useState<Course[]>([])

  const progress = ((currentQuestion + 1) / quizQuestions?.length) * 100

  const handleAnswer = (questionId: number, value: string) => {
    const question = quizQuestions?.find(q => q?.id === questionId)
    
    if (question?.type === 'single') {
      setAnswers(prev => {
        const newAnswers = { ...prev }
        switch (questionId) {
          case 1:
            newAnswers.age = value
            break
          case 2:
            newAnswers.experience = value
            break
          case 4:
            newAnswers.goal = value
            break
          case 5:
            newAnswers.timeframe = value
            break
        }
        return newAnswers
      })
    } else {
      // Multiple choice
      setAnswers(prev => {
        const newAnswers = { ...prev }
        const arrayField = questionId === 3 ? 'interests' : 'preferences'
        const currentArray = newAnswers[arrayField] as string[]
        
        if (currentArray?.includes(value)) {
          newAnswers[arrayField] = currentArray.filter(item => item !== value) as any
        } else {
          newAnswers[arrayField] = [...currentArray, value] as any
        }
        return newAnswers
      })
    }
  }

  const canProceed = () => {
    const question = quizQuestions?.[currentQuestion]
    if (!question) return false

    switch (question.id) {
      case 1:
        return !!answers?.age
      case 2:
        return !!answers?.experience
      case 3:
        return (answers?.interests?.length || 0) > 0
      case 4:
        return !!answers?.goal
      case 5:
        return !!answers?.timeframe
      case 6:
        return (answers?.preferences?.length || 0) > 0
      default:
        return false
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < (quizQuestions?.length || 0) - 1) {
      setCurrentQuestion(prev => prev + 1)
    } else {
      calculateRecommendations()
      setShowResults(true)
    }
  }

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
    }
  }

  const calculateRecommendations = () => {
    let scored: { course: Course; score: number }[] = []

    courses?.forEach(course => {
      let score = 0
      
      // Age matching - более точное совпадение
      const age = answers?.age === '8-9' ? 9 : answers?.age === '10-11' ? 11 : 13
      if (age >= (course?.minAge || 0) && age <= (course?.maxAge || 100)) {
        score += 40
        // Бонус за идеальное совпадение возраста
        const midAge = ((course?.minAge || 0) + (course?.maxAge || 100)) / 2
        if (Math.abs(age - midAge) <= 2) score += 10
      }
      
      // Experience matching - улучшенная логика
      if (answers?.experience === 'none' && course?.level === 'beginner') score += 35
      if (answers?.experience === 'little' && (course?.level === 'beginner' || course?.level === 'intermediate')) score += 30
      if (answers?.experience === 'some' && (course?.level === 'intermediate' || course?.level === 'advanced')) score += 35
      
      // Interest matching - увеличен вес
      answers?.interests?.forEach(interest => {
        if (interest === 'games' && course?.category === 'games') score += 30
        if (interest === 'websites' && course?.category === 'web') score += 30
        if (interest === 'apps' && course?.category === 'mobile') score += 30
        if (interest === 'art' && course?.category === 'design') score += 30
        if (interest === 'ai' && course?.category === 'ai') score += 30
        if (interest === 'video' && (course?.id === 'youtube-blogging' || course?.id === 'animation-motion')) score += 30
      })
      
      // Goal matching - более точная логика
      if (answers?.goal === 'create-game') {
        if (course?.category === 'games') score += 40
        // Особый бонус для конкретных игровых курсов
        if (['scratch', 'roblox', 'minecraft', 'unity-game-dev', 'game-design'].includes(course?.id || '')) score += 20
      }
      if (answers?.goal === 'build-website' && course?.category === 'web') score += 40
      if (answers?.goal === 'make-app' && course?.category === 'mobile') score += 40
      if (answers?.goal === 'be-youtuber' && course?.id === 'youtube-blogging') score += 50
      if (answers?.goal === 'learn-programming') {
        // Для общего программирования подходят Python и JavaScript
        if (['python-beginners', 'python-advanced', 'javascript'].includes(course?.id || '')) score += 35
      }
      
      // Preference matching - связь с конкретными курсами
      answers?.preferences?.forEach(pref => {
        if (pref === 'minecraft' && course?.id === 'minecraft') score += 25
        if (pref === 'roblox' && course?.id === 'roblox') score += 25
        if (pref === 'youtube' && course?.id === 'youtube-blogging') score += 25
        if (pref === 'tiktok' && (course?.id === 'youtube-blogging' || course?.id === 'animation-motion')) score += 20
        if (pref === 'drawing' && course?.category === 'design') score += 20
        if (pref === 'building' && course?.category === 'games') score += 15
      })
      
      // Timeframe matching
      if (answers?.timeframe === 'immediately' && course?.level === 'beginner') score += 15
      if (answers?.timeframe === 'month' && (course?.level === 'beginner' || course?.level === 'intermediate')) score += 10
      if (answers?.timeframe === 'patient' && course?.level === 'advanced') score += 15
      
      // Избегаем слишком сложных курсов для новичков
      if (answers?.experience === 'none' && course?.level === 'advanced') score -= 20
      
      scored.push({ course, score })
    })
    
    // Sort by score and take top 3, ensuring we have different types
    const sortedCourses = scored
      ?.sort((a, b) => (b?.score || 0) - (a?.score || 0))
    
    // Берем топ-1, затем добавляем курсы из других категорий
    const recommendations: Course[] = []
    const usedCategories = new Set<string>()
    
    sortedCourses?.forEach(item => {
      if (recommendations.length < 3) {
        const category = item?.course?.category || 'other'
        // Первый курс добавляем всегда, для остальных - стараемся разнообразить
        if (recommendations.length === 0 || !usedCategories.has(category) || recommendations.length === 2) {
          recommendations.push(item?.course)
          usedCategories.add(category)
        }
      }
    })
    
    // Если не хватило до 3, добавляем лучшие оставшиеся
    if (recommendations.length < 3) {
      sortedCourses?.forEach(item => {
        if (recommendations.length < 3 && !recommendations.includes(item?.course)) {
          recommendations.push(item?.course)
        }
      })
    }
    
    setRecommendedCourses(recommendations)
  }

  if (showResults) {
    return (
      <div className="pt-24 pb-12 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 mb-6">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Идеальные курсы для <span className="gradient-text">вашего ребёнка</span>
            </h1>
            
            <p className="text-xl text-muted-foreground">
              На основе ответов мы подобрали курсы, которые больше всего подойдут
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {recommendedCourses?.map((course, index) => (
              <motion.div
                key={course?.id || `course-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                className="glass-card rounded-2xl p-6 course-card-hover"
              >
                {index === 0 && (
                  <div className="flex items-center justify-center w-full mb-4">
                    <span className="px-3 py-1 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-sm font-bold">
                      🏆 Лучший выбор
                    </span>
                  </div>
                )}

                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${course?.gradient || 'from-purple-500 to-pink-500'} mb-4`}>
                  <span className="text-2xl">{course?.icon || '🎮'}</span>
                </div>

                <h3 className="text-xl font-bold mb-3">
                  {course?.title || 'Course Title'}
                </h3>

                <p className="text-muted-foreground mb-4 text-sm">
                  {course?.description || 'Course description'}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-muted-foreground">
                    {course?.ageRange || 'Age range'}
                  </span>
                  <span className="font-bold gradient-text">
                    {course?.price ? `${course.price}₽` : '3500₽'}/урок
                  </span>
                </div>

                <Button asChild className="w-full mb-3">
                  <Link href={`/courses/${course?.id || 'default'}`}>
                    Подробнее о курсе
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-center glass-card rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold mb-4">
              Готовы начать обучение?
            </h2>
            <p className="text-muted-foreground mb-6">
              Запишитесь на бесплатный пробный урок и познакомьтесь с преподавателем
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href={`/courses/${recommendedCourses?.[0]?.id || 'scratch'}`}>
                  Записаться на пробный урок
                </Link>
              </Button>
              <Button variant="outline" size="lg" onClick={() => {
                setCurrentQuestion(0)
                setShowResults(false)
                setAnswers({
                  age: '',
                  experience: '',
                  interests: [],
                  goal: '',
                  timeframe: '',
                  preferences: []
                })
              }}>
                Пройти квиз заново
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mb-6">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Подберём идеальный <span className="gradient-text">курс</span>
          </h1>
          
          <p className="text-xl text-muted-foreground">
            Ответьте на несколько вопросов, и мы найдём курс, который увлечёт вашего ребёнка
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">
              Вопрос {currentQuestion + 1} из {quizQuestions?.length || 6}
            </span>
            <span className="text-sm text-primary font-semibold">
              {Math.round(progress)}%
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </motion.div>

        {/* Questions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="glass-card rounded-2xl p-8"
          >
            <h2 className="text-2xl font-bold mb-8 text-center">
              {quizQuestions?.[currentQuestion]?.question || 'Question not found'}
            </h2>

            <div className="space-y-4 mb-8">
              {quizQuestions?.[currentQuestion]?.options?.map((option, index) => {
                const question = quizQuestions?.[currentQuestion]
                let isSelected = false
                
                if (question?.type === 'single') {
                  switch (question.id) {
                    case 1:
                      isSelected = answers?.age === option?.value
                      break
                    case 2:
                      isSelected = answers?.experience === option?.value
                      break
                    case 4:
                      isSelected = answers?.goal === option?.value
                      break
                    case 5:
                      isSelected = answers?.timeframe === option?.value
                      break
                  }
                } else {
                  const arrayField = question?.id === 3 ? answers?.interests : answers?.preferences
                  isSelected = arrayField?.includes(option?.value || '') || false
                }

                const IconComponent = option?.icon

                return (
                  <motion.button
                    key={`${option?.value || 'option'}-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => handleAnswer(question?.id || 0, option?.value || '')}
                    className={`w-full p-4 rounded-xl border transition-all duration-200 text-left hover:scale-[1.02] ${
                      isSelected
                        ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                        : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {typeof option?.icon === 'string' ? (
                          <span className="text-2xl">{option.icon}</span>
                        ) : IconComponent ? (
                          <IconComponent className="w-6 h-6 text-primary" />
                        ) : (
                          <span className="text-2xl">⭐</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <span className="font-medium">{option?.label || 'Option label'}</span>
                      </div>
                      {isSelected && (
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      )}
                    </div>
                  </motion.button>
                )
              })}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                onClick={previousQuestion}
                disabled={currentQuestion === 0}
                className="glass-card"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Назад
              </Button>

              <Button
                onClick={nextQuestion}
                disabled={!canProceed()}
                className="min-w-32"
              >
                {currentQuestion === (quizQuestions?.length || 6) - 1 ? (
                  <>
                    Получить результат
                    <CheckCircle className="w-4 h-4 ml-2" />
                  </>
                ) : (
                  <>
                    Далее
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
