
"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Code2, BookOpen, User, MessageSquare, HelpCircle, Star, Gamepad2, Sparkles, ChevronDown, MoreHorizontal, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { courses } from '@/lib/courses-data'

const courseCategories = [
  { id: 'games', label: 'Игры', icon: Gamepad2, color: 'text-orange-500' },
  { id: 'web', label: 'Веб', icon: Code2, color: 'text-blue-500' },
  { id: 'mobile', label: 'Мобильные', icon: BookOpen, color: 'text-purple-500' },
  { id: 'design', label: 'Дизайн', icon: Star, color: 'text-pink-500' },
  { id: 'ai', label: 'ИИ', icon: Sparkles, color: 'text-cyan-500' },
]

export default function MegaMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [showCourses, setShowCourses] = useState(false)
  const [showMore, setShowMore] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { href: '/', label: 'Главная', icon: Code2 },
    { href: '/purchase', label: 'Купить курс', icon: ShoppingCart },
    { href: '/blog', label: 'Блог', icon: MessageSquare },
    { href: '/reviews', label: 'Отзывы', icon: Star },
    { href: '/faq', label: 'FAQ', icon: HelpCircle },
  ]

  const moreItems = [
    { href: '/teacher', label: 'Преподаватель', icon: User },
    { href: '/offer', label: 'Публичная оферта', icon: BookOpen },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/95 backdrop-blur-lg shadow-lg py-3 border-b border-gray-200' 
          : 'bg-white/90 backdrop-blur-md py-4 border-b border-gray-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative w-11 h-11 overflow-hidden rounded-xl ring-2 ring-purple-200 group-hover:ring-purple-400 transition-all">
              <Image
                src="/owl-logo.png"
                alt="Кодик"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">Кодик</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {/* Courses with mega menu */}
            <div
              className="relative"
              onMouseEnter={() => setShowCourses(true)}
              onMouseLeave={() => setShowCourses(false)}
            >
              <Link href="/courses" className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-200 font-medium">
                <BookOpen className="w-4 h-4" />
                <span>Курсы</span>
                <ChevronDown className="w-3 h-3" />
              </Link>

              <AnimatePresence>
                {showCourses && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 top-full mt-2 w-[700px] bg-white rounded-2xl shadow-2xl p-6 border border-gray-200"
                  >
                    <div className="mb-5">
                      <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent mb-2">Выберите курс</h3>
                      <p className="text-sm text-gray-600">Найдите идеальный курс для вашего ребёнка</p>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-5">
                      {courseCategories.map((category) => {
                        const Icon = category.icon
                        const categoryCourses = courses.filter(c => c.category === category.id)
                        
                        return (
                          <div key={category.id} className="space-y-2">
                            <div className="flex items-center gap-2 mb-3 p-2 bg-gradient-to-r from-purple-50 to-orange-50 rounded-lg">
                              <Icon className={`w-5 h-5 ${category.color}`} />
                              <span className="font-bold text-gray-800 text-sm">{category.label}</span>
                              <span className="text-xs text-gray-500 ml-auto bg-white px-2 py-0.5 rounded-full">{categoryCourses.length}</span>
                            </div>
                            <div className="space-y-1">
                              {categoryCourses.slice(0, 2).map((course) => (
                                <Link
                                  key={course.id}
                                  href={`/courses/${course.id}`}
                                  className="block p-2 rounded-lg hover:bg-purple-50 transition-colors group"
                                  onClick={() => setShowCourses(false)}
                                >
                                  <p className="text-sm font-medium line-clamp-1 text-gray-700 group-hover:text-purple-600">{course.title}</p>
                                  <p className="text-xs text-gray-500">{course.ageRange}</p>
                                </Link>
                              ))}
                            </div>
                          </div>
                        )
                      })}
                    </div>

                    <Link
                      href="/courses"
                      onClick={() => setShowCourses(false)}
                      className="block text-center py-3 rounded-xl bg-gradient-to-r from-purple-600 to-orange-500 text-white font-semibold hover:from-purple-700 hover:to-orange-600 transition-all shadow-md hover:shadow-lg"
                    >
                      Смотреть все курсы →
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navItems.map((item) => {
              const IconComponent = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-200 font-medium"
                >
                  <IconComponent className="w-4 h-4" />
                  <span>{item.label}</span>
                </Link>
              )
            })}

            {/* More menu */}
            <div
              className="relative"
              onMouseEnter={() => setShowMore(true)}
              onMouseLeave={() => setShowMore(false)}
            >
              <div className="flex items-center space-x-2 px-4 py-2 rounded-lg text-gray-700 hover:text-purple-600 hover:bg-purple-50 transition-all duration-200 font-medium cursor-pointer">
                <MoreHorizontal className="w-4 h-4" />
                <span>Ещё</span>
                <ChevronDown className="w-3 h-3" />
              </div>

              <AnimatePresence>
                {showMore && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl p-2 border border-gray-200"
                  >
                    {moreItems.map((item) => {
                      const IconComponent = item.icon
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setShowMore(false)}
                          className="flex items-center space-x-3 p-3 rounded-lg hover:bg-purple-50 transition-colors group"
                        >
                          <IconComponent className="w-5 h-5 text-purple-600" />
                          <span className="text-sm text-gray-700 group-hover:text-purple-600 font-medium">{item.label}</span>
                        </Link>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button asChild className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold border-0 rounded-xl px-6 py-2.5 shadow-md hover:shadow-lg transition-all hover:scale-105">
              <Link href="/quiz">Пробный урок</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-gray-700 hover:bg-purple-50"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
          className="lg:hidden overflow-hidden"
        >
          <div className="py-4 space-y-2">
            <Link
              href="/courses"
              className="flex items-center space-x-3 p-3 rounded-lg bg-purple-50 hover:bg-purple-100 transition-all text-gray-700 font-medium"
              onClick={() => setIsOpen(false)}
            >
              <BookOpen className="w-5 h-5 text-purple-600" />
              <span>Курсы</span>
            </Link>
            {navItems.map((item) => {
              const IconComponent = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center space-x-3 p-3 rounded-lg bg-purple-50 hover:bg-purple-100 transition-all text-gray-700 font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  <IconComponent className="w-5 h-5 text-purple-600" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
            {moreItems.map((item) => {
              const IconComponent = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center space-x-3 p-3 rounded-lg bg-purple-50 hover:bg-purple-100 transition-all text-gray-700 font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  <IconComponent className="w-5 h-5 text-purple-600" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
            <div className="flex gap-2 mt-4">
              <Button asChild className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold rounded-xl py-2.5 shadow-md">
                <Link href="/quiz" onClick={() => setIsOpen(false)}>
                  Пробный урок
                </Link>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  )
}
