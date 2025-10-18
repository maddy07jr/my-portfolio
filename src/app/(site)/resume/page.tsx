import type { Metadata } from 'next'
import { resume } from '@/content/resume'
import ResumeClient from '@/components/resume-client'

export const metadata: Metadata = {
  title: `Résumé | ${resume.name}`,
  description: `${resume.name} — ${resume.title}`,
}

export default function ResumePage() {
  // Server Component: keeps metadata working; UI is in the client component.
  return <ResumeClient resume={resume} />
}
