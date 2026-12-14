/**
 * Support centre: topics and short articles. Each topic has a page (/support/<id>/);
 * articles are anchored sections (#<slug>). Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'HoxyTV Help | First Steps: Plan, Login, Player',
    metaDescription: 'HoxyTV first-steps help: choose a plan, receive an Xtream, M3U or MAG login, install a player and open 50,000+ channels in 4K, with 24/7 WhatsApp help.',
    intro: 'Everything you need for day one, from picking a plan to the first live channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and length on the [pricing page](/pricing/) or fill in the [order form](/order/). Both open WhatsApp with your choice already written, so all that is left is pressing send.',
          'A team member answers, confirms the price and the payment method and then switches your line on. This website itself never takes a payment.',
        ],
      },
      {
        slug: 'login-details',
        title: 'Which login you will get',
        body: [
          'You receive one of three login types: **Xtream Codes** (server address, username, password), an **M3U link**, or a **MAG portal** address for MAG boxes.',
          'Xtream Codes suits most current players because groups, the guide and the VOD library load together. An M3U link opens in nearly any player, VLC included. A MAG portal is for MAG boxes only and is tied to the MAC address of the box.',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'HoxyTV plays inside third-party player apps. The best one depends on your device, so the team names a player that runs well on your model at the moment.',
          'Install it, then follow the [guide for your device](/installation/). You may put the player on several devices; your plan sets how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the details exactly as sent. Logins are case-sensitive and a trailing space triggers an error. The first sync fetches the channel list and the guide, which can take a minute or two.',
          'Once it is done, star the channels you watch most so they sit at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Fill in the [free trial form](/free-trial/) with your device, your player and the channels you want to check. It opens WhatsApp with your answers ready to send.',
          'The team replies with trial access in the chat. You pay nothing and only pick a plan if you like what you see. The [plan guide](/blog/pick-the-right-iptv-plan/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'HoxyTV Help | Fix IPTV Buffering, Login & EPG',
    metaDescription: 'HoxyTV troubleshooting: quick fixes for buffering, a rejected login, a blank TV guide, a dead channel or a crashing app, backed by 24/7 WhatsApp support.',
    intro: 'Fast fixes for the problems we meet most. If they do not work, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels buffer or freeze',
        body: [
          'Restart the device and the router, then try a network cable in place of Wi-Fi. Pause downloads, game updates and other streams in the house.',
          'Make sure you are inside the screen count of your plan, since a phone or second TV left playing also counts. The [buffering guide](/blog/stop-iptv-buffering/) covers each step in detail.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The player refuses my login',
        body: [
          'Type the details again by hand. Look for capital letters, the digit 0 against the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send a photo of it through the [contact page](/contact/) and the team will check your line and resend the details.',
        ],
      },
      {
        slug: 'blank-guide',
        title: 'The TV guide (EPG) is empty',
        body: [
          'Guide data often lands a few minutes after the first sign-in. Find “Refresh EPG” or “Update guide” in the player settings and run it once.',
          'Some players load the guide only with an Xtream Codes login. If you use an M3U link, ask whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel will not play',
        body: [
          'Open two or three other channels. If they play, only that channel is affected, so send us its exact name and group.',
          'If nothing plays, restart the player and the router and run through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual cause.',
          'If it still crashes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'HoxyTV Help | Renewals, Extra Screens & Refunds',
    metaDescription: 'HoxyTV billing help: how renewals, extra screens and the 5-day refund window work. Plans from $35 for 1 to 3 screens, never renewed automatically.',
    intro: 'Renewals, upgrades, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans never renew on their own because this site keeps no card details. Message the team before your plan ends and pick the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding one more screen',
        body: [
          'Need an extra screen? Send your current plan details through the [contact page](/contact/) and the team explains how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Refunds',
        body: [
          'If a technical fault keeps you from watching and support cannot fix it within 5 days of purchase, you can request a refund. The conditions are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post it online or hand it out: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
