import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/home/HeroSection'
import MomenteSection from '@/components/home/MomenteSection'
import WieEsFunktioniertSection from '@/components/home/WieEsFunktioniertSection'
import EventsSection from '@/components/home/EventsSection'
import ReviewsSection from '@/components/home/ReviewsSection'
import WarumSection from '@/components/home/WarumSection'
import HostCTASection from '@/components/home/HostCTASection'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MomenteSection />
        <WieEsFunktioniertSection />
        <EventsSection />
        <ReviewsSection />
        <WarumSection />
        <HostCTASection />
      </main>
      <Footer />
    </>
  )
}
