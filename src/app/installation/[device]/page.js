import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'HoxyTV on Firestick and Fire TV: grab a player from the Amazon Appstore, enter your login and stream 50,000+ channels in up to 4K. Short steps, 24/7 help.',
  'android-tv': 'HoxyTV on Android TV and Google TV: install a Google Play player, sign in and open live TV plus 200,000+ VOD titles on the big screen in a few minutes.',
  'samsung-tv': 'HoxyTV on a Samsung Smart TV with no extra box: pick a player in Samsung Apps, link your playlist and watch in 4K with the TV guide switched on.',
  'lg-tv': 'HoxyTV on an LG Smart TV: add a webOS player, connect your playlist and stream live sport, news and films without extra hardware. Common fixes included.',
  'apple-tv': 'HoxyTV on Apple TV: download an App Store player, sign in with the Siri Remote and enjoy live channels and 4K films on tvOS. Clear, quick steps.',
  mag: 'HoxyTV on a MAG box: send the MAC address, type the portal URL, restart and the channel list loads with the EPG. Error fixes and 24/7 WhatsApp help.',
  iphone: 'HoxyTV on iPhone and iPad: install a player, sign in and carry live TV and series with you, then AirPlay to the TV at home. Fast setup, simple fixes.',
  android: 'HoxyTV on Android phones and tablets: install a Google Play player, sign in and watch live TV on the move, or cast it to your TV with one tap.',
  windows: 'HoxyTV on a Windows PC: watch live TV and 4K films with a Microsoft Store player or VLC and your M3U link. Step-by-step setup plus quick fixes.',
  mac: 'HoxyTV on a Mac: turn a MacBook or iMac into a TV with a native player or VLC, 50,000+ live channels and 200,000+ VOD titles. Easy steps for macOS.',
};

const guideTitle = (name) => {
  const long = `HoxyTV on ${name} | Quick Setup Guide`;
  return long.length <= 60 ? long : `HoxyTV on ${name} | Setup`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `HoxyTV install guide for ${g.device.seoName || g.device.name}: add a player, enter your login and watch 50,000+ channels, with 24/7 WhatsApp help.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Install guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Install guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Jump to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Walk me through it
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Before you start</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>HoxyTV on {g.device.short}: the steps</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} problems and fixes</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} FAQ</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Stuck somewhere?</p>
              <p style={{ marginBottom: 16 }}>Send the model of your device and a photo of the screen, or search the <Link href="/support/">support centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Handy pages</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/">Getting started help</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready to watch on ${g.device.short}?`}
        text="Pick a [HoxyTV plan](/pricing/) or [ask for a free trial](/free-trial/). Your login reaches you on WhatsApp as soon as your line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Write to the team"
      />
    </>
  );
}
