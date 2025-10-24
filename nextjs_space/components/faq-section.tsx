
"use client"

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { HelpCircle, Plus, Minus } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

const faqData = [
  {
    id: 1,
    question: 'Какой возраст подходит для начала изучения программирования?',
    answer: 'Начинать можно уже с 6-8 лет с визуальных языков программирования, таких как Scratch. Для текстового программирования (Python, JavaScript) оптимальный возраст — 10-12 лет. Однако все дети развиваются по-разному, поэтому мы проводим пробные уроки для определения готовности ребёнка.',
    category: 'Возраст'
  },
  {
    id: 2,
    question: 'Нужен ли предварительный опыт программирования?',
    answer: 'Абсолютно нет! Наши курсы разработаны специально для начинающих. Мы начинаем с самых основ и постепенно усложняем материал. Единственное требование — базовые навыки работы с компьютером (умение пользоваться мышкой и клавиатурой).',
    category: 'Подготовка'
  },
  {
    id: 3,
    question: 'Какие технические требования к компьютеру?',
    answer: 'Для большинства курсов достаточно обычного домашнего компьютера или ноутбука с Windows, macOS или Linux. Минимальные требования: 4 ГБ оперативной памяти, стабильное интернет-соединение. Для курсов по Unity или Blender потребуется более мощный компьютер — мы обсудим это индивидуально.',
    category: 'Технические'
  },
  {
    id: 4,
    question: 'Как проходят онлайн-уроки?',
    answer: 'Уроки проходят в формате видеозвонка один на один с преподавателем через Zoom или Skype. Длительность урока — 50 минут. Преподаватель делится экраном, объясняет материал, а ученик выполняет задания на своём компьютере. Все материалы урока сохраняются и отправляются ученику.',
    category: 'Формат'
  },
  {
    id: 5,
    question: 'Что если ребёнок пропустил урок?',
    answer: 'Если урок отменён за 24 часа до начала, он переносится на удобное время. При отмене менее чем за 24 часа урок считается проведённым. В экстренных ситуациях (болезнь, форс-мажор) мы всегда идём навстречу и переносим урок без потери оплаты.',
    category: 'Пропуски'
  },
  {
    id: 6,
    question: 'Как происходит оплата курсов?',
    answer: 'Оплата производится за пакет уроков (от 4 до 32 уроков). Принимаем оплату банковскими картами, банковскими переводами. Возможна рассрочка на несколько месяцев. Первый урок всегда пробный и бесплатный.',
    category: 'Оплата'
  },
  {
    id: 7,
    question: 'Можно ли вернуть деньги, если курс не подошёл?',
    answer: 'Да, если после первых трёх оплаченных уроков курс не подошёл, мы возвращаем деньги за неиспользованные уроки. Возврат происходит в течение 14 рабочих дней на карту или счёт, с которого производилась оплата.',
    category: 'Возврат'
  },
  {
    id: 8,
    question: 'Выдаётся ли сертификат по окончании курса?',
    answer: 'После прохождения полного курса (обычно 16-24 урока) ученик получает именной сертификат школы "Кодик" с указанием изученных тем и созданных проектов. Сертификат высылается в электронном виде, по желанию можем отправить печатную версию.',
    category: 'Сертификаты'
  },
  {
    id: 9,
    question: 'Что делать, если у ребёнка возникли технические проблемы?',
    answer: 'У нас есть техническая поддержка, которая поможет решить любые вопросы: установить программы, настроить подключение, исправить ошибки в коде. Поддержка доступна в рабочие дни с 9:00 до 20:00 через чат, email или телефон.',
    category: 'Поддержка'
  },
  {
    id: 10,
    question: 'Можно ли заниматься в группе с друзьями?',
    answer: 'Основной формат — индивидуальные занятия, но по запросу мы можем организовать групповые уроки для 2-3 друзей одного возраста и уровня. Групповые занятия дешевле индивидуальных, но требуют координации расписания всех участников.',
    category: 'Формат'
  },
  {
    id: 11,
    question: 'Как отслеживается прогресс ребёнка?',
    answer: 'После каждого урока преподаватель отправляет родителям краткий отчёт о пройденных темах и домашнем задании. Раз в месяц проводится более подробная обратная связь с демонстрацией созданных проектов и планами на следующий период.',
    category: 'Прогресс'
  },
  {
    id: 12,
    question: 'Что если ребёнок хочет сменить направление?',
    answer: 'Смена курса возможна в любой момент. Например, если ребёнок начал с веб-разработки, но заинтересовался созданием игр, мы поможем перейти на соответствующий курс. Неиспользованные уроки переносятся на новое направление.',
    category: 'Смена курса'
  }
]

const categories = ['Все вопросы', 'Возраст', 'Подготовка', 'Технические', 'Формат', 'Оплата', 'Поддержка']

export default function FAQSection() {
  const [selectedCategory, setSelectedCategory] = useState('Все вопросы')
  const [openItems, setOpenItems] = useState<number[]>([])
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const filteredFAQs = selectedCategory === 'Все вопросы' 
    ? faqData 
    : faqData?.filter(faq => faq?.category === selectedCategory)

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  return (
    <div className="pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mb-6">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Часто задаваемые <span className="gradient-text">вопросы</span>
          </h1>
          
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Ответы на самые популярные вопросы родителей о наших курсах программирования
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex flex-wrap justify-center gap-3">
            {categories?.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "" : "glass-card"}
              >
                {category}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          {filteredFAQs?.map((faq, index) => (
            <motion.div
              key={faq?.id || `faq-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <Collapsible
                open={openItems.includes(faq?.id || 0)}
                onOpenChange={() => toggleItem(faq?.id || 0)}
              >
                <CollapsibleTrigger asChild>
                  <div className="w-full p-6 text-left hover:bg-gray-50 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2 text-gray-900">
                          {faq?.question || 'Question text'}
                        </h3>
                        <span className="text-sm font-medium text-purple-600">
                          {faq?.category || 'Category'}
                        </span>
                      </div>
                      <div className="ml-4 flex-shrink-0">
                        {openItems.includes(faq?.id || 0) ? (
                          <Minus className="w-5 h-5 text-purple-600" />
                        ) : (
                          <Plus className="w-5 h-5 text-purple-600" />
                        )}
                      </div>
                    </div>
                  </div>
                </CollapsibleTrigger>
                
                <CollapsibleContent>
                  <div className="px-6 pb-6">
                    <div className="h-px bg-white/10 mb-4" />
                    <p className="text-gray-700 leading-relaxed">
                      {faq?.answer || 'Answer text'}
                    </p>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="glass-card rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4">
              Не нашли ответ на свой вопрос?
            </h2>
            <p className="text-gray-700 mb-6">
              Свяжитесь с нами, и мы ответим на любые вопросы о программировании для детей
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold border-0">
                <a href="mailto:info@kodik-school.ru">
                  Написать нам
                </a>
              </Button>
              <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold border-0">
                <a href="tel:+79991234567">
                  Позвонить: +7 (999) 123-45-67
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
