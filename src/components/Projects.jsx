import { github, raceRoomDownloads } from '@/content/profile'

const projects = [
  {
    id: 'raceroom',
    name: 'Race Room',
    label: `Android app · ${raceRoomDownloads} downloads`,
    description: 'I built and published a Flutter app for following Formula 1 weekends. Fans can check session times, compare standings and look up results from past seasons.',
    stack: 'Flutter · Dart · GetX · Python · FastAPI · FastF1',
    links: [
      ['Google Play', 'https://play.google.com/store/apps/details?id=com.adp.raceRoom'],
      ['Telemetry API', `${github}/f1-race-room-backend`],
      ['FIA Docs API', `${github}/fia-doc-api`],
    ],
    details: [
      ['Telemetry reports', 'I built a FastAPI service that uses FastF1 to generate PDF reports for one driver or compare two drivers. It caches the PDFs so repeated requests can reuse the same report.'],
      ['Race documents', 'A separate Flask API extracts classifications, technical documents and stewards’ decisions from the FIA portal. It returns structured data that clients can filter by season and event.'],
    ],
  },
  {
    id: 'swiftf1telemetry',
    name: 'SwiftF1Telemetry',
    label: 'Swift package · Open source',
    description: 'I wrote a native Swift library that processes Formula 1 telemetry on the device. It turns timing archives into chart data for comparing two drivers over a lap.',
    stack: 'Swift · Swift Concurrency · Data Processing · Disk Caching',
    links: [
      ['GitHub', `${github}/SwiftF1Telemetry`],
      ['Swift Package Index', 'https://swiftpackageindex.com/Al3x18/SwiftF1Telemetry'],
    ],
    details: [
      ['From archive to lap', 'The async API resolves an event and session, finds a driver’s fastest lap and extracts telemetry into typed Swift models. A disk cache reduces repeat downloads.'],
      ['Comparing drivers', 'The library aligns two laps by distance and calculates the time gap along the track. A SwiftUI app can plot the resulting series directly.'],
    ],
  },
]

const otherProjects = [
  ['W-Quake', 'Earthquake maps with INGV and USGS data', 'flutter_w-quake'],
  ['The Match', 'Football results and standings for five European leagues', 'the-match-public'],
  ['Reports App', 'Photo reports and admin tools with Flutter and Firebase', 'reports'],
  ['CodeBreaker', 'A colour guessing game built with SwiftUI', 'CodeBreaker'],
  ['H-News', 'A SwiftUI Hacker News reader with async networking', 'H-News'],
]

function Projects() {
  return (
    <section id="projects" className="portfolio-section" aria-labelledby="projects-title">
      <h2 id="projects-title">Selected projects</h2>
      <div className="mt-7 grid gap-8 md:grid-cols-2 md:items-start md:gap-10">
        {projects.map((project) => (
          <article key={project.id} id={project.id} className="scroll-mt-24 border-t border-black pt-5">
            <p className="eyebrow text-primary">{project.label}</p>
            <h3 className="mt-3 font-serif text-3xl tracking-tight lg:text-4xl">{project.name}</h3>
            <p className="mt-3 text-pretty leading-relaxed">{project.description}</p>
            <p className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">{project.stack}</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3">
              {project.links.map(([label, url]) => <a className="text-link" key={url} href={url}>{label}</a>)}
            </div>
            <details className="mt-5 border-t border-black/25">
              <summary className="py-3" aria-label={`${project.name} technical details`}>Technical details</summary>
              {project.details.map(([title, copy]) => (
                <div key={title} className="mb-3 text-sm leading-relaxed">
                  <h4 className="font-bold">{title}</h4>
                  <p>{copy}</p>
                </div>
              ))}
            </details>
          </article>
        ))}
      </div>
      <details className="mt-6 border-y border-black">
        <summary className="py-5">More projects ({otherProjects.length})</summary>
        {otherProjects.map(([name, description, repo]) => (
          <a key={repo} href={`${github}/${repo}`} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-t border-black/20 py-4 hover:text-primary sm:grid-cols-[10rem_1fr_auto]">
            <span className="font-serif text-xl">{name}</span>
            <span className="text-sm max-sm:row-start-2">{description}</span>
            <span aria-hidden="true" className="text-xl max-sm:row-span-2">↗</span>
          </a>
        ))}
      </details>
    </section>
  )
}

export default Projects
