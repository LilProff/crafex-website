import Accent from './Accent.jsx'

// Questions and answers, grouped. Uses the browser's own open-and-close control.
export default function Faq({ groups }) {
  return (
    <div>
      {groups.map((group) => (
        <section key={group.title} className="grid gap-x-8 gap-y-4 py-8 first:pt-0 last:pb-0 md:grid-cols-12">
          <h3 className="display t-md md:col-span-4">{group.title}</h3>
          <div className="border-t border-ink/15 md:col-span-8">
            {group.items.map((item) => (
              <details key={item.q} className="faq">
                <summary>
                  <span>{item.q}</span>
                  <Accent className="faq-mark" />
                </summary>
                <p className="faq-body">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
