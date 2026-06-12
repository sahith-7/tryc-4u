import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FreelanceHero from '@/components/sections/FreelanceHero'
import FreelanceServices from '@/components/sections/FreelanceServices'
import FreelancePricing from '@/components/sections/FreelancePricing'
import FreelanceProcess from '@/components/sections/FreelanceProcess'
import EnquiryForm    from '@/components/sections/EnquiryForm'
import FloatButtons from '@/components/ui/FloatButtons'
import ScrollProgress from '@/components/ui/ScrollProgress'

export const metadata = {
  title: 'Freelance Web Development | TRY-C',
  description: 'Professional websites for gyms, restaurants, coaching centres, consultancies and more.',
}

export default function FreelancePage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <FreelanceHero />
        <FreelanceServices />
        <FreelancePricing />
        <FreelanceProcess />
        <EnquiryForm title="Get a Free Quote" subtitle="Tell me about your business — I'll send a detailed quote within 24 hours." />
      </main>
      <Footer />
      <FloatButtons />
    </>
  )
}
