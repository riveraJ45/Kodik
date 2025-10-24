
"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, User, Calendar, Mail, Phone, MessageSquare, CheckCircle, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { courses } from '@/lib/courses-data'
import { toast } from 'sonner'

export default function TrialFormClient() {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    phone: '',
    course: '',
    comment: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.name || !formData.age || !formData.email || !formData.phone || !formData.course) {
      toast.error('Пожалуйста, заполните все обязательные поля')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('/api/trial-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {
        setIsSuccess(true)
        toast.success('Заявка успешно отправлена!')
      } else {
        toast.error(data.error || 'Произошла ошибка при отправке заявки')
      }
    } catch (error) {
      toast.error('Ошибка при отправке заявки. Попробуйте снова.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="pt-24 pb-12 min-h-screen">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card rounded-2xl p-8 text-center"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 mb-6">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Заявка успешно отправлена!
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8">
              Мы свяжемся с вами в ближайшее время для согласования времени пробного урока.
              Проверьте свою электронную почту и телефон.
            </p>

            <div className="space-y-4">
              <Button size="lg" onClick={() => {
                setIsSuccess(false)
                setFormData({
                  name: '',
                  age: '',
                  email: '',
                  phone: '',
                  course: '',
                  comment: ''
                })
              }}>
                Отправить ещё одну заявку
              </Button>
              
              <Button variant="outline" size="lg" onClick={() => window.location.href = '/'}>
                Вернуться на главную
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-orange-500 mb-6">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Запись на <span className="gradient-text">пробный урок</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Заполните форму ниже, и мы свяжемся с вами для согласования времени первого занятия
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-8 space-y-6">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center space-x-2">
                <User className="w-4 h-4 text-primary" />
                <span>Имя ребёнка <span className="text-red-500">*</span></span>
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Введите имя"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                required
                className="glass-input"
              />
            </div>

            {/* Age */}
            <div className="space-y-2">
              <Label htmlFor="age" className="flex items-center space-x-2">
                <Calendar className="w-4 h-4 text-primary" />
                <span>Возраст ребёнка <span className="text-red-500">*</span></span>
              </Label>
              <Select value={formData.age} onValueChange={(value) => setFormData(prev => ({ ...prev, age: value }))}>
                <SelectTrigger className="glass-input">
                  <SelectValue placeholder="Выберите возраст" />
                </SelectTrigger>
                <SelectContent>
                  {[8, 9, 10, 11, 12, 13, 14, 15].map(age => (
                    <SelectItem key={age} value={age.toString()}>
                      {age} лет
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-primary" />
                <span>Email родителя <span className="text-red-500">*</span></span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="example@mail.com"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                required
                className="glass-input"
              />
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-primary" />
                <span>Телефон <span className="text-red-500">*</span></span>
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+7 (999) 123-45-67"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                required
                className="glass-input"
              />
            </div>

            {/* Course */}
            <div className="space-y-2">
              <Label htmlFor="course" className="flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-primary" />
                <span>Выберите курс <span className="text-red-500">*</span></span>
              </Label>
              <Select value={formData.course} onValueChange={(value) => setFormData(prev => ({ ...prev, course: value }))}>
                <SelectTrigger className="glass-input">
                  <SelectValue placeholder="Выберите интересующий курс" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Пока не определились</SelectItem>
                  {courses.map(course => (
                    <SelectItem key={course.id} value={course.id}>
                      {course.icon} {course.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Comment */}
            <div className="space-y-2">
              <Label htmlFor="comment" className="flex items-center space-x-2">
                <MessageSquare className="w-4 h-4 text-primary" />
                <span>Комментарий (опционально)</span>
              </Label>
              <Textarea
                id="comment"
                placeholder="Расскажите о предпочтениях ребёнка, удобном времени для занятий или задайте вопросы"
                value={formData.comment}
                onChange={(e) => setFormData(prev => ({ ...prev, comment: e.target.value }))}
                rows={4}
                className="glass-input"
              />
            </div>

            {/* Agreement */}
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 text-sm text-muted-foreground">
              <p>
                Нажимая кнопку "Отправить заявку", вы соглашаетесь с{' '}
                <a href="/offer" target="_blank" className="text-primary hover:underline font-medium">
                  публичной офертой
                </a>
                {' '}и даёте согласие на обработку персональных данных
              </p>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-purple-500 to-orange-500 hover:from-purple-600 hover:to-orange-600 text-white font-semibold text-lg"
            >
              {isSubmitting ? 'Отправка...' : 'Отправить заявку'}
            </Button>
          </form>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center"
        >
          <p className="text-muted-foreground mb-4">
            Есть вопросы? Напишите нам на{' '}
            <a href="mailto:rivera2017s@yandex.ru" className="text-primary hover:underline font-medium">
              rivera2017s@yandex.ru
            </a>
            {' '}или позвоните по телефону{' '}
            <a href="tel:+79994535664" className="text-primary hover:underline font-medium">
              +7 (999) 453-56-64
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  )
}
