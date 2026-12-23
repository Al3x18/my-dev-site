import { raceRoomDownloads } from '@/content/profile'
import ContactLinks from './ContactLinks'

function Header() {
  return (
    <header id="home" className="grid scroll-mt-24 gap-7 py-10 md:grid-cols-[1fr_270px] md:items-end md:py-14 lg:grid-cols-[1fr_310px] lg:gap-10">
      <div className="[container-type:inline-size]">
        <h1 className="font-serif text-[min(19cqi,9.5rem)] leading-[0.9] tracking-[-0.055em]">
          Alex<br />De Pasquale
        </h1>
        <p className="mt-6 text-balance text-[clamp(1.25rem,4cqi,1.875rem)] leading-snug tracking-tight md:mt-8">
          Full-Stack Developer <span className="whitespace-nowrap font-serif italic">focused on</span> Flutter, Swift &amp; Python.
        </p>
      </div>

      <div className="border-t border-black/30 pt-6 md:border-l md:border-t-0 md:pb-1 md:pl-6 md:pt-0">
        <p className="eyebrow mb-3 flex items-center gap-2 text-primary">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none">
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Based in Italy
        </p>
        <p className="text-pretty text-[15px] leading-relaxed text-muted-foreground">
          I’m a computer science student and the developer behind{' '}
          <a className="text-link text-foreground" href="#raceroom">Race Room</a>,
          a Formula 1 app with {raceRoomDownloads} downloads on Google Play. For my thesis, I’m building
          an AI banking assistant that runs locally.
        </p>
        <ContactLinks />
      </div>
    </header>
  )
}

export default Header
