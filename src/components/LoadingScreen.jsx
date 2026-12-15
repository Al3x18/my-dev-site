import { useEffect, useState } from 'react'

const tasks = [
  'Loading universe...',
  'Booting up creativity...',
  'Teaching AI to be humble...',
  'Downloading more RAM...',
  'Convincing bugs to become features...',
  'Almost there, promise!',
]

function LoadingScreen({ children }) {
  const [step, setStep] = useState(0)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (finished) return

    const finish = () => setFinished(true)
    const skipWithKey = (event) => {
      // Avoid scrolling the newly mounted portfolio with the same keystroke.
      if ([' ', 'PageUp', 'PageDown', 'Home', 'End', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
        event.preventDefault()
      }
      finish()
    }
    const timers = tasks.map((_, index) =>
      setTimeout(() => setStep(index + 1), 300 + index * 500)
    )
    timers.push(setTimeout(finish, 300 + tasks.length * 500 + 400))
    window.addEventListener('keydown', skipWithKey)
    window.addEventListener('click', finish)

    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener('keydown', skipWithKey)
      window.removeEventListener('click', finish)
    }
  }, [finished])

  if (finished) return children

  const progress = Math.round(step / tasks.length * 100)
  const currentTask = tasks[step - 1]
  return (
    <div className="fixed inset-0 grid place-items-center bg-background px-6">
      <div className="w-full max-w-md border-y border-black py-8 text-center">
        <div className="mx-auto mb-5 h-16 w-16 p-2">
          <img src="/a-dev-no-background.png" alt="" className="h-full w-full object-contain" />
        </div>
        <h1 className="text-2xl font-semibold">Alex De Pasquale</h1>
        <p className="mt-1 text-sm text-muted-foreground">Full-Stack & Mobile Developer</p>

        <div className="mt-6 space-y-2">
          <div className="h-px overflow-hidden bg-secondary">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{currentTask}</span>
            <span>{progress}%</span>
          </div>
        </div>

        <p className="mt-5 text-xs text-muted-foreground">Press any key or click to skip</p>
      </div>
    </div>
  )
}

export default LoadingScreen
