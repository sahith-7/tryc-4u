import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import GuidanceHero from '@/components/sections/GuidanceHero'
import GuidanceServices from '@/components/sections/GuidanceServices'
import GuidancePricing from '@/components/sections/GuidancePricing'
import GuidanceFAQ from '@/components/sections/GuidanceFAQ'
import EnquiryForm    from '@/components/sections/EnquiryForm'
import FloatButtons from '@/components/ui/FloatButtons'
import ScrollProgress from '@/components/ui/ScrollProgress'

export const metadata = {
  title: 'Student Guidance | TRY-C',
  description: 'Hackathon guidance, resume building, AI mentorship and personal career coaching for students.',
}

export default function GuidancePage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <GuidanceHero />
        <GuidanceServices />
        <GuidancePricing />
        <GuidanceFAQ />
        <EnquiryForm title="Book a Guidance Session" subtitle="Tell me what you need help with — I'll suggest the right session for you." />
      </main>
      <Footer />
      <FloatButtons />
    </>
  )
}
