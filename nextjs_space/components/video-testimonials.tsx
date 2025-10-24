
"use client"

import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import Image from 'next/image'

const testimonials = [
  {
    id: 1,
    name: "Елена Смирнова",
    role: "Мама Максима, 12 лет",
    text: "Максим прошёл курс Unity и создал свою первую игру! Теперь мечтает стать разработчиком игр.",
    thumbnail: "/teacher.jpg",
    isPlaceholder: true
  },
  {
    id: 2,
    name: "Андрей Петров",
    role: "Папа Софии, 10 лет",
    text: "София увлеклась программированием через Scratch. Спасибо школе Кодик за индивидуальный подход!",
    thumbnail: "/teacher.jpg",
    isPlaceholder: true
  }
]

export default function VideoTestimonials() {
  return (
    <section className="py-20 bg-gradient-to-br from-purple-900 to-orange-700 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{ backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, rgba(255,255,255,0.03) 0px, transparent 1px, transparent 40px)' }} />
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4 text-white">
            Отзывы родителей
          </h2>
          <p className="text-xl text-white/80">
            Узнайте, что говорят родители наших учеников
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="group relative cursor-pointer"
            >
              {/* Video thumbnail */}
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gray-800 relative">
                  <Image
                    src={testimonial.thumbnail}
                    alt={testimonial.name}
                    fill
                    className="object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                  />
                </div>
                
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-white/90 backdrop-blur-sm rounded-full p-6 shadow-xl group-hover:bg-orange-500 transition-colors"
                  >
                    <Play className="w-12 h-12 text-purple-600 group-hover:text-white transition-colors" fill="currentColor" />
                  </motion.div>
                </div>

                {/* Placeholder badge */}
                {testimonial.isPlaceholder && (
                  <div className="absolute top-4 right-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    🎬 Скоро появится
                  </div>
                )}

                {/* Gradient overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <h3 className="text-white font-bold text-xl mb-1">{testimonial.name}</h3>
                  <p className="text-white/80 text-sm mb-2">{testimonial.role}</p>
                  <p className="text-white/90 text-sm line-clamp-2">{testimonial.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
