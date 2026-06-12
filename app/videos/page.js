import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import VideosHero from '@/components/sections/VideosHero'
import VideoGallery from '@/components/sections/VideoGallery'
import FloatButtons from '@/components/ui/FloatButtons'
import ScrollProgress from '@/components/ui/ScrollProgress'

export const metadata = {
  title: 'Workshop Videos | TRY-C',
  description: 'Watch TRY-C workshop recordings from colleges across Uttarakhand.',
}

export default function VideosPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <VideosHero />
        <VideoGallery />
      </main>
      <Footer />
      <FloatButtons />
    </>
  )
}
