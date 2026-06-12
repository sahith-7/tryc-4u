/**
 * WORKSHOPS PAGE — /workshops
 * Sections: Skills → Workshop History → Pricing → Booking → Payment → Enquiry
 */
import Navbar         from '@/components/Navbar'
import Footer         from '@/components/Footer'
import Skills         from '@/components/sections/Skills'
import Workshops      from '@/components/sections/Workshops'
import Pricing        from '@/components/sections/Pricing'
import Booking        from '@/components/sections/Booking'
import Payment        from '@/components/sections/Payment'
import EnquiryForm    from '@/components/sections/EnquiryForm'
import FloatButtons   from '@/components/ui/FloatButtons'
import ScrollProgress from '@/components/ui/ScrollProgress'

export const metadata = {
  title: 'Workshops | TRY-C',
  description: 'Book AI, ML and Full Stack workshops for your college. 1,200+ students trained.',
}

export default function WorkshopsPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="pt-16">
        <Skills />
        <Workshops />
        <Pricing />
        <Booking />
        <Payment />
        <EnquiryForm
          title="Book a Workshop"
          subtitle="Fill your college details and I'll confirm the slot within a few hours."
        />
      </main>
      <Footer />
      <FloatButtons />
    </>
  )
}
