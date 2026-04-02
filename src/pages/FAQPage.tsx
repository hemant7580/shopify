const faq = [
  {
    q: 'Do you ship internationally?',
    a: 'Yes. Duties may apply depending on your country—we recommend checking local thresholds before ordering.',
  },
  {
    q: 'How do I choose a size?',
    a: 'Each product page includes fabric notes and relative fit guidance. Email care with your measurements for a second opinion.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'Our checkout simulation accepts major cards. In production we’d connect Shopify Payments or Stripe.',
  },
  {
    q: 'Can I edit my order after checkout?',
    a: 'Contact us within one hour of placing the order—we’ll try to intercept before dispatch.',
  },
]

export function FAQPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <h1 className="font-heading text-4xl text-secondary">FAQ</h1>
      <dl className="mt-10 space-y-8">
        {faq.map((item) => (
          <div key={item.q}>
            <dt className="font-medium text-secondary">{item.q}</dt>
            <dd className="mt-2 text-sm text-secondary-muted">{item.a}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
