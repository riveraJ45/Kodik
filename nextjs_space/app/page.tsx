
import MegaMenu from '@/components/mega-menu'
import Footer from '@/components/footer'
import HeroSection from '@/components/hero-section'
import FeaturesSection from '@/components/features-section'
import CoursesPreview from '@/components/courses-preview'
import ContactSection from '@/components/contact-section'
import FloatingCTA from '@/components/floating-cta'
import SuccessStories from '@/components/success-stories'
import StudentJourney from '@/components/student-journey'
import StudentProjects from '@/components/student-projects'

export default function Home() {
  return (
    <main className="min-h-screen relative bg-white">
      <MegaMenu />
      <HeroSection />
      <FeaturesSection />
      <CoursesPreview />
      <StudentJourney />
      <SuccessStories />
      <StudentProjects />
      <ContactSection />
      <Footer />
      
      {/* Floating elements */}
      <FloatingCTA />
    </main>
  )
}
