
import MegaMenu from '@/components/mega-menu'
import Footer from '@/components/footer'
import BlogGrid from '@/components/blog-grid'

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <MegaMenu />
      <div className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">Блог</span> о программировании
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Полезные статьи о программировании для детей, советы родителям и новости мира IT
            </p>
          </div>
          <BlogGrid />
        </div>
      </div>
      <Footer />
    </main>
  )
}
