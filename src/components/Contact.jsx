import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { email, github, linkedIn } from '@/content/profile'

function Contact() {
  const [message, setMessage] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage('Email copied')
    } catch {
      setMessage('Select the address above to copy it manually.')
    }
  }

  return (
    <section id="contact" className="portfolio-section section-columns" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2>
      <div>
        <p className="eyebrow text-primary">Available for opportunities</p>
        <a className="my-4 inline-block break-all font-serif text-[min(6.1vw,1.5rem)] tracking-tight hover:text-primary sm:text-3xl xl:text-4xl" href={`mailto:${email}`}>{email}</a>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Button size="sm" onClick={copyEmail}>Copy email</Button>
          <a className="text-link" href={github}>GitHub</a>
          <a className="text-link" href={linkedIn}>LinkedIn</a>
        </div>
        <p className="mt-2 min-h-5 text-sm text-muted-foreground" role="status">{message}</p>
      </div>
    </section>
  )
}

export default Contact
