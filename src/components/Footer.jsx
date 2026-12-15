function Footer() {
  return (
    <footer className="flex flex-col justify-between gap-2 border-t border-black py-6 font-mono text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground sm:flex-row">
      <p>© {new Date().getFullYear()} Alex De Pasquale</p>
      <a href="#home" className="hover:text-primary">Back to top ↑</a>
    </footer>
  )
}

export default Footer
