import './globals.css'
import { Toaster } from 'react-hot-toast'

export const metadata = {
  title: 'TRY-C | AI Trainer · Full Stack Developer · Project Mentor',
  description: 'TRY-C — hands-on AI & full-stack workshops, freelance web development, and student mentorship.',
  keywords: ['AI trainer','workshop','full stack','machine learning','TRY-C','freelance'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        {children}
        <Toaster position="top-right" toastOptions={{
          style: { background: 'var(--bg-white)', color: 'var(--text-primary)', border: '1px solid var(--border)', borderRadius: '10px', fontSize: '14px' },
        }} />
      </body>
    </html>
  )
}
