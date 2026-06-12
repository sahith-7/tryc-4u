/**
 * PROJECTS PAGE — /projects
 * Sections: Projects Showcase → Certificates
 */
import Navbar         from '@/components/Navbar'
import Footer         from '@/components/Footer'
import Projects       from '@/components/sections/Projects'
import Certificates   from '@/components/sections/Certificates'
import FloatButtons   from '@/components/ui/FloatButtons'
import ScrollProgress from '@/components/ui/ScrollProgress'

export const metadata = {
  title: 'Projects | TRY-C',
  description: 'Full-stack and AI projects built and deployed by Sahith Kali.',
}

export default function ProjectsPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="pt-16">
        <Projects />
        <Certificates />
      </main>
      <Footer />
      <FloatButtons />
    </>
  )
}
