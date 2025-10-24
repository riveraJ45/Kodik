
"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Gift, Users, Copy, Check, Mail, Share2, Sparkles } from 'lucide-react'
import MegaMenu from '@/components/mega-menu'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'

export default function ReferralPage() {
  const [email, setEmail] = useState('')
  const [copied, setCopied] = useState(false)
  const referralCode = "FRIEND20"
  const referralLink = `https://kodik.school/quiz?ref=${referralCode}`

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink)
    setCopied(true)
    toast.success('Ссылка скопирована!')
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Школа программирования Кодик',
        text: 'Получи скидку 20% на обучение программированию!',
        url: referralLink,
      })
    } else {
      handleCopy()
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Приглашение отправлено!')
    setEmail('')
  }

  return (
    <main className="min-h-screen">
      <MegaMenu />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-orange-500 to-pink-600" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-full mb-6"
          >
            <Sparkles className="w-5 h-5 text-yellow-300" />
            <span className="text-white font-semibold">Реферальная программа</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Приведи друга –<br />
            <span className="text-yellow-300">Получи скидку 20%!</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-white/90 mb-8 max-w-2xl mx-auto"
          >
            Поделись ссылкой с друзьями и получай скидку за каждого приведённого ученика!
          </motion.p>

          {/* Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
          >
            <div className="glass-card p-6 rounded-2xl bg-white/10 backdrop-blur-md border-white/20">
              <Gift className="w-12 h-12 text-yellow-300 mx-auto mb-3" />
              <h3 className="text-white font-bold mb-2">Ты получаешь</h3>
              <p className="text-white/80 text-sm">20% скидку на следующий месяц</p>
            </div>
            <div className="glass-card p-6 rounded-2xl bg-white/10 backdrop-blur-md border-white/20">
              <Users className="w-12 h-12 text-yellow-300 mx-auto mb-3" />
              <h3 className="text-white font-bold mb-2">Друг получает</h3>
              <p className="text-white/80 text-sm">20% скидку на первый месяц</p>
            </div>
            <div className="glass-card p-6 rounded-2xl bg-white/10 backdrop-blur-md border-white/20">
              <Sparkles className="w-12 h-12 text-yellow-300 mx-auto mb-3" />
              <h3 className="text-white font-bold mb-2">Без ограничений</h3>
              <p className="text-white/80 text-sm">Приводи сколько угодно друзей!</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-4 gradient-text">
              Как это работает?
            </h2>
            <p className="text-xl text-gray-800 font-medium">
              Всего 3 простых шага
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {[
              {
                step: 1,
                title: "Поделись ссылкой",
                description: "Отправь свою реферальную ссылку друзьям или опубликуй в соцсетях",
                icon: Share2,
                color: "from-purple-500 to-pink-500"
              },
              {
                step: 2,
                title: "Друг записывается",
                description: "Твой друг записывается на курс по твоей ссылке и получает скидку",
                icon: Users,
                color: "from-orange-500 to-red-500"
              },
              {
                step: 3,
                title: "Вы оба получаете скидку",
                description: "Ты и твой друг получаете по 20% скидку на обучение!",
                icon: Gift,
                color: "from-green-500 to-emerald-500"
              }
            ].map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ y: -10 }}
                  className="relative text-center"
                >
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br ${item.color} text-white text-2xl font-bold mb-4 shadow-lg`}>
                    <Icon className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-800">
                    {item.step}. {item.title}
                  </h3>
                  <p className="text-gray-600">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>

          {/* Share section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <div className="glass-card p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-center gradient-text">
                Твоя реферальная ссылка
              </h3>

              <div className="bg-gradient-to-r from-purple-50 to-orange-50 p-4 rounded-xl mb-6">
                <p className="text-sm text-gray-600 mb-2">Твой код:</p>
                <p className="text-2xl font-bold text-purple-600">{referralCode}</p>
              </div>

              <div className="flex gap-3 mb-6">
                <Input
                  value={referralLink}
                  readOnly
                  className="flex-1 h-12 text-sm"
                />
                <Button
                  onClick={handleCopy}
                  className="bg-gradient-to-r from-purple-500 to-orange-500 hover:from-purple-600 hover:to-orange-600"
                >
                  {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                </Button>
                <Button
                  onClick={handleShare}
                  className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600"
                >
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>

              <div className="border-t pt-6">
                <h4 className="text-lg font-semibold mb-4 text-center">
                  Или отправь приглашение по email
                </h4>
                <form onSubmit={handleSubmit} className="flex gap-3">
                  <Input
                    type="email"
                    placeholder="Email друга"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 h-12"
                  />
                  <Button
                    type="submit"
                    className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 px-6"
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Отправить
                  </Button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-orange-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4 gradient-text">
              Часто задаваемые вопросы
            </h2>
          </motion.div>

          <div className="space-y-4">
            {[
              {
                q: "Сколько друзей я могу пригласить?",
                a: "Неограниченное количество! Чем больше друзей приведёшь, тем больше скидок получишь."
              },
              {
                q: "Когда я получу скидку?",
                a: "Скидка активируется автоматически после того, как твой друг оплатит первый месяц обучения."
              },
              {
                q: "Можно ли совмещать со другими акциями?",
                a: "Да, реферальная скидка суммируется с другими действующими акциями!"
              },
              {
                q: "Сколько действует скидка?",
                a: "Скидка 20% действует один месяц для каждого приведённого друга."
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-2xl"
              >
                <h3 className="font-bold text-lg mb-2 text-purple-700">{item.q}</h3>
                <p className="text-gray-600">{item.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
