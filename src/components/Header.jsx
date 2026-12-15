import { Button } from '@/components/ui/button'
import { email, github, linkedIn } from '@/content/profile'

function Header() {
  return (
    <header id="home" className="grid scroll-mt-24 gap-7 py-10 md:py-14 lg:grid-cols-[1fr_290px] lg:items-end lg:gap-10">
      <div className="[container-type:inline-size]">
        <h1 className="font-serif text-[min(20cqi,9.5rem)] leading-[0.82] tracking-[-0.075em]">
          Alex<br />De Pasquale
        </h1>
        <p className="mt-8 text-balance text-xl leading-snug md:text-3xl">
          Full-Stack Developer <span className="whitespace-nowrap font-serif italic">focused on</span> Flutter, Swift &amp; Python.
        </p>
      </div>

      <div className="border-t border-black pt-5 lg:border-l lg:border-t-0 lg:pb-1 lg:pl-6">
        <p className="eyebrow mb-3">Based in Italy</p>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
          I build mobile apps and the services behind them. My work ranges from Formula 1 telemetry in Swift to a local AI assistant for home banking.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
          <a href={`mailto:${email}`}><Button asChild size="sm">Email me</Button></a>
          <a className="text-link" href={github}>GitHub</a>
          <a className="text-link" href={linkedIn}>LinkedIn</a>
        </div>
      </div>
    </header>
  )
}

export default Header
