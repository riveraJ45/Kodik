
"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Send, MessageSquare, Phone, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'

export default function ContactSection() {
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const { toast } = useToast()
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast({
          title: "Сообщение отправлено!",
          description: "Мы свяжемся с вами в ближайшее время.",
        })
        setFormData({ name: '', email: '', phone: '', message: '' })
      } else {
        toast({
          title: "Ошибка",
          description: "Попробуйте еще раз или напишите нам напрямую.",
          variant: "destructive"
        })
      }
    } catch (error) {
      toast({
        title: "Ошибка",
        description: "Проверьте подключение к интернету.",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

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
            Связаться с <span className="gradient-text">нами</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Остались вопросы? Напишите нам, и мы поможем выбрать идеальный курс для вашего ребёнка
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="relative">
                  <Input
                    type="text"
                    name="name"
                    placeholder="Ваше имя"
                    value={formData?.name || ''}
                    onChange={handleChange}
                    required
                    className="glass-card border-white/20 pl-4"
                  />
                </div>
                <div className="relative">
                  <Input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData?.email || ''}
                    onChange={handleChange}
                    required
                    className="glass-card border-white/20 pl-4"
                  />
                </div>
              </div>
              
              <div className="relative">
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Телефон"
                  value={formData?.phone || ''}
                  onChange={handleChange}
                  required
                  className="glass-card border-white/20 pl-4"
                />
              </div>
              
              <div className="relative">
                <Textarea
                  name="message"
                  placeholder="Расскажите о ребёнке: возраст, интересы, опыт программирования..."
                  value={formData?.message || ''}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="glass-card border-white/20 pl-4"
                />
              </div>
              
              <Button 
                type="submit" 
                size="lg" 
                disabled={isLoading}
                className="w-full"
              >
                {isLoading ? (
                  'Отправляем...'
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Отправить сообщение
                  </>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-2xl font-semibold mb-6">Почему выбирают Кодик?</h3>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Индивидуальный подход</h4>
                    <p className="text-muted-foreground text-sm">Каждый урок адаптирован под интересы и способности ребёнка</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Быстрая связь</h4>
                    <p className="text-muted-foreground text-sm">Отвечаем на вопросы в течение часа в рабочее время</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="p-2 rounded-lg bg-gradient-to-r from-orange-500 to-red-500">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Поддержка родителей</h4>
                    <p className="text-muted-foreground text-sm">Регулярно информируем о прогрессе ребёнка</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-xl font-semibold mb-4">Контакты</h3>
              <div className="space-y-3 text-muted-foreground">
                <div className="flex items-center space-x-3">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>info@kodik-school.ru</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>+7 (999) 123-45-67</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MessageSquare className="w-4 h-4 text-primary" />
                  <span>Поддержка: Пн-Пт 9:00-20:00</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
