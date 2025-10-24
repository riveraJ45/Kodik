
import { notFound } from 'next/navigation'
import MegaMenu from '@/components/mega-menu'
import Footer from '@/components/footer'
import CourseDetailClient from '@/components/course-detail-client'
import { getCourseById } from '@/lib/courses-data'

export const dynamic = "force-static"

export async function generateStaticParams() {
  return [
    { id: 'scratch' },
    { id: 'python-beginners' },
    { id: 'roblox' },
    { id: 'minecraft' },
    { id: 'web-development' },
    { id: 'javascript' },
    { id: 'mobile-apps' },
    { id: 'blender-3d' },
    { id: 'game-design' },
    { id: 'ai-for-kids' },
    { id: 'telegram-bots' },
    { id: 'animation-motion' },
    { id: 'unity-game-dev' },
    { id: 'cybersecurity' },
    { id: 'figma-design' },
    { id: 'youtube-blogging' },
    { id: 'arduino-robotics' },
    { id: 'website-builders' },
    { id: 'python-advanced' }
  ]
}

interface CoursePageProps {
  params: {
    id: string
  }
}

export default function CoursePage({ params }: CoursePageProps) {
  const course = getCourseById(params?.id || '')
  
  if (!course) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <MegaMenu />
      <CourseDetailClient course={course} />
      <Footer />
    </main>
  )
}
