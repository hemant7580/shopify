export const policySlugs = ['shipping', 'returns', 'privacy', 'terms'] as const
export type PolicySlug = (typeof policySlugs)[number]

export const policyContent: Record<
  PolicySlug,
  { title: string; body: string[] }
> = {
  shipping: {
    title: 'Shipping Policy',
    body: [
      'VERDEN ships from our fulfillment partners in the EU and US. Most in-stock orders dispatch within 1–2 business days.',
      'Standard transit is typically 3–7 business days depending on destination. You will receive tracking via email as soon as your label generates.',
      'International orders may be subject to duties and taxes assessed by customs—these are the responsibility of the recipient.',
      'Complimentary standard shipping applies to orders over $150 after promotions, unless otherwise stated during checkout.',
      'Carbon offsets are purchased on outbound shipments through our logistics partners as part of our neutral-shipping commitment.',
    ],
  },
  returns: {
    title: 'Returns Policy',
    body: [
      'We accept returns of unworn, unwashed items with tags attached within 30 days of delivery.',
      'Initiate a return from your order confirmation email or by contacting care@verden.studio with your order number.',
      'Eligible US returns include a prepaid label where noted at checkout. International customers are responsible for return postage unless the item is defective.',
      'Refunds are issued to the original payment method after we receive and inspect the return—usually within 5 business days.',
      'Final sale items are marked at purchase and are not eligible for refund.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    body: [
      'VERDEN Studio respects your privacy. This policy describes how we collect and use personal information when you shop with us.',
      'We collect information you provide at checkout—name, email, shipping address, and payment details via our payments processor (we do not store full card numbers).',
      'We use cookies and similar technologies to remember cart contents, measure site performance, and—where you consent—personalize recommendations.',
      'We may share limited data with shipping carriers and email providers strictly to fulfill your order and communicate transactional updates.',
      'You may request access, correction, or deletion of your personal data by emailing privacy@verden.studio.',
    ],
  },
  terms: {
    title: 'Terms of Service',
    body: [
      'By accessing verden.studio you agree to these terms. If you disagree, please do not use our services.',
      'Product descriptions, photography, and pricing are presented in good faith; we reserve the right to correct errors and cancel orders placed at incorrect prices.',
      'Content on this site is owned by VERDEN Studio or used under license. You may not reproduce marketing assets or catalog imagery without written permission.',
      'These terms are governed by the laws of the jurisdiction in which VERDEN Studio operates, without regard to conflict-of-law rules.',
      'For questions regarding these terms, contact legal@verden.studio.',
    ],
  },
}
