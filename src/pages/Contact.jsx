import { useState } from 'react'
import { CalendarDays, Mail, MapPin, Phone } from 'lucide-react'
import PageHead from '../components/PageHead.jsx'
import Faq from '../components/Faq.jsx'
import ArrowLink from '../components/ArrowLink.jsx'
import { BrandIcon } from '../components/Icons.jsx'
import { site } from '../content/site.js'
import { services } from '../content/services.js'
import { faqGroups } from '../content/faqs.js'
import { validateEnquiry, sendEnquiry, whatsappUrl, mailtoUrl } from '../lib/enquiry.js'
import { useTitle } from '../lib/motion.js'

// When this key is set (in the hosting settings), "Send enquiry" delivers by email.
// Without it the form hands the message to WhatsApp or the visitor's email app instead.
const FORM_KEY = import.meta.env.VITE_WEB3FORMS_KEY || ''

const blank = { name: '', business: '', contact: '', service: '', budget: '', deadline: '', message: '' }

const notices = {
  sent: 'Enquiry sent. We typically reply within 24 hours.',
  failed: 'Your enquiry did not send. Your message is still here. Send it on WhatsApp or by email instead.',
  whatsapp: 'WhatsApp has opened with your message filled in. Press send there to reach us.',
  email: 'Your email app has opened with your message filled in. Press send there to reach us.',
}

function Field({ id, label, hint, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label} {hint && <span className="hint">{hint}</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  useTitle('Contact | Craféx Creative')
  const [form, setForm] = useState(blank)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const change = (key) => (event) => {
    const { value } = event.target
    setForm((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors(({ [key]: _removed, ...others }) => others)
  }

  const check = () => {
    const result = validateEnquiry(form)
    setErrors(result.errors)
    if (!result.ok) {
      setStatus('idle')
      document.getElementById(`f-${Object.keys(result.errors)[0]}`)?.focus()
    }
    return result.ok
  }

  const viaWhatsApp = () => {
    if (!check()) return
    window.open(whatsappUrl(form), '_blank', 'noopener')
    setStatus('whatsapp')
  }

  const viaEmail = () => {
    if (!check()) return
    window.location.href = mailtoUrl(form)
    setStatus('email')
  }

  const submit = async (event) => {
    event.preventDefault()
    if (!FORM_KEY) {
      viaWhatsApp()
      return
    }
    if (!check()) return
    setStatus('sending')
    const result = await sendEnquiry(form, { key: FORM_KEY })
    if (result.ok) {
      setForm(blank)
      setStatus('sent')
    } else {
      setStatus('failed')
    }
  }

  const sending = status === 'sending'
  const props = (key) => ({
    id: `f-${key}`,
    name: key,
    value: form[key],
    onChange: change(key),
    className: 'input',
    'aria-invalid': errors[key] ? 'true' : undefined,
    'aria-describedby': errors[key] ? `f-${key}-error` : undefined,
  })

  return (
    <>
      <PageHead
        title={['Tell us about', 'your brand.']}
        size="t-xl"
        lead="The first chat is free. We typically reply within 24 hours."
        tone="purple"
      />

      <section id="enquiry" className="pb-[clamp(4.5rem,10vw,9rem)]" aria-label="Enquiry form and contact details">
        <div className="wrap grid gap-x-8 gap-y-16 md:grid-cols-12">
          <form className="md:col-span-7" onSubmit={submit} noValidate>
            <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
              <Field id="f-name" label="Your name" error={errors.name}>
                <input type="text" autoComplete="name" required {...props('name')} />
              </Field>
              <Field id="f-business" label="Business or brand" hint="(optional)">
                <input type="text" autoComplete="organization" {...props('business')} />
              </Field>
              <div className="sm:col-span-2">
                <Field id="f-contact" label="Email or phone number" error={errors.contact}>
                  <input type="text" autoComplete="email" required {...props('contact')} />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field id="f-service" label="What do you need?" hint="(optional)">
                  <select {...props('service')}>
                    <option value="">Not sure yet</option>
                    {services.map((service) => (
                      <option key={service.slug} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                </Field>
              </div>
              <Field id="f-budget" label="Budget" hint="(optional, a rough figure helps)">
                <input type="text" {...props('budget')} />
              </Field>
              <Field id="f-deadline" label="Deadline" hint="(optional)">
                <input type="text" {...props('deadline')} />
              </Field>
              <div className="sm:col-span-2">
                <Field id="f-message" label="About your brand and what you want to achieve" error={errors.message}>
                  <textarea rows={6} required {...props('message')} />
                </Field>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              {FORM_KEY ? (
                <>
                  <button type="submit" className="btn btn-purple" disabled={sending}>
                    {sending ? 'Sending…' : 'Send enquiry'}
                  </button>
                  <ArrowLink onClick={viaWhatsApp} icon={<BrandIcon name="WhatsApp" />}>
                    Send on WhatsApp
                  </ArrowLink>
                </>
              ) : (
                <>
                  <button type="submit" className="btn btn-purple">
                    Send on WhatsApp
                  </button>
                  <ArrowLink onClick={viaEmail} icon={<Mail strokeWidth={1.8} />}>
                    Send by email
                  </ArrowLink>
                </>
              )}
            </div>

            <p
              role="status"
              aria-live="polite"
              className={`mt-6 max-w-[34rem] font-semibold ${status === 'failed' ? 'text-[#8f1b25]' : 'text-purple'}`}
            >
              {notices[status] || ''}
            </p>
            {status === 'failed' && (
              <p className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
                <ArrowLink onClick={viaWhatsApp} icon={<BrandIcon name="WhatsApp" />}>
                  Send on WhatsApp
                </ArrowLink>
                <ArrowLink onClick={viaEmail} icon={<Mail strokeWidth={1.8} />}>
                  Send by email
                </ArrowLink>
              </p>
            )}
          </form>

          <aside className="md:col-span-4 md:col-start-9" aria-label="Contact details">
            <h2 className="display t-md">Or reach us directly</h2>
            <ul className="mt-6 space-y-4">
              <li>
                <a className="route" href={whatsappUrl()} target="_blank" rel="noreferrer">
                  <span className="route-icon" aria-hidden="true">
                    <BrandIcon name="WhatsApp" />
                  </span>
                  <span>
                    <span className="t-small mute block">WhatsApp</span>
                    <span className="block font-semibold">Message us</span>
                  </span>
                </a>
              </li>
              <li>
                <a className="route" href={`tel:+${site.phoneE164}`}>
                  <span className="route-icon" aria-hidden="true">
                    <Phone strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className="t-small mute block">Call</span>
                    <span className="block font-semibold">{site.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a className="route" href={`mailto:${site.email}`}>
                  <span className="route-icon" aria-hidden="true">
                    <Mail strokeWidth={1.8} />
                  </span>
                  <span className="min-w-0">
                    <span className="t-small mute block">Email</span>
                    <span className="block break-words font-semibold">{site.email}</span>
                  </span>
                </a>
              </li>
              <li className="route">
                <span className="route-icon" aria-hidden="true">
                  <MapPin strokeWidth={1.8} />
                </span>
                <span>
                  <span className="t-small mute block">Office</span>
                  <span className="block font-semibold">{site.address}</span>
                </span>
              </li>
              {site.bookingUrl && (
                <li>
                  <a className="route" href={site.bookingUrl} target="_blank" rel="noreferrer">
                    <span className="route-icon" aria-hidden="true">
                      <CalendarDays strokeWidth={1.8} />
                    </span>
                    <span>
                      <span className="t-small mute block">Booking</span>
                      <span className="block font-semibold">Book a free first chat</span>
                    </span>
                  </a>
                </li>
              )}
            </ul>
            <ul className="mt-7 flex flex-wrap gap-3">
              {site.socials
                .filter((social) => social.url)
                .map((social) => (
                  <li key={social.label}>
                    <a
                      className="icon-btn"
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${social.label}, ${social.handle}`}
                    >
                      <BrandIcon name={social.label} />
                    </a>
                  </li>
                ))}
            </ul>

            <h2 className="display t-md mt-12">Good to know</h2>
            <dl className="mt-4 border-t border-ink/15">
              {site.terms.map((term) => (
                <div key={term.label} className="flex justify-between gap-6 border-b border-ink/15 py-3">
                  <dt className="mute">{term.label}</dt>
                  <dd className="text-right font-semibold">{term.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section className="on-deep band" aria-labelledby="questions">
        <div className="wrap">
          <h2 id="questions" className="display t-xl mb-[clamp(2rem,5vw,4rem)]">
            Questions people ask us
          </h2>
          <Faq groups={faqGroups} />
        </div>
      </section>

      <section className="on-sun band" aria-labelledby="still">
        <div className="wrap grid items-end gap-8 md:grid-cols-12">
          <h2 id="still" className="display t-xl md:col-span-7">
            Still have questions?
          </h2>
          <div className="md:col-span-5">
            <p className="t-lead">
              Let’s talk about your brand, your goals, and how Craféx can help you bring your ideas to life.
            </p>
            <p className="mt-6">
              <ArrowLink href={whatsappUrl()} target="_blank" rel="noreferrer" icon={<BrandIcon name="WhatsApp" />}>
                Message us on WhatsApp
              </ArrowLink>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
