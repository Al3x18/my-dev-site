import knowledgeData from '@/content/knowledgeData'

function Education() {
  return (
    <section id="education" className="portfolio-section section-columns" aria-labelledby="education-title">
      <h2 id="education-title">Education</h2>
      <div>
        <p className="eyebrow text-primary">Bachelor’s degree · In progress</p>
        <h3 className="mt-2 font-serif text-3xl tracking-tight">Computer Science (L-31)</h3>
        <p className="mt-3">Thesis project · <a className="text-link" href="#thesis">AI Harness Bank Chat</a></p>
        <details className="mt-6 border-y border-black">
          <summary className="py-4">Coursework</summary>
          {knowledgeData.map(({ id, name, topics }) => (
            <details key={id} name="coursework" className="border-t border-black/20">
              <summary className="py-3">{name}</summary>
              <ul className="mb-5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-primary">
                {topics.map((topic) => <li key={topic}>{topic}</li>)}
              </ul>
            </details>
          ))}
        </details>
      </div>
    </section>
  )
}

export default Education
