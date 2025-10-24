
"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Menu, X, Code2, BookOpen, User, MessageSquare, HelpCircle, Star, Gamepad2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { href: '/', label: 'Главная', icon: Code2 },
    { href: '/courses', label: 'Курсы', icon: BookOpen },
    { href: '/teacher', label: 'Преподаватель', icon: User },
    { href: '/blog', label: 'Блог', icon: MessageSquare },
    { href: '/faq', label: 'FAQ', icon: HelpCircle },
    { href: '/reviews', label: 'Отзывы', icon: Star },
    { href: '/quiz', label: 'Подобрать курс', icon: Gamepad2 },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-gradient-to-r from-purple-950/98 to-indigo-950/98 backdrop-blur-lg shadow-2xl py-2 border-b border-white/20' 
          : 'bg-gradient-to-r from-purple-950/98 to-indigo-950/98 backdrop-blur-xl shadow-xl py-4 border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative w-10 h-10 overflow-hidden rounded-full ring-2 ring-white/30 group-hover:ring-white/50 transition-all">
              <Image
                src="/owl-logo.png"
                alt="Кодик"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-2xl font-bold text-white drop-shadow-lg">Кодик</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems?.map((item) => {
              const IconComponent = item?.icon
              return (
                <Link
                  key={item?.href || 'default'}
                  href={item?.href || '/'}
                  className="flex items-center space-x-2 text-white hover:text-orange-300 hover:scale-105 transition-all duration-200 font-semibold drop-shadow-lg"
                >
                  {IconComponent && <IconComponent className="w-4 h-4" />}
                  <span>{item?.label || 'Default'}</span>
                </Link>
              )
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button asChild className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold border-0 rounded-full px-6 shadow-lg hover:shadow-xl hover:scale-105 transition-all">
              <Link href="/quiz">Пробный урок</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-white hover:bg-white/20"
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
            {navItems?.map((item) => {
              const IconComponent = item?.icon
              return (
                <Link
                  key={item?.href || 'default'}
                  href={item?.href || '/'}
                  className="flex items-center space-x-3 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-white font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  {IconComponent && <IconComponent className="w-5 h-5" />}
                  <span>{item?.label || 'Default'}</span>
                </Link>
              )
            })}
            <Button asChild className="w-full mt-4 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold">
              <Link href="/quiz" onClick={() => setIsOpen(false)}>
                Начать обучение
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  )
}
