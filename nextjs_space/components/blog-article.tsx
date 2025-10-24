
"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, Share2, BookOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useToast } from '@/hooks/use-toast'
import { BlogArticle as BlogArticleType } from '@/lib/blog-data'

interface BlogArticleProps {
  article: BlogArticleType
}

export default function BlogArticle({ article }: BlogArticleProps) {
  const { toast } = useToast()

  const handleShare = async () => {
    if (navigator?.share) {
      try {
        await navigator.share({
          title: article?.title || 'Статья',
          text: article?.excerpt || '',
          url: window.location.href,
        })
      } catch (err) {
        // User cancelled or error occurred
      }
    } else {
      // Fallback to copying URL
      try {
        await navigator.clipboard.writeText(window.location.href)
        toast({
          title: "Ссылка скопирована!",
          description: "Ссылка на статью скопирована в буфер обмена.",
        })
      } catch (err) {
        toast({
          title: "Ошибка",
          description: "Не удалось скопировать ссылку.",
          variant: "destructive"
        })
      }
    }
  }

  return (
    <div className="pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Button variant="ghost" asChild className="glass-card">
            <Link href="/blog">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Назад к блогу
            </Link>
          </Button>
        </motion.div>

        {/* Article Header */}
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          {/* Category */}
          <div className="flex items-center space-x-4 mb-4">
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
              {article?.category || 'Статья'}
            </span>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>
                  {article?.createdAt ? 
                    new Date(article.createdAt).toLocaleDateString('ru-RU', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    }) : 
                    '1 января 2024'
                  }
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{article?.readTime || 5} мин чтения</span>
              </div>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            {article?.title || 'Article Title'}
          </h1>

          {/* Excerpt */}
          <p className="text-xl text-muted-foreground mb-6">
            {article?.excerpt || 'Article excerpt goes here...'}
          </p>

          {/* Share Button */}
          <Button 
            onClick={handleShare}
            variant="outline" 
            className="glass-card"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Поделиться
          </Button>
        </motion.header>

        {/* Article Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative aspect-video rounded-2xl overflow-hidden mb-12 shadow-2xl"
        >
          <img 
            src={article?.imageUrl || '/blog/kids-learning-programming.jpg'} 
            alt={article?.title || 'Статья'} 
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Article Content */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="prose prose-lg prose-invert max-w-none"
        >
          <div 
            className="article-content"
            dangerouslySetInnerHTML={{ 
              __html: article?.content || 'Content not available' 
            }}
          />
        </motion.article>

        {/* Article Footer */}
        <motion.footer
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 pt-8 border-t border-white/10"
        >
          <div className="glass-card rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">
              Понравилась статья?
            </h3>
            <p className="text-muted-foreground mb-6">
              Запишитесь на пробный урок и начните изучать программирование уже сегодня!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold border-0">
                <Link href="/quiz">
                  Подобрать курс
                </Link>
              </Button>
              <Button asChild size="lg" className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold border-0">
                <Link href="/courses">
                  Все курсы
                </Link>
              </Button>
            </div>
          </div>
        </motion.footer>
      </div>
    </div>
  )
}
