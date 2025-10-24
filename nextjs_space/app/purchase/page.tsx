
import MegaMenu from '@/components/mega-menu'
import Footer from '@/components/footer'
import PurchaseClient from '@/components/purchase-client'

export const metadata = {
  title: 'Купить курс - Кодик',
  description: 'Выберите количество уроков и получите скидку. Чем больше уроков, тем больше скидка!'
}

export default function PurchasePage() {
  return (
    <main className="min-h-screen">
      <MegaMenu />
      <PurchaseClient />
      <Footer />
    </main>
  )
}
