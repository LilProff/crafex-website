import Button from './Button.jsx'
import ArrowLink from './ArrowLink.jsx'
import { BrandIcon } from './Icons.jsx'
import { whatsappUrl } from '../lib/enquiry.js'

// The invitation that closes every page.
export default function CtaBand({ title = 'Tell us about your brand.' }) {
  return (
    <section className="on-sun band" aria-labelledby="invitation">
      <div className="wrap grid items-end gap-10 md:grid-cols-12">
        <h2 id="invitation" className="display t-xl md:col-span-7">
          {title}
        </h2>
        <div className="md:col-span-5">
          <p className="t-lead">The first chat is free, and we typically reply within 24 hours.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button to="/contact#enquiry">Start an enquiry</Button>
            <ArrowLink href={whatsappUrl()} target="_blank" rel="noreferrer" icon={<BrandIcon name="WhatsApp" />}>
              Message us on WhatsApp
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  )
}
