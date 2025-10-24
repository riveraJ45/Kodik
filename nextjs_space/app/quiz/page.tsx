
import MegaMenu from '@/components/mega-menu'
import Footer from '@/components/footer'
import QuizClient from '@/components/quiz-client'

export default function QuizPage() {
  return (
    <main className="min-h-screen">
      <MegaMenu />
      <QuizClient />
      <Footer />
    </main>
  )
}
