export const faqCategories = [
  {
    id: 'basics',
    title: 'About HoxyTV',
    items: [
      { q: 'What exactly is HoxyTV?', a: 'HoxyTV is an IPTV subscription: live television and a film and series library that reach your screen over the internet rather than through a dish or a cable box. Put a player app on your TV, stick, phone or computer, type in one login and the lists load. Every popular device has its own [install guide](/installation/).' },
      { q: 'Is the name Hoxy TV, HoxyTV or Hoxy IPTV?', a: 'They all lead to the same service. The brand is written HoxyTV, and people also search for Hoxy TV, Hoxy IPTV or hoxytv iptv. Any of those spellings will bring you to this site.' },
      { q: 'What is included in a plan?', a: 'All plans carry 50,000+ live channels and 200,000+ VOD movies and series in 4K and Full HD, sorted by country and category, plus an EPG guide. The [channels page](/channels/) shows how the line-up is organised.' },
      { q: 'Do I need a satellite dish or an aerial?', a: 'No. The whole service runs over your internet line. You need a [compatible device](/devices/), a player app and the login we send you.' },
      { q: 'Can I test HoxyTV before paying?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can judge the picture on your own TV first.' },
      { q: 'Where is it meant to be watched?', a: 'It is built for homes in the USA, Canada and Europe, and the line-up holds channels from around the world. Living somewhere else? [Ask the team](/contact/) and you will get a direct answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'You can take 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) shows every total next to its cost per month.' },
      { q: 'What counts as a screen?', a: 'One screen is one device playing at a given moment. You may install the app on many devices; the plan decides how many can stream together.' },
      { q: 'Is a 2-screen plan better value than two separate ones?', a: 'Yes. Two screens cost 10% less than two single-screen plans of the same length, which suits a shared home.' },
      { q: 'Can I add a screen or renew later?', a: 'Normally yes. [Write to the team](/contact/) with your plan details and they explain how to add a screen or extend.' },
      { q: 'Does my plan renew by itself?', a: 'No. This website stores no card details, so nothing is taken automatically. You choose when to renew, on WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'What can I watch on?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) lists them all.' },
      { q: 'Which app should I install?', a: 'That depends on the device. When you order, the team suggests a player that runs well on your model, and the [login help](/support/getting-started/#login-details) explains what each type of app needs.' },
      { q: 'Does it play when I travel?', a: 'Yes. The login works on any internet connection as long as you stay within the screens your plan allows.' },
    ],
  },
  {
    id: 'setup',
    title: 'Setup and login',
    items: [
      { q: 'Where do I get my login?', a: 'Once the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. [This help article](/support/getting-started/#login-details) compares the three.' },
      { q: 'Is installing it hard?', a: 'No. Install a player, enter your details and wait for the first load. Each [install guide](/installation/) takes a few minutes, and the team can walk you through it live.' },
      { q: 'Does it include a TV guide?', a: 'Yes, an EPG is included and appears in apps that support it. If the grid is empty, the [blank guide fix](/support/troubleshooting/#blank-guide) shows what to do.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay for HoxyTV?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line inside the WhatsApp chat. This website charges nothing.' },
      { q: 'What if it does not work on my setup?', a: 'If a technical fault keeps you from watching and the team cannot fix it within 5 days of purchase, you can request a refund. The conditions are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'When something goes wrong',
    items: [
      { q: 'What internet speed do I need?', a: 'About 10 Mbps for each Full HD screen and 25 Mbps or more for each 4K screen. A network cable beats Wi-Fi for steadiness. The [buffering guide](/blog/stop-iptv-buffering/) walks through every check.' },
      { q: 'A single channel will not open. What should I do?', a: 'Open two other channels to see whether your line is the cause, restart the app, then [send us the channel name](/contact/). More fixes are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I reach support?', a: 'Any hour. People reply to WhatsApp messages 24/7 about installation, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the free trial really free?', a: 'Yes. No card is needed. The team sends your test access on WhatsApp.' },
  { q: 'What is worth testing?', a: 'The live channels you actually follow, the TV guide and how the picture holds up on your own device and connection. Put your must-have channels in the form, and read the [plan guide](/blog/pick-the-right-iptv-plan/) for more ideas.' },
  { q: 'What happens at the end of the trial?', a: 'Nothing is billed. If you want to continue, choose a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Pick “MAG portal” in the form, then send the MAC address printed on the label under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'How much is one credit worth?', a: 'A credit buys one month of service for one client connection. A 12-month single-screen line takes 12 credits; a 3-month two-screen line takes 6.' },
  { q: 'Who decides what my clients pay?', a: 'You do. The [profit calculator](/reseller/#calculator) gives a fast estimate of your margin.' },
  { q: 'How is the reseller panel opened?', a: 'Choose a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your panel.' },
  { q: 'Can I look at the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who looks after my clients?', a: 'You are their first contact. The HoxyTV team backs you up 24/7 on WhatsApp, and your clients can use the free public [install guides](/installation/).' },
];
