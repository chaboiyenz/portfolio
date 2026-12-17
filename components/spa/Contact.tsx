import { ArrowUpRight } from '@/components/ui/icons'
import ContactForm from '@/components/contact/ContactForm'
import { contactLinks } from '@/data/contact'
import { SITE_NAME, contactPage, spa } from '@/data/site'

export default function Contact() {
  const year = new Date().getFullYear()
  const social = contactLinks.filter((l) => l.external)
  const phone = contactLinks.find((l) => l.label === 'Phone')

  return (
    <section id="contact" className="contact-section section-container" aria-labelledby="contact-title">
      <h3 id="contact-title">{spa.contact.title}</h3>
      <div className="contact-flex">
        <div className="contact-box">
          <h4>{contactPage.formTitle}</h4>
          <p>{contactPage.formIntro}</p>
          <ContactForm />
        </div>
        <div className="contact-box">
          {phone && (
            <>
              <h4>{phone.label}</h4>
              <p>
                <a href={phone.href}>{phone.value}</a>
              </p>
            </>
          )}
          <h4>Location</h4>
          <p>{spa.contact.location}</p>
        </div>
        <div className="contact-box">
          <h4>Social</h4>
          {social.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="contact-social">
              {l.label} <ArrowUpRight className="size-4" />
            </a>
          ))}
        </div>
        <div className="contact-box">
          <h2>
            {spa.contact.credit} <br />
            <span>{SITE_NAME}</span>
          </h2>
          <h5>© {year}</h5>
        </div>
      </div>
    </section>
  )
}
