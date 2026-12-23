import { Button } from '@/components/ui/button'
import { email, github, linkedIn } from '@/content/profile'

function ContactLinks() {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
      <a href={`mailto:${email}`}><Button asChild>Email me</Button></a>
      <a className="text-link" href={github}>GitHub</a>
      <a className="text-link" href={linkedIn}>LinkedIn</a>
    </div>
  )
}

export default ContactLinks
