const skills = [
  ['Mobile', 'Flutter, Dart, Bloc, Riverpod, Swift, SwiftUI'],
  ['Backend & AI', 'Python, FastAPI, Flask, Ollama, MCP, REST APIs'],
  ['Web', 'React, JavaScript, TypeScript, Vite'],
  ['Data & tooling', 'SQLite, PostgreSQL, Firebase, Docker, Git, Playwright'],
  ['Languages', 'Java, C, C++, SQL'],
]

function Skills() {
  return (
    <section id="skills" className="portfolio-section section-columns" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills</h2>
      <dl className="divide-y divide-black/20 border-y border-black">
        {skills.map(([name, tools]) => (
          <div key={name} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
            <dt className="font-medium">{name}</dt>
            <dd className="text-muted-foreground">{tools}</dd>
          </div>
        ))}
        <div id="working-on" className="grid scroll-mt-24 gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
          <dt className="font-medium text-primary">Learning now</dt>
          <dd>SwiftUI and Salesforce development with Apex and Lightning Web Components.</dd>
        </div>
      </dl>
    </section>
  )
}

export default Skills
