import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'HoxyTV Features: 4K Live TV, EPG, VOD & 3 Logins';
const description =
  'HoxyTV features: the best IPTV subscription, with 50,000+ channels, 200,000+ VOD movies & series, 4K picture, a built-in TV guide and Xtream, M3U or MAG logins.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live channels arranged like a real TV guide',
    text: 'Channels are filed by type and country, each with its logo and the programme on air. Jump between sport, news and entertainment with the remote and pin favourites at the top.',
    points: ['50,000+ live channels', 'What is on now and next in the EPG', 'Favourites and recents in most apps'],
    image: '/images/player/hx-08.webp',
    alt: 'HoxyTV player listing the local stations of a national network, each with its current programme underneath',
    w: 1920,
    h: 955,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD movies and series when live TV can wait',
    text: 'Films and series sit on their own shelves with posters and ratings. Episodes are grouped by season, and most players pick up at the minute you stopped.',
    points: ['Films and full series', 'Posters, ratings and synopses', 'Resume where you paused in most apps'],
    image: '/images/player/hx-02.webp',
    alt: 'HoxyTV film category in the player with rows of poster tiles, release years and ratings',
    w: 1920,
    h: 953,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One subscription across TV, laptop and phone',
    text: 'Put the player on every device at home. Your plan decides how many stream together, so a match, a drama and a cartoon can run side by side.',
    points: ['1, 2 or 3 screens in parallel', 'Smart TVs, sticks, MAG, phones and computers', 'An install guide for each device'],
    image: '/images/sections/hx-device-lineup.webp',
    alt: 'Illustration of a TV, laptop, phone and streaming stick all playing HoxyTV',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What you get with HoxyTV"
        lead="HoxyTV bundles live TV, a VOD library, a programme guide and three login types into a single subscription. This page shows what each part means in daily use, before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight things every plan includes" id="all-features-title">
            None of them is an add-on: all come with every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three login types, one service" id="login-title">
            We send the login type that fits your device. The [getting started help](/support/getting-started/#login-details) explains each one.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. It brings in groups, the EPG and the VOD library together, which is why most current players prefer it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>One web address that nearly every player can open, <Link href="/installation/windows/">VLC on a computer</Link> included.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Made for MAG set-top boxes and tied to the MAC address of the box. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="See each feature on your own TV"
        text="Request a [free trial](/free-trial/) or jump straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Try it free"
      />
    </>
  );
}
