/** Marketing content blocks. Every claim here must stay accurate for HoxyTV. */

export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football all week long', text: 'League nights, cup ties and international breaks. Kick-off times sit in the guide, so you know what is on before you sit down.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL', text: 'Big sports networks plus one-channel-per-game packages that make a busy evening easy to follow.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Grand prix weekends, boxing cards and MMA events are filed in their own groups and appear when they air.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Films by genre and year', text: 'Fresh releases and older favourites among 200,000+ VOD titles, every one with a poster, rating and short synopsis.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series, season after season', text: 'Episodes are listed by season. Begin at the first one or return to the exact episode where you paused.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A dedicated 4K corner', text: 'Ultra HD channels and titles are grouped together, with Full HD twins next to them for slower connections.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News that never signs off', text: 'Domestic and international news channels running around the clock, from the morning bulletin to breaking stories.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'National networks and their local stations sorted by city, each showing the current show and the next one.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentary, music and cooking', text: 'Travel, food, nature, reality and music channels for the nights when no big match is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoons and kids’ TV live in separate groups, and most player apps can lock them away from the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole sofa', text: 'Animated features and family-friendly titles in the VOD library, ready for a weekend afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Channels from back home', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful when a household speaks two languages.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Prefer to test first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare the plans' },
  { n: 2, title: 'Send the order on WhatsApp', text: 'Your plan opens as a ready-written message. After payment is agreed, your [login details](/support/getting-started/#login-details) come back in the same chat.', href: '/order/', cta: 'Go to the order form' },
  { n: 3, title: 'Install and press play', text: 'Open the [guide for your device](/installation/), enter the login and the channel list loads. If something is unclear, the team answers on WhatsApp.', href: '/installation/', cta: 'Find my guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'hx-01': [1920, 945], 'hx-02': [1920, 953], 'hx-03': [1920, 950], 'hx-04': [1920, 946], 'hx-05': [1920, 940],
  'hx-06': [1920, 953], 'hx-07': [1920, 951], 'hx-08': [1920, 955], 'hx-09': [1920, 959], 'hx-10': [1920, 949],
  'hx-11': [1920, 951], 'hx-12': [1920, 951], 'hx-13': [1920, 947], 'hx-hero': [1920, 943],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'nl-sport', tag: 'Sport', image: S('hx-hero'), title: 'A sports list with ESPN on screen', text: 'A long sports channel list on the left and a live ESPN baseball ident playing in the window.' },
  { id: 'disney-vod', tag: 'Films', image: S('hx-01'), title: 'A streaming-service film shelf', text: 'Poster tiles for a film category, each with year and rating, beside the category list.' },
  { id: 'cinema', tag: 'Films', image: S('hx-02'), title: 'Cinema releases in a poster grid', text: 'A big film category in the VOD library, sorted by the date each title was added.' },
  { id: 'uhd-list', tag: '4K', image: S('hx-03'), title: 'An Ultra HD channel group', text: 'A 4K channel group with the programme and its time slot listed for every channel.' },
  { id: 'max-ppv', tag: 'Events', image: S('hx-04'), title: 'Event channels with a preview', text: 'A group of event channels, with a documentary promo showing in the preview window.' },
  { id: 'max-series', tag: 'Series', image: S('hx-05'), title: 'A 24/7 series channel list', text: 'Series channels that repeat one show all day, with a drama scene playing on the right.' },
  { id: 'netflix-vod', tag: 'Films', image: S('hx-06'), title: 'A shelf of film posters', text: 'A film category with poster art, release year and rating on each tile.' },
  { id: 'uk-sport', tag: 'Football', image: S('hx-07'), title: 'Football with a sports list beside it', text: 'A live football match in the player and a long list of sports channels on the left.' },
  { id: 'cbs', tag: 'Networks', image: S('hx-08'), title: 'A network and its local stations', text: 'Local stations of a national network, each with its current programme under the name.' },
  { id: 'nfl', tag: 'American football', image: S('hx-09'), title: 'One channel for each NFL game', text: 'A package where every game has its own channel, with a match on the field in the preview.' },
  { id: 'mlb', tag: 'Baseball', image: S('hx-10'), title: 'Baseball package, game by game', text: 'Separate channels for every game in the package and a pitcher on screen.' },
  { id: 'news-group', tag: 'News', image: S('hx-11'), title: 'A news and entertainment group', text: 'A list of news and drama channels with the guide line under each name.' },
  { id: 'film-player', tag: 'Films', image: S('hx-12'), title: 'A film in the full player', text: 'A VOD film playing in the player with its progress bar and stream controls underneath.' },
  { id: 'film-player-2', tag: 'Films', image: S('hx-13'), title: 'Another film in the player', text: 'A second VOD title open in the same player, with the category list on the left.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Sharp 4K where it exists', text: 'Plenty of channels and titles run in 4K and the rest in Full HD. What you see also depends on your screen and [your connection speed](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'A TV guide that fills in', text: 'In supported apps the [EPG](/support/troubleshooting/#blank-guide) shows what is on now and what comes next.' },
  { icon: 'devices', title: 'No extra hardware', text: 'Install a player app on [a device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Xtream, M3U or MAG login', text: 'Your login arrives in the format your app expects. The [getting started help](/support/getting-started/#login-details) explains each one.' },
  { icon: 'grid', title: 'Channels grouped sensibly', text: 'Sport, news, films, kids and world TV are filed by type and country, so the [channel line-up](/channels/) is quick to browse.' },
  { icon: 'screens', title: 'Watch on 1, 2 or 3 screens', text: 'Install the app on as many devices as you like. The [plan you choose](/pricing/) sets how many play together.' },
  { icon: 'chat', title: 'Humans on WhatsApp', text: 'Write to the [support team](/support/) at any hour and a person looks at your problem.' },
  { icon: 'gift', title: 'A trial before the bill', text: 'Ask for a [free trial](/free-trial/) and see how it plays on your own TV and your own Wi-Fi.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Try it free first', text: 'Watch HoxyTV on your own screen with a [free trial](/free-trial/) before any money changes hands.' },
  { icon: 'plans', title: 'Prices without small print', text: '[Every plan](/pricing/) lists its total, length and screens. There is no contract and no hidden add-on.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot solve it, the [refund policy](/refund-policy/) covers you for 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built around viewers in the USA, Canada and Europe, with channels from every part of the world.' },
];
