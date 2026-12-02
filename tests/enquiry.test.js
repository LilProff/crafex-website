import { describe, it, expect, vi } from 'vitest'
import {
  validateEnquiry,
  buildEnquiryText,
  whatsappUrl,
  mailtoUrl,
  sendEnquiry,
} from '../src/lib/enquiry.js'

const good = {
  name: 'Ada Obi',
  business: 'Obi & Sons #1',
  contact: 'ada@example.com',
  service: 'Social Media Management',
  budget: '',
  deadline: 'End of March',
  message: 'We sell shoes & bags.\nNeed help with Instagram 🙂 #growth',
}

describe('validateEnquiry', () => {
  it('asks for name, contact and message on an empty form', () => {
    const result = validateEnquiry({})
    expect(result.ok).toBe(false)
    expect(Object.keys(result.errors).sort()).toEqual(['contact', 'message', 'name'])
  })

  it('accepts an email or a phone number as contact', () => {
    expect(validateEnquiry(good).ok).toBe(true)
    expect(validateEnquiry({ ...good, contact: '0903 852 0854' }).ok).toBe(true)
    expect(validateEnquiry({ ...good, contact: '+234 903 852 0854' }).ok).toBe(true)
  })

  it('rejects a contact that is neither', () => {
    const result = validateEnquiry({ ...good, contact: 'call me' })
    expect(result.ok).toBe(false)
    expect(result.errors.contact).toBeTruthy()
  })

  it('treats spaces-only fields as empty', () => {
    expect(validateEnquiry({ ...good, name: '   ' }).errors.name).toBeTruthy()
  })
})

describe('buildEnquiryText', () => {
  it('labels filled fields and skips empty ones', () => {
    const text = buildEnquiryText(good)
    expect(text).toContain('Name: Ada Obi')
    expect(text).toContain('Business: Obi & Sons #1')
    expect(text).toContain('Deadline: End of March')
    expect(text).not.toContain('Budget:')
    expect(text).toContain('Need help with Instagram 🙂 #growth')
  })
})

describe('links', () => {
  it('WhatsApp link goes to the Craféx number and keeps every character', () => {
    const url = whatsappUrl(good)
    expect(url.startsWith('https://wa.me/2349038520854?text=')).toBe(true)
    const text = decodeURIComponent(url.split('?text=')[1])
    expect(text).toBe(buildEnquiryText(good))
    expect(url.split('?text=')[1]).not.toMatch(/[&#\n ]/)
  })

  it('email link goes to the Craféx inbox and keeps every character', () => {
    const url = mailtoUrl(good)
    expect(url.startsWith('mailto:crafexcreative@gmail.com?subject=')).toBe(true)
    const body = decodeURIComponent(url.split('&body=')[1])
    expect(body).toBe(buildEnquiryText(good))
  })

  it('WhatsApp link with no form is a plain greeting', () => {
    const text = decodeURIComponent(whatsappUrl().split('?text=')[1])
    expect(text).toMatch(/Craféx/)
  })
})

describe('sendEnquiry', () => {
  it('does not call the service when no key is set', async () => {
    const fetchImpl = vi.fn()
    expect(await sendEnquiry(good, { key: '', fetchImpl })).toEqual({ ok: false, reason: 'no-key' })
    expect(fetchImpl).not.toHaveBeenCalled()
  })

  it('reports failure when the network fails', async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new Error('offline'))
    expect(await sendEnquiry(good, { key: 'k', fetchImpl })).toEqual({ ok: false, reason: 'failed' })
  })

  it('reports failure when the service says no', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: false }) })
    expect(await sendEnquiry(good, { key: 'k', fetchImpl })).toEqual({ ok: false, reason: 'failed' })
  })

  it('reports failure on an unreadable reply', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: false, json: async () => { throw new Error('bad') } })
    expect(await sendEnquiry(good, { key: 'k', fetchImpl })).toEqual({ ok: false, reason: 'failed' })
  })

  it('reports success only when the service confirms', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) })
    expect(await sendEnquiry(good, { key: 'k', fetchImpl })).toEqual({ ok: true })
    const [url, init] = fetchImpl.mock.calls[0]
    expect(url).toBe('https://api.web3forms.com/submit')
    const sent = JSON.parse(init.body)
    expect(sent.access_key).toBe('k')
    expect(sent.email).toBe('ada@example.com')
    expect(sent.message).toContain('We sell shoes & bags.')
  })
})
