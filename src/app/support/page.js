import Link from 'next/link';
import Icon from '@/components/Icon';
import HelpSearch from '@/components/HelpSearch';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { helpCategories } from '@/data/help';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'HoxyTV Support Centre: IPTV Help, 24/7 on WhatsApp';
const description =
  'HoxyTV support centre: searchable fixes for installing, Xtream and M3U logins, buffering, the EPG, renewals and refunds, with people on WhatsApp 24/7.';
const path = '/support/';

export const metadata = buildMetadata({ title, description, path });

export default function HelpPage() {
  const crumbs = [{ name: 'Support', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Support centre"
        title="HoxyTV help, at any hour"
        lead="Search the HoxyTV help articles on installing, logging in, playback and billing. Still stuck? A real person replies on WhatsApp 24/7."
      >
        <HelpSearch />
      </PageHero>

      <section className="section" aria-labelledby="topics-title">
        <div className="container">
          <SectionHead eyebrow="Topics" title="Browse by topic" id="topics-title" />
          <div className="grid grid--3">
            {helpCategories.map((c) => (
              <Link key={c.id} href={`/support/${c.id}/`} className="card card--hover help-cat">
                <div className="icon-badge"><Icon name={c.icon} /></div>
                <h3>{c.title}</h3>
                <p>{c.intro}</p>
                <ul className="help-cat__list">
                  {c.articles.slice(0, 3).map((a) => <li key={a.slug}>{a.title}</li>)}
                </ul>
                <span className="text-link">{c.articles.length} articles <Icon name="arrow" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="guides-title">
        <div className="container">
          <SectionHead eyebrow="Install guides" title="A walkthrough for each device" id="guides-title">
            Every device has its own walkthrough, from fetching the player to the first channel.
          </SectionHead>
          <ul className="pill-links">
            {guides.map((g) => (
              <li key={g.slug}><Link href={`/installation/${g.slug}/`}><Icon name={g.device.icon} /> {g.device.short}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="more-title">
        <div className="container">
          <div className="help-more">
            <div>
              <h2 id="more-title">Need more help?</h2>
              <p>
                Check the <Link href="/faq/">FAQ</Link>, read the long <Link href="/blog/">blog guides</Link>, or send us the model of your device and a photo of the screen. Those two details lead to the quickest fix.
              </p>
            </div>
            <div className="btn-row">
              <WhatsAppButton message={whatsappMessages.support}>Write to support</WhatsAppButton>
              <Link href="/contact/" className="btn btn--secondary">Use the form</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
