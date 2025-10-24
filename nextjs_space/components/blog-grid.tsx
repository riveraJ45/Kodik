
"use client"

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { blogArticles } from '@/lib/blog-data'

const categories = [
  { value: 'all', label: 'Все категории' },
  { value: 'Образование', label: 'Образование' },
  { value: 'Выбор курса', label: 'Выбор курса' },
  { value: 'Сравнение', label: 'Сравнение' },
  { value: 'Геймдев', label: 'Геймдев' },
  { value: 'Карьера', label: 'Карьера' },
  { value: 'Родителям', label: 'Родителям' }
]

export default function BlogGrid() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const filteredArticles = blogArticles?.filter(article => {
    const categoryMatch = selectedCategory === 'all' || article?.category === selectedCategory
    return categoryMatch && article?.published
  }) || []

  return (
    <div className="space-y-8">
      {/* Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl p-6"
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-3">
            <BookOpen className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">Фильтр по категориям</h3>
          </div>
          
          <div className="w-full sm:w-64">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="glass-card border-white/20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {categories?.map(cat => (
                  <SelectItem key={cat?.value || 'default'} value={cat?.value || 'all'}>
                    {cat?.label || 'Default'}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </motion.div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredArticles?.map((article, index) => (
          <motion.article
            key={article?.id || `article-${index}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="group"
          >
            <Link href={`/blog/${article?.slug || 'default'}`}>
              <div className="glass-card rounded-2xl overflow-hidden h-full course-card-hover">
                {/* Article Image */}
                <div className="relative aspect-video bg-muted">
                  <img 
                    src={article?.imageUrl || '/blog/kids-learning-programming.jpg'} 
                    alt={article?.title || 'Статья'} 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-6">
                  {/* Category & Read Time */}
                  <div className="flex items-center justify-between mb-3 text-sm">
                    <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 font-semibold">
                      {article?.category || 'Статья'}
                    </span>
                    <div className="flex items-center space-x-1 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{article?.readTime || 5} мин</span>
                    </div>
                  </div>
                  
                  {/* Title */}
                  <h2 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2">
                    {article?.title || 'Article Title'}
                  </h2>
                  
                  {/* Excerpt */}
                  <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                    {article?.excerpt || 'Article excerpt goes here...'}
                  </p>
                  
                  {/* Date & Read More */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>
                        {article?.createdAt ? 
                          new Date(article.createdAt).toLocaleDateString('ru-RU') : 
                          '01.01.2024'
                        }
                      </span>
                    </div>
                    <ArrowRight className="w-5 h-5 text-purple-600 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>

      {/* No Results */}
      {filteredArticles?.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-semibold mb-2">Статьи не найдены</h3>
          <p className="text-muted-foreground mb-6">
            В выбранной категории пока нет статей
          </p>
          <Button
            onClick={() => setSelectedCategory('all')}
            variant="outline"
            className="glass-card"
          >
            Показать все статьи
          </Button>
        </div>
      )}
    </div>
  )
}
