import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no accounts,
 * no tracking cookies, no payments on the site; forms only prepare a WhatsApp message).
 * Bracketed placeholders mark details the operator still has to supply.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-14';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“HoxyTV”, “we”, “us”)` : 'HoxyTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'HoxyTV Terms of Service: Orders, Screens & Support',
    metaDescription: 'HoxyTV terms of service in plain English: how orders and activation work, screen limits, household use, refunds and 24/7 support, read before you subscribe.',
    description: 'The rules that apply when you browse this website or buy a HoxyTV plan.',
    sections: [
      { h: '1. Who is covered', p: [`These terms apply to everyone who visits ${domain} and to every subscription supplied by ${operator}. By placing an order you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the service is', p: ['HoxyTV provides access to an internet television service. Once your order is confirmed we send login details, which you type into a compatible player app made by a third party. We do not make, sell or control those apps.', 'Channels and VOD titles change over time. If one channel is important to you, ask the [team](/contact/) before paying or request a [free trial](/free-trial/).'] },
      { h: '3. Ordering and paying', p: ['You order by writing to us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. This website takes no payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment methods available in the chat when you place your order.'] },
      { h: '4. Screens and household use', p: ['Each plan lets a fixed number of screens play at the same time. You may install the player on more devices, but only that number can stream together.', 'Your login belongs to your household. Passing it to people outside your home, reselling it or posting it online is not allowed, and such lines may be suspended. Reselling is possible only through the official [reseller program](/reseller/).'] },
      { h: '5. Lawful use', p: ['You agree not to use the service for anything unlawful, not to disrupt it, not to record or redistribute streams and not to get around technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests are handled under our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work hard to keep the service stable, but what you experience also depends on your internet line, your device and third-party apps, none of which we control. We cannot promise uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect content owners. Our [DMCA & Copyright Policy](/dmca/) explains how to raise a concern.'] },
      { h: '9. Liability', p: ['As far as the law permits, HoxyTV is not liable for indirect or consequential loss arising from use of the service. Your statutory consumer rights stay intact.'] },
      { h: '10. Changes to these terms', p: ['We may revise these terms from time to time. The date at the top of the page shows the version in force.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Write to us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'HoxyTV Privacy Policy: No Accounts, No Tracking',
    metaDescription: 'HoxyTV privacy policy: no accounts or tracking cookies, forms that only open WhatsApp, the small amount of subscription data we keep and how to use your rights.',
    description: 'What this website and the HoxyTV team collect, why, and the choices you have.',
    sections: [
      { h: '1. Who controls your data', p: [`This policy describes how ${operator} handles personal data when you visit ${domain} or get in touch. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website gathers', p: ['There are no customer accounts, and the site keeps none of your form entries. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data such as IP address, browser type and requested pages in order to serve the site securely.'] },
      { h: '3. Cookies and local storage', p: ['We run no advertising or analytics cookies. The site saves one session flag in your browser so the WhatsApp tip stays closed once you dismiss it. If that changes, we will update this policy and ask for consent where required.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your number, profile name and messages, and we use them to answer, process your order and give support. WhatsApp is run by WhatsApp LLC / Meta, whose privacy policy governs how messages are processed.'] },
      { h: '5. Subscription data', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the MAC address of the device.'] },
      { h: '6. Retention', p: ['Subscription and support records are kept for as long as they are needed to run the service and meet legal duties, and are then deleted.'] },
      { h: '7. Sharing', p: ['We do not sell personal data. We share it only with providers required to operate the service, or when the law demands it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, contact us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you further rights.`] },
      { h: '9. Updates', p: ['We may change this policy. The “last updated” date marks the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'HoxyTV Refund Policy: 5 Days to Report a Fault',
    metaDescription: 'HoxyTV refund policy: report a technical fault within 5 days of purchase and, if support cannot solve it, ask for your money back. Steps and conditions inside.',
    description: 'When a HoxyTV plan qualifies for a refund and how to ask for one.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [install guide](/installation/) for your device and ask the team about compatibility or particular channels first. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault prevents you from using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be fixed in that time, you may ask for a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When no refund is due', p: ['Refunds cover faults on our side that support cannot solve. They normally do not apply when the cause is a connection below the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us try first', p: ['Most problems, such as a [login error](/support/troubleshooting/#login-error), the choice of player or [buffering](/blog/stop-iptv-buffering/), are fixed quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How the money comes back', p: ['Approved refunds are returned through the original payment method where possible. Timing depends on that method.'] },
      { h: '6. Your legal rights', p: ['This policy does not change any rights you hold under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'HoxyTV DMCA & Copyright Policy: How to Send a Notice',
    metaDescription: 'HoxyTV DMCA and copyright policy: how rights holders send a notice, what it must contain, how counter-notices work and what happens to repeat infringers.',
    description: 'How rights holders can raise a copyright concern with HoxyTV, and how counter-notices are handled.',
    sections: [
      { h: '1. Where we stand', p: ['HoxyTV respects content owners and expects its customers to do the same. We review every copyright notice and act on valid ones, which can mean removing or disabling access to the material.'] },
      { h: '2. Sending a notice', p: [`Send notices on [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['The physical or electronic signature of the rights holder or an authorised representative', 'The copyrighted work you believe has been infringed', 'The material or channel concerned, described clearly enough for us to find it', 'Your full name, postal address, phone number and email', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you believe material was taken down by mistake, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or end the subscriptions of users who infringe copyright more than once.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this site belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
