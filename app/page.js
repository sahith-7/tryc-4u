/**
 * HOME PAGE — /
 * Clean and focused: Hero → About → All Services → Testimonials → Enquiry → Contact
 */
import Navbar          from '@/components/Navbar'
import Footer          from '@/components/Footer'
import Hero            from '@/components/sections/Hero'
import About           from '@/components/sections/About'
import ServicesPreview from '@/components/sections/ServicesPreview'
import Testimonials    from '@/components/sections/Testimonials'
import EnquiryForm     from '@/components/sections/EnquiryForm'
import Contact         from '@/components/sections/Contact'
import FloatButtons    from '@/components/ui/FloatButtons'
import ScrollProgress  from '@/components/ui/ScrollProgress'

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <About />
        <ServicesPreview />
        <Testimonials />
        <EnquiryForm />
        <Contact />
      </main>
      <Footer />
      <FloatButtons />
    </>
  )
}
