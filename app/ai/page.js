/**
 * AI SERVICES PAGE — /ai
 * Sections: AI Integration → AI Advertisements → Enquiry Form
 */
import Navbar         from '@/components/Navbar'
import Footer         from '@/components/Footer'
import AIProducts     from '@/components/sections/AIProducts'
import AIAds          from '@/components/sections/AIAds'
import EnquiryForm    from '@/components/sections/EnquiryForm'
import FloatButtons   from '@/components/ui/FloatButtons'
import ScrollProgress from '@/components/ui/ScrollProgress'

export const metadata = {
  title: 'AI Services | TRY-C',
  description: 'AI integration for your existing app or website, plus advertisement slots reaching 1,200+ monthly visitors.',
}

export default function AIPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="pt-16">
        <AIProducts />
        <AIAds />
        <EnquiryForm
          title="Interested in AI Services?"
          subtitle="Tell me about your app or advertisement requirement — I'll reply within a few hours."
        />
      </main>
      <Footer />
      <FloatButtons />
    </>
  )
}
