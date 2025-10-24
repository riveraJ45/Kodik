
import { notFound } from 'next/navigation'
import MegaMenu from '@/components/mega-menu'
import Footer from '@/components/footer'
import BlogArticle from '@/components/blog-article'
import { getBlogArticleBySlug } from '@/lib/blog-data'

export const dynamic = "force-static"

export async function generateStaticParams() {
  return [
    { slug: 'why-kids-should-learn-programming' },
    { slug: 'first-programming-language-for-kids' },
    { slug: 'scratch-vs-python-beginners' },
    { slug: 'game-development-best-way-learn-programming' },
    { slug: 'it-career-guide-teenagers' }
  ]
}

interface BlogPageProps {
  params: {
    slug: string
  }
}

export default function BlogPage({ params }: BlogPageProps) {
  const article = getBlogArticleBySlug(params?.slug || '')
  
  if (!article) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <MegaMenu />
      <BlogArticle article={article} />
      <Footer />
    </main>
  )
}
