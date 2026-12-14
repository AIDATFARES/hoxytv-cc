import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'HoxyTV Order: Choose Your IPTV Plan, Confirm on WhatsApp';
const description =
  'HoxyTV order form: choose 3, 6 or 12 months, 1 to 3 screens and your device, then confirm on WhatsApp. Best IPTV subscription, 4K, EPG guide, 24/7 support.';
const path = '/order/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Pricing', path: '/pricing/' },
    { name: 'Order', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Order"
        title="Order HoxyTV in four quick steps"
        lead="Choose the length, the screens and your device and the form turns them into a WhatsApp message that is ready to send. A team member then confirms the total, the payment and your activation in the chat. Want to compare first? Open the [price list](/pricing/) or the [refund policy](/refund-policy/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
