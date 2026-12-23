import ContactLinks from './ContactLinks'

function Contact() {
  return (
    <section id="contact" className="portfolio-section section-columns" aria-labelledby="contact-title">
      <h2 id="contact-title">Contact</h2>
      <div>
        <p className="eyebrow text-primary">Available for opportunities</p>
        <ContactLinks />
      </div>
    </section>
  )
}

export default Contact
