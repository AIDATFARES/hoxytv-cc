import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'HoxyTV Devices: IPTV on Firestick, Smart TV, PC & Phone';
const description =
  'HoxyTV works on Firestick, Samsung and LG TVs, Android TV, Apple TV, MAG, phones and PCs. Best IPTV subscription, 50,000+ channels in 4K, 24/7 help.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="Screens that play HoxyTV"
        lead="HoxyTV runs inside player apps, so almost any recent TV, stick, set-top box, phone, tablet or computer can play it. Find your device, see which app store it uses and open its [install guide](/installation/). One plan covers every device you own; the screen count sets how many stream together."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Do not see yours? Anything that can run a player able to read Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before you order, or read how <Link href="/support/getting-started/#login-details">login types</Link> work.
          </p>
        </div>
      </section>
      <CtaBand
        title="Which device should you use?"
        text="Tell the [HoxyTV team](/contact/) what is plugged into your TV and they will suggest the smoothest option. The [login help](/support/getting-started/#login-details) compares the choices as well."
        primary={{ href: '/installation/', label: 'Open the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
