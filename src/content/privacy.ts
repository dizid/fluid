/**
 * The privacy page (/privacy, board T-1056, Marc Dec 30 2026). One source for
 * the app view (src/views/PrivacyView.vue) and the static HTML the build
 * writes (build/prerender.ts). Plain text only.
 *
 * Every line describes what the live code does (checked Dec 30 2026):
 * - no account; progress, quiz answers and the 18+ confirmation persist in
 *   localStorage only (src/stores/*, pinia-plugin-persistedstate);
 * - Google Analytics 4 (index.html), skipped on /guide/download;
 * - the PDF guide: Stripe Checkout gets the product and the 5 quiz answers as
 *   metadata (netlify/functions/guide-checkout.mts); the PDF is built on each
 *   download from the paid session and not stored (guide-pdf.mts);
 * - csp-report.mts logs the page and blocked address, no IP;
 * - no AI provider is called anywhere.
 * Change this text when any of that changes.
 */

export const PRIVACY_UPDATED = '30 December 2026'

export const PRIVACY_CONTACT_EMAIL = 'dev@dizid.com'

export interface PrivacySection {
  heading: string
  paragraphs: string[]
}

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    heading: 'Who runs this site',
    paragraphs: [
      'Fluid Intimacy (fluid.dizid.com) is made and run by Dizid Web Development (Marc de Ruijter), a Dutch business: KvK 91308380, VAT NL004437513B72. Questions about your data: dev@dizid.com.'
    ]
  },
  {
    heading: 'No account',
    paragraphs: [
      'You can read every lesson without an account or sign-up. We never ask for your name or email address to use the course.'
    ]
  },
  {
    heading: 'What stays on your device',
    paragraphs: [
      'Your lesson progress, your quiz answers and your 18+ confirmation are saved in your browser on this device only (local storage). They are not sent to us. To remove them, clear this site’s data in your browser settings.'
    ]
  },
  {
    heading: 'Visit statistics (Google Analytics)',
    paragraphs: [
      'We use Google Analytics 4 to count visits: which pages are viewed, the site you came from, your device and browser type, and an approximate location based on your IP address. Google Analytics uses cookies for this. It does not run on the PDF download page.',
      'Google handles this data under its own privacy policy (policies.google.com/privacy); how Google uses data from sites like this one: policies.google.com/technologies/partner-sites.'
    ]
  },
  {
    heading: 'Buying the PDF guide (payment by Stripe)',
    paragraphs: [
      'If you buy the personal PDF guide, you pay on Stripe’s checkout page. Stripe collects your payment details and email address; we never see your card details. The product you chose and your five quiz answers are sent to Stripe with the order, because your PDF is built from them.',
      'Your PDF is made each time you open your download link and is not stored on our side. The download page is not counted by Google Analytics and is hidden from search engines.',
      'We can see the order (email address, product, quiz answers) in our Stripe account, and keep order records as long as Dutch bookkeeping rules require. Stripe’s privacy policy: stripe.com/privacy.'
    ]
  },
  {
    heading: 'Hosting',
    paragraphs: [
      'The site is hosted by Netlify. Like any web host, Netlify processes your IP address and browser details to deliver the pages and keep the service secure. When your browser reports a blocked script (a security report), we keep a short line with the page and the blocked address, without your IP address.'
    ]
  },
  {
    heading: 'No AI, no ads, no selling',
    paragraphs: [
      'Nothing you do or enter here is sent to an AI service. We show no ads and never sell your data.'
    ]
  },
  {
    heading: 'Your rights',
    paragraphs: [
      'Under the GDPR you can ask which of your data we hold, and ask us to correct or delete it: email dev@dizid.com. You can also complain to the Dutch data protection authority, the Autoriteit Persoonsgegevens.'
    ]
  },
  {
    heading: 'Changes',
    paragraphs: ['When this changes, we update this page and the date at the top.']
  }
]
