

"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Gift, Zap, Check, Sparkles, User, Phone, Mail, Calendar, MessageSquare, Briefcase, Code2, GraduationCap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { useToast } from '@/hooks/use-toast'
import { courses } from '@/lib/courses-data'

// Discount tiers based on number of lessons
const getDiscount = (lessons: number): number => {
  if (lessons >= 32) return 20
  if (lessons >= 24) return 15
  if (lessons >= 16) return 10
  if (lessons >= 8) return 5
  return 0
}

const getDiscountBadge = (lessons: number) => {
  const discount = getDiscount(lessons)
  if (discount === 0) return null
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-bold shadow-lg"
    >
      <Gift className="w-4 h-4" />
      Скидка {discount}%
    </motion.div>
  )
}

export default function PurchaseClient() {
  const [selectedCourse, setSelectedCourse] = useState('')
  const [lessonCount, setLessonCount] = useState([16])
  const [formData, setFormData] = useState({
    studentFirstName: '',
    studentLastName: '',
    studentAge: '',
    studentExperience: '',
    parentFirstName: '',
    parentLastName: '',
    email: '',
    phone: '',
    preferredTime: '',
    comment: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const course = courses.find(c => c.id === selectedCourse)
  const basePrice = course?.price || 2000
  const discount = getDiscount(lessonCount[0])
  const discountAmount = (basePrice * lessonCount[0] * discount) / 100
  const totalWithoutDiscount = basePrice * lessonCount[0]
  const totalPrice = totalWithoutDiscount - discountAmount

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!selectedCourse) {
      toast({
        title: "Выберите курс",
        description: "Пожалуйста, выберите курс из списка",
        variant: "destructive"
      })
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/course-purchase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          studentAge: parseInt(formData?.studentAge || '0'),
          studentName: `${formData.studentFirstName} ${formData.studentLastName}`,
          parentName: `${formData.parentFirstName} ${formData.parentLastName}`,
          course: course?.title || 'Неизвестный курс',
          lessonCount: lessonCount[0],
          pricePerLesson: basePrice,
          totalPrice,
          discount: discount
        }),
      })

      if (response.ok) {
        toast({
          title: "Заявка отправлена!",
          description: "Мы свяжемся с вами для оплаты и начала обучения.",
        })
        setFormData({ 
          studentFirstName: '', studentLastName: '', studentAge: '', studentExperience: '',
          parentFirstName: '', parentLastName: '', email: '', phone: '', preferredTime: '', comment: '' 
        })
      } else {
        throw new Error('Network response was not ok')
      }
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Попробуйте еще раз или напишите нам напрямую.",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="pt-32 pb-20 min-h-screen relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-950 via-slate-900 to-blue-950">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="inline-block mb-4"
          >
            <Sparkles className="w-16 h-16 text-yellow-500" />
          </motion.div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
            Купить курс программирования
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Выберите курс и количество уроков.
            <br />
            <span className="text-primary font-bold">Получите скидку до 20%</span> на большие пакеты!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Left Column - Course and Lessons Selection */}
          <div className="space-y-8">
            {/* Course Selection */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="glass-card rounded-2xl p-8">
                <h2 className="text-2xl font-bold mb-4 flex items-center">
                  <Code2 className="w-6 h-6 mr-2 text-purple-500" />
                  Выберите курс
                </h2>
                <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                  <SelectTrigger className="glass-card border-white/20 h-14 text-lg">
                    <SelectValue placeholder="Выберите курс для изучения" />
                  </SelectTrigger>
                  <SelectContent>
                    {courses.map(course => (
                      <SelectItem key={course.id} value={course.id}>
                        <div className="flex items-center gap-3 py-1">
                          <span className="text-2xl">{course.icon}</span>
                          <div>
                            <div className="font-semibold">{course.title}</div>
                            <div className="text-xs text-muted-foreground">{course.price}₽ за урок</div>
                          </div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </motion.div>

            {/* Lesson Count Selection */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="glass-card rounded-2xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold flex items-center">
                    <GraduationCap className="w-6 h-6 mr-2 text-blue-500" />
                    Количество уроков
                  </h2>
                  {getDiscountBadge(lessonCount[0])}
                </div>

                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-6xl font-bold gradient-text mb-2">
                      {lessonCount[0]}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {lessonCount[0] === 1 ? 'урок' : lessonCount[0] < 5 ? 'урока' : 'уроков'}
                    </div>
                  </div>

                  <div className="px-4">
                    <Slider
                      value={lessonCount}
                      onValueChange={setLessonCount}
                      min={1}
                      max={32}
                      step={1}
                      className="cursor-pointer"
                    />
                    <div className="flex justify-between mt-2 text-xs text-gray-800">
                      <span>1 урок</span>
                      <span>32 урока</span>
                    </div>
                  </div>

                  {/* Discount Milestones */}
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { lessons: 8, discount: 5, color: 'blue' },
                      { lessons: 16, discount: 10, color: 'purple' },
                      { lessons: 24, discount: 15, color: 'orange' },
                      { lessons: 32, discount: 20, color: 'green' }
                    ].map(milestone => (
                      <div 
                        key={milestone.lessons}
                        className={`p-3 rounded-xl border-2 transition-all ${
                          lessonCount[0] >= milestone.lessons 
                            ? `bg-${milestone.color}-500/20 border-${milestone.color}-500` 
                            : 'bg-white/5 border-white/10'
                        }`}
                      >
                        <div className="text-xs text-gray-800">от {milestone.lessons} уроков</div>
                        <div className="font-bold text-sm">скидка {milestone.discount}%</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Summary */}
            {selectedCourse && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-500/10 to-transparent rounded-full blur-3xl" />
                  
                  <div className="relative">
                    <h3 className="text-2xl font-bold mb-6 flex items-center">
                      <Sparkles className="w-6 h-6 mr-2 text-yellow-500" />
                      Ваш заказ
                    </h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{course?.icon}</span>
                          <div>
                            <div className="font-semibold">{course?.title}</div>
                            <div className="text-sm text-muted-foreground">{lessonCount[0]} {lessonCount[0] === 1 ? 'урок' : lessonCount[0] < 5 ? 'урока' : 'уроков'}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          {discount > 0 && (
                            <div className="text-sm text-muted-foreground line-through">
                              {totalWithoutDiscount}₽
                            </div>
                          )}
                          <div className="text-xl font-bold">{Math.round(totalPrice)}₽</div>
                        </div>
                      </div>

                      {discount > 0 && (
                        <motion.div
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="p-4 rounded-xl bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Gift className="w-5 h-5 text-green-500" />
                              <span className="font-semibold">Ваша скидка</span>
                            </div>
                            <div className="text-xl font-bold text-green-500">
                              -{Math.round(discountAmount)}₽ ({discount}%)
                            </div>
                          </div>
                        </motion.div>
                      )}

                      <div className="flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-primary/20 to-purple-500/20 border border-primary/30">
                        <span className="text-lg font-bold">Итого к оплате:</span>
                        <span className="text-3xl font-bold gradient-text">{Math.round(totalPrice)}₽</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="glass-card rounded-2xl p-8 sticky top-24">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <Star className="w-6 h-6 mr-2 text-yellow-500" />
                Оформление заявки
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Student Info */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <User className="w-4 h-4" />
                    <span>Данные ученика</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      placeholder="Имя ученика*"
                      value={formData?.studentFirstName || ''}
                      onChange={(e) => setFormData({...formData, studentFirstName: e.target.value})}
                      required
                      className="glass-card border-white/20"
                    />
                    <Input
                      placeholder="Фамилия ученика*"
                      value={formData?.studentLastName || ''}
                      onChange={(e) => setFormData({...formData, studentLastName: e.target.value})}
                      required
                      className="glass-card border-white/20"
                    />
                  </div>
                  
                  <Select
                    value={formData?.studentAge || ''}
                    onValueChange={(value) => setFormData({...formData, studentAge: value})}
                  >
                    <SelectTrigger className="glass-card border-white/20">
                      <SelectValue placeholder="Возраст ученика*" />
                    </SelectTrigger>
                    <SelectContent>
                      {Array.from({ length: 7 }, (_, i) => i + 8)?.map(age => (
                        <SelectItem key={age} value={age?.toString() || '8'}>
                          {age} лет
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select
                    value={formData?.studentExperience || ''}
                    onValueChange={(value) => setFormData({...formData, studentExperience: value})}
                  >
                    <SelectTrigger className="glass-card border-white/20">
                      <SelectValue placeholder="Опыт программирования" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Без опыта</SelectItem>
                      <SelectItem value="beginner">Начальный (менее года)</SelectItem>
                      <SelectItem value="intermediate">Средний (1-2 года)</SelectItem>
                      <SelectItem value="advanced">Продвинутый (более 2 лет)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="border-t border-white/10 my-4" />

                {/* Parent Info */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Briefcase className="w-4 h-4" />
                    <span>Контактные данные родителя</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      placeholder="Имя родителя*"
                      value={formData?.parentFirstName || ''}
                      onChange={(e) => setFormData({...formData, parentFirstName: e.target.value})}
                      required
                      className="glass-card border-white/20"
                    />
                    <Input
                      placeholder="Фамилия родителя*"
                      value={formData?.parentLastName || ''}
                      onChange={(e) => setFormData({...formData, parentLastName: e.target.value})}
                      required
                      className="glass-card border-white/20"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="Email родителя*"
                      value={formData?.email || ''}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                      className="glass-card border-white/20 flex-1"
                    />
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <Input
                      type="tel"
                      placeholder="Телефон*"
                      value={formData?.phone || ''}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      required
                      className="glass-card border-white/20 flex-1"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <Select
                      value={formData?.preferredTime || ''}
                      onValueChange={(value) => setFormData({...formData, preferredTime: value})}
                    >
                      <SelectTrigger className="glass-card border-white/20 flex-1">
                        <SelectValue placeholder="Желаемое время занятий" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="morning">Утро (9:00 - 12:00)</SelectItem>
                        <SelectItem value="afternoon">День (12:00 - 16:00)</SelectItem>
                        <SelectItem value="evening">Вечер (16:00 - 20:00)</SelectItem>
                        <SelectItem value="weekend">Выходные</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="border-t border-white/10 my-4" />

                {/* Comment */}
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-muted-foreground" />
                  <Textarea
                    placeholder="Дополнительные пожелания или вопросы"
                    value={formData?.comment || ''}
                    onChange={(e) => setFormData({...formData, comment: e.target.value})}
                    className="glass-card border-white/20 flex-1"
                    rows={3}
                  />
                </div>
                
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting || !selectedCourse} 
                    size="lg"
                    className="w-full shadow-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold border-0 text-lg py-6"
                  >
                    {isSubmitting ? 'Отправляем...' : selectedCourse ? `🎉 Оформить заказ на ${Math.round(totalPrice)}₽` : '🎉 Оформить заказ'}
                  </Button>
                </motion.div>
                
                <p className="text-xs text-gray-800 text-center flex items-center justify-center">
                  <Sparkles className="w-3 h-3 mr-1" />
                  После отправки заявки мы свяжемся с вами для оплаты и начала обучения
                </p>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="glass-card rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-4">
              <Check className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-bold mb-2">Гарантия качества</h4>
            <p className="text-sm text-muted-foreground">
              Если первый урок не понравится — вернём деньги
            </p>
          </div>

          <div className="glass-card rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-bold mb-2">Быстрый старт</h4>
            <p className="text-sm text-muted-foreground">
              Начните обучение уже на следующий день
            </p>
          </div>

          <div className="glass-card rounded-xl p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mx-auto mb-4">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <h4 className="font-bold mb-2">Бонусы</h4>
            <p className="text-sm text-muted-foreground">
              Материалы и записи уроков в подарок
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

