import { site } from '../content/site.js'

const FORM_ENDPOINT = 'https://api.web3forms.com/submit'
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const clean = (value) => (typeof value === 'string' ? value.trim() : '')
const isEmail = (value) => EMAIL.test(clean(value))
const isPhone = (value) => {
  const text = clean(value)
  return /^[+\d][\d\s().-]*$/.test(text) && text.replace(/\D/g, '').length >= 7
}

const FIELDS = [
  ['name', 'Name'],
  ['business', 'Business'],
  ['contact', 'Contact'],
  ['service', 'Service'],
  ['budget', 'Budget'],
  ['deadline', 'Deadline'],
]

export function validateEnquiry(form = {}) {
  const errors = {}
  if (!clean(form.name)) errors.name = 'Tell us your name.'
  if (!clean(form.contact)) {
    errors.contact = 'Add an email address or phone number so we can reply.'
  } else if (!isEmail(form.contact) && !isPhone(form.contact)) {
    errors.contact = 'That does not look like an email address or a phone number.'
  }
  if (!clean(form.message)) errors.message = 'Tell us a little about your brand and what you need.'
  return { ok: Object.keys(errors).length === 0, errors }
}

export function buildEnquiryText(form = {}) {
  const lines = FIELDS.filter(([key]) => clean(form[key])).map(([key, label]) => `${label}: ${clean(form[key])}`)
  const message = clean(form.message)
  return ['New enquiry from the Craféx website', '', ...lines, ...(message ? ['', message] : [])].join('\n')
}

export function whatsappUrl(form) {
  const text = form ? buildEnquiryText(form) : 'Hello Craféx, I would like to talk about my brand.'
  return `https://wa.me/${site.phoneE164}?text=${encodeURIComponent(text)}`
}

export function mailtoUrl(form) {
  const subject = form && clean(form.name) ? `Website enquiry from ${clean(form.name)}` : 'Website enquiry'
  const body = form ? buildEnquiryText(form) : ''
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

// Sends the enquiry by email through the form service.
// Resolves ok only when the service itself confirms delivery; never throws.
export async function sendEnquiry(form, { key, fetchImpl = globalThis.fetch } = {}) {
  if (!key) return { ok: false, reason: 'no-key' }
  const payload = {
    access_key: key,
    subject: `Website enquiry from ${clean(form.name)}`,
    from_name: 'Craféx website',
    name: clean(form.name),
    business: clean(form.business),
    contact: clean(form.contact),
    service: clean(form.service),
    budget: clean(form.budget),
    deadline: clean(form.deadline),
    message: clean(form.message),
  }
  if (isEmail(form.contact)) payload.email = clean(form.contact)
  try {
    const response = await fetchImpl(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
    const data = await response.json()
    return response.ok && data && data.success === true ? { ok: true } : { ok: false, reason: 'failed' }
  } catch {
    return { ok: false, reason: 'failed' }
  }
}
