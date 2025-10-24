
"use client"

import { motion } from 'framer-motion'
import { Shield, Award, Users, Clock, CheckCircle, Star } from 'lucide-react'

const signals = [
  {
    icon: Shield,
    text: "100% гарантия возврата средств",
    color: "text-green-500"
  },
  {
    icon: Users,
    text: "Более 1000+ довольных родителей",
    color: "text-blue-500"
  },
  {
    icon: Clock,
    text: "5+ лет успешной работы",
    color: "text-orange-500"
  },
  {
    icon: CheckCircle,
    text: "Сертификат после окончания курса",
    color: "text-cyan-500"
  },
  {
    icon: Star,
    text: "Рейтинг 4.9/5 на основе отзывов",
    color: "text-yellow-500"
  }
]

export default function TrustSignals() {
  return (
    <section className="py-12 bg-gradient-to-br from-purple-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-12 gradient-text"
        >
          Почему нам доверяют?
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {signals.map((signal, index) => {
            const Icon = signal.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-6 rounded-2xl flex items-start gap-4 hover:shadow-xl transition-all"
              >
                <div className={`${signal.color} p-3 bg-white rounded-xl shadow-md`}>
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-gray-700 font-medium flex-1">
                  {signal.text}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
