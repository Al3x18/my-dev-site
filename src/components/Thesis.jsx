import { github } from '@/content/profile'

function Thesis() {
  return (
    <article id="thesis" aria-labelledby="thesis-title" className="scroll-mt-24 bg-primary px-6 py-7 text-white sm:p-9 xl:p-11">
      <p className="eyebrow flex items-center gap-3">
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none">
          <path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6q6 5 12 0v-6m4-2v8" />
        </svg>
        Computer science thesis
      </p>
      <h2 id="thesis-title" className="mt-4 text-balance text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">AI Harness Bank Chat</h2>
      <div className="mt-5 grid items-center gap-6 lg:grid-cols-[1fr_auto] lg:gap-12">
        <div>
          <p className="max-w-3xl text-pretty leading-relaxed md:text-lg">
            I built a Python harness that connects a local language model to banking tools.
            It checks each request and asks for approval before changing any account data.
            The prototype uses synthetic data.
          </p>
          <p className="mt-4 font-mono text-xs leading-loose sm:text-sm">Python · Ollama · MCP · FastAPI · React · SQLite</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:flex-col lg:gap-4">
          <a
            className="eyebrow inline-flex h-10 items-center gap-2 bg-background px-4 text-foreground hover:bg-foreground hover:text-background"
            href={`${github}/AI_Harness_Bank_Chat/`}
          >
            View on GitHub <span aria-hidden="true" className="text-lg">↗</span>
          </a>
          <a className="text-sm font-medium underline underline-offset-4" href={`${github}/AI_Harness_Bank_Chat/#avvio-rapido-con-fire-up`}>
            Setup guide
          </a>
        </div>
      </div>
      <details className="mt-6 border-t border-white/50">
        <summary className="pt-4">How it works</summary>
        <div className="mt-4 grid gap-5 text-sm leading-relaxed md:grid-cols-3 md:gap-8">
          <div>
            <h3 className="mb-1 font-bold">One harness, two interfaces</h3>
            The terminal and the React chat share the same Python logic. FastAPI serves the web interface.
          </div>
          <div>
            <h3 className="mb-1 font-bold">Local inference</h3>
            Ollama runs the model locally. The harness validates the proposed tool and arguments before calling a FastMCP service via the Model Context Protocol.
          </div>
          <div>
            <h3 className="mb-1 font-bold">User control</h3>
            Checking a balance or converting currency is read-only. The backend records a simulated transfer or trade in SQLite only after explicit approval.
          </div>
        </div>
      </details>
    </article>
  )
}

export default Thesis
