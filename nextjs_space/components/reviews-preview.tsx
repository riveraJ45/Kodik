
"use client"

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const reviews = [
  {
    id: 1,
    name: 'Анна, мама Максима (10 лет)',
    content: 'Максим в восторге от уроков! За месяц создал свою первую игру в Scratch. Преподаватель очень терпеливый и умеет объяснять сложные вещи простым языком.',
    rating: 5,
    course: 'Scratch'
  },
  {
    id: 2,
    name: 'Дмитрий, папа Софии (12 лет)',
    content: 'София всегда мечтала создать свой сайт. После курса веб-разработки она не только создала красивый сайт-портфолио, но и помогает бабушке с интернет-магазином!',
    rating: 5,
    course: 'HTML/CSS'
  },
  {
    id: 3,
    name: 'Елена, мама Артёма (14 лет)',
    content: 'Python казался нам очень сложным, но преподаватель объяснил всё так понятно! Артём уже написал бота для нашего семейного чата в Telegram.',
    rating: 5,
    course: 'Python'
  },
  {
    id: 4,
    name: 'Андрей (13 лет)',
    content: 'Я создал свою игру в Roblox и уже более 100 человек в неё играют! Это невероятное чувство, когда твоё творение нравится другим людям.',
    rating: 5,
    course: 'Roblox'
  }
]

export default function ReviewsPreview() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section ref={ref} className="py-24 px-4 sm:px-6 lg:px-8 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Что говорят <span className="gradient-text">родители</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Отзывы родителей и детей о наших курсах программирования
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews?.map((review, index) => (
            <motion.div
              key={review?.id || `review-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 course-card-hover"
            >
              <div className="flex items-center mb-4">
                <Quote className="w-8 h-8 text-primary mr-3" />
                <div className="flex space-x-1">
                  {Array.from({ length: review?.rating || 5 })?.map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>
              
              <p className="text-muted-foreground mb-4 italic">
                "{review?.content || 'Отзыв не загружен'}"
              </p>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">
                    {review?.name || 'Аноним'}
                  </p>
                  <p className="text-sm text-primary">
                    Курс: {review?.course || 'Неизвестно'}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button asChild size="lg" variant="outline" className="glass-card">
            <Link href="/reviews">
              Читать все отзывы
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
