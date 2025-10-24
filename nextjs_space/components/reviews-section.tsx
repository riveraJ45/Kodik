
"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote, Send, Play, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'

const reviews = [
  {
    id: 1,
    name: 'Анна Петрова',
    role: 'Мама Максима (10 лет)',
    content: 'Максим в восторге от уроков программирования! За три месяца создал уже несколько игр в Scratch и начал изучать Python. Преподаватель Александр очень терпеливый и умеет объяснять сложные вещи простым языком. Ребёнок каждый день спрашивает: "А когда следующий урок программирования?" Это лучшая оценка качества обучения!',
    rating: 5,
    course: 'Scratch + Python для начинающих',
    date: '2024-01-15'
  },
  {
    id: 2,
    name: 'Дмитрий Иванов',
    role: 'Папа Софии (12 лет)',
    content: 'София всегда мечтала создать свой сайт. После курса веб-разработки она не только создала красивый сайт-портфолио, но и помогает бабушке с созданием интернет-магазина! Поражены тем, как быстро дети схватывают новые технологии. Теперь планируем записаться на курс JavaScript.',
    rating: 5,
    course: 'Веб-разработка HTML/CSS',
    date: '2024-01-20'
  },
  {
    id: 3,
    name: 'Елена Смирнова',
    role: 'Мама Артёма (14 лет)',
    content: 'Python казался нам очень сложным языком, но преподаватель объяснил всё так понятно! Артём уже написал несколько полезных программ: калькулятор, генератор паролей и даже бота для нашего семейного чата в Telegram. Сын очень гордится своими достижениями и уже думает о карьере в IT.',
    rating: 5,
    course: 'Python для начинающих',
    date: '2024-01-25'
  },
  {
    id: 4,
    name: 'Андрей Козлов',
    role: 'Ученик (13 лет)',
    content: 'Я создал свою игру в Roblox и уже более 1000 человек в неё играют! Это невероятное чувство, когда твоё творение нравится другим людям. На уроках мы изучили язык Lua, научились создавать 3D модели и программировать игровую логику. Мечтаю стать геймдевелопером!',
    rating: 5,
    course: 'Создание игр в Roblox',
    date: '2024-02-01'
  },
  {
    id: 5,
    name: 'Ольга Морозова',
    role: 'Мама Кати (11 лет)',
    content: 'Катя очень творческая девочка, и курс анимации в Adobe After Effects стал для неё настоящим открытием! Теперь она создаёт анимированные открытки для всей семьи, делает презентации для школы с красивыми переходами. Преподаватель сумел заинтересовать ребёнка техническим творчеством.',
    rating: 5,
    course: 'Анимация и Motion Design',
    date: '2024-02-05'
  },
  {
    id: 6,
    name: 'Михаил Волков',
    role: 'Папа Данила (9 лет)',
    content: 'Данил обожает Minecraft, поэтому курс программирования в Minecraft стал идеальным выбором. Он научился создавать автоматические фермы, программировать квесты и даже построил действующий калькулятор из блоков! Теперь игра стала не просто развлечением, а инструментом обучения.',
    rating: 5,
    course: 'Minecraft программирование',
    date: '2024-02-10'
  },
  {
    id: 7,
    name: 'Татьяна Новикова',
    role: 'Мама Егора (15 лет)',
    content: 'Егор мечтает работать в области кибербезопасности, и этот курс дал ему отличную базу. Изучили основы криптографии, научились находить уязвимости в программах, создали несколько проектов по защите информации. Преподаватель не только технический специалист, но и отличный педагог.',
    rating: 5,
    course: 'Кибербезопасность для детей',
    date: '2024-02-15'
  },
  {
    id: 8,
    name: 'Александр Петров',
    role: 'Папа Вани (12 лет)',
    content: 'Ваня увлекается роботами, и курс Arduino стал для него настоящей находкой. Собрал умную лампу, которая реагирует на движение, создал простую охранную систему для своей комнаты. Планируем продолжать изучение робототехники и записаться на более продвинутый курс.',
    rating: 5,
    course: 'Робототехника и Arduino',
    date: '2024-02-20'
  }
]

const videoPlaceholders = [
  {
    id: 'video1',
    title: 'Отзыв мамы Максима о курсе Scratch',
    description: 'Анна рассказывает о прогрессе сына в программировании'
  },
  {
    id: 'video2',
    title: 'Ученик показывает свою игру в Roblox',
    description: 'Андрей демонстрирует созданную им игру'
  }
]

export default function ReviewsSection() {
  const [formData, setFormData] = useState({
    name: '',
    rating: '',
    content: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          rating: parseInt(formData?.rating || '5')
        }),
      })

      if (response.ok) {
        toast({
          title: "Отзыв отправлен!",
          description: "Спасибо за ваш отзыв. Он появится на сайте после модерации.",
        })
        setFormData({ name: '', rating: '', content: '' })
      } else {
        throw new Error('Network response was not ok')
      }
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Попробуйте еще раз позже.",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 mb-6">
            <Star className="w-8 h-8 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Отзывы</span> о наших курсах
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Что говорят родители и дети о программировании в школе "Кодик"
          </p>
        </motion.div>

        {/* Video Reviews Section - Moved to Top */}
        <div className="mb-16" ref={ref}>
          <h2 className="text-3xl font-bold mb-8 text-center">
            <span className="gradient-text">Видеоотзывы</span> наших учеников
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {videoPlaceholders?.map((video, index) => (
              <motion.div
                key={video?.id || `video-${index}`}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2 }}
                className="glass-card rounded-2xl overflow-hidden course-card-hover"
              >
                <div className="relative aspect-video bg-gradient-to-br from-purple-600 via-purple-500 to-orange-500 flex items-center justify-center">
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="text-center relative z-10">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                      className="bg-white/20 backdrop-blur-sm p-6 rounded-full mb-4 mx-auto w-20 h-20 flex items-center justify-center"
                    >
                      <Play className="w-10 h-10 text-white" />
                    </motion.div>
                    <p className="text-white font-semibold text-lg mb-2">Видео скоро появится!</p>
                    <p className="text-white/80 text-sm">Загружаем отзыв...</p>
                  </div>
                </div>
                
                <div className="p-6 bg-gradient-to-br from-white/5 to-white/10">
                  <h3 className="font-bold text-lg mb-2 text-white">{video?.title || 'Video Title'}</h3>
                  <p className="text-sm text-white/70">
                    {video?.description || 'Video description'}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Reviews Grid */}
          <div className="lg:col-span-2">
            {/* Text Reviews */}
            <div className="space-y-8">
              <h2 className="text-2xl font-bold mb-8">Отзывы родителей и учеников</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {reviews?.map((review, index) => (
                  <motion.div
                    key={review?.id || `review-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="glass-card rounded-2xl p-6 course-card-hover"
                  >
                    <div className="flex items-center mb-4">
                      <Quote className="w-6 h-6 text-primary mr-3 flex-shrink-0" />
                      <div className="flex space-x-1">
                        {Array.from({ length: review?.rating || 5 })?.map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      "{review?.content || 'Review content'}"
                    </p>
                    
                    <div className="border-t border-white/10 pt-4">
                      <p className="font-semibold text-white">
                        {review?.name || 'Anonymous'}
                      </p>
                      <p className="text-sm text-primary">
                        {review?.role || 'Student'}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Курс: {review?.course || 'Unknown'}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Review Form */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="glass-card rounded-2xl p-6 sticky top-24"
            >
              <div className="flex items-center space-x-3 mb-6">
                <User className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold">Оставить отзыв</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    placeholder="Ваше имя"
                    value={formData?.name || ''}
                    onChange={(e) => handleChange('name', e.target.value)}
                    required
                    className="glass-card border-white/20"
                  />
                </div>

                <div>
                  <Select 
                    value={formData?.rating || ''} 
                    onValueChange={(value) => handleChange('rating', value)}
                  >
                    <SelectTrigger className="glass-card border-white/20">
                      <SelectValue placeholder="Оценка" />
                    </SelectTrigger>
                    <SelectContent>
                      {[5, 4, 3, 2, 1]?.map(rating => (
                        <SelectItem key={rating} value={rating?.toString() || '5'}>
                          <div className="flex items-center space-x-2">
                            <div className="flex space-x-1">
                              {Array.from({ length: rating })?.map((_, i) => (
                                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              ))}
                            </div>
                            <span>({rating})</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Textarea
                    placeholder="Расскажите о вашем опыте обучения в школе 'Кодик'. Какие курсы проходили? Что понравилось больше всего?"
                    value={formData?.content || ''}
                    onChange={(e) => handleChange('content', e.target.value)}
                    required
                    rows={6}
                    className="glass-card border-white/20"
                  />
                </div>

                <Button 
                  type="submit" 
                  disabled={isSubmitting} 
                  className="w-full"
                >
                  {isSubmitting ? (
                    'Отправляем...'
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Отправить отзыв
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Отзыв будет опубликован после модерации
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
