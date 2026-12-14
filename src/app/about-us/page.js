import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'HoxyTV | About Us, a 4K IPTV Service for Your Home';
const description =
  'HoxyTV is a 4K IPTV service for the USA, Canada and Europe with 50,000+ channels, a free trial and 24/7 help. Meet the team and see how the service works.';
const path = '/about-us/';

export const metadata = buildMetadata({ title, description, path });

const values = [
  { icon: 'doc', title: 'Open information', text: 'Prices, install guides and [policies](/terms-of-service/) are public, so you choose knowing every fact.' },
  { icon: 'devices', title: 'Hardware you own', text: 'The service runs on [devices you already have](/devices/), from a Fire TV Stick to a MacBook.' },
  { icon: 'guide', title: 'A guide for each device', text: 'Each [install guide](/installation/) covers one device, so you only read the steps that apply to you.' },
  { icon: 'chat', title: 'Replies from people', text: 'Your message reaches a team member who looks at your real setup. Begin on the [contact page](/contact/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'About us', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About us"
        title="About HoxyTV"
        lead="HoxyTV is a [4K IPTV service](/features/) for people who want live TV, sport and films without a cable contract, a satellite dish or any technical know-how."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/sections/hx-world-reel.webp" alt="Illustration of a globe linking the USA, Canada and Europe with channels from every region" width={1200} height={800} sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>What we do</h2>
            <p>
              We send live channels and a VOD library over your home internet, in up to 4K. You add a player app to a <Link href="/devices/">device you already own</Link>, type in the login we send and the line-up appears, sorted by type and country.
            </p>
            <h2>About the name</h2>
            <p>
              The name is written HoxyTV, and plenty of people type it as Hoxy TV or Hoxy IPTV; all of them reach us. The idea behind it is simple: most homes now watch on several screens at once and nobody wants a manual for that. So the <Link href="/pricing/">plans are easy to read</Link>, there is a <Link href="/free-trial/">free trial</Link> before you commit and every step is explained in plain words.
            </p>
          </div>
        </div>
      </section>

      <section className="specs" aria-label="HoxyTV in numbers">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="How we work" title="Four things we stick to" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Made for the USA, Canada and Europe</h2>
          <p>
            The service is aimed at viewers in the USA, Canada and Europe, with national and local channels from those regions beside packages from the rest of the world. After something specific? Look at the <Link href="/channels/">channels page</Link> or send us your wish list.
          </p>
          <h2>A way in for resellers</h2>
          <p>
            Independent sellers can offer the service to their own customers through the <Link href="/reseller/">reseller program</Link>, which brings a personal panel and credit packs priced by volume.
          </p>
          <h2>Respect for content owners</h2>
          <p>
            There is a public <Link href="/dmca/">copyright policy</Link>, and valid notices from rights holders are acted on.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/pricing/" className="btn btn--primary">Compare plans <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">Open the FAQ</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Want a word with the HoxyTV team?" text="Write to us on WhatsApp before you buy. Many answers are already in the [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
