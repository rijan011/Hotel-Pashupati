import PageHero from "@/components/PageHero";
import MenuBrowser from "@/components/MenuBrowser";
import JsonLd from "@/components/JsonLd";
import { menu } from "@/content/menu";
import { SITE_URL } from "@/content/site";
import { img } from "@/lib/images";
import { meta } from "@/lib/seo";
import { crumbs, graph, ids } from "@/lib/schema";

export const metadata = meta("Menu & Prices, Order Food Online in Chandrapur", "Full menu with prices at Hotel Pashupati restaurant, Chandrapur, Rautahat: khana sets, momo, chicken, mutton, fish, chowmein, drinks and bar. Order online for pickup, delivery or dine-in.", "/restaurant/menu");

const menuSchema = {
  "@type": "Menu",
  "@id": `${SITE_URL}/restaurant/menu#menu`,
  name: "Hotel Pashupati restaurant menu",
  inLanguage: "en",
  isPartOf: { "@id": ids.restaurant },
  hasMenuSection: menu.map((s) => ({
    "@type": "MenuSection",
    name: s.title,
    hasMenuItem: s.items.map((i) => ({ "@type": "MenuItem", name: i.name, offers: { "@type": "Offer", price: i.price, priceCurrency: "NPR" } })),
  })),
};

export default function MenuPage() {
  return (
    <>
      <JsonLd data={graph(crumbs([["Restaurant", "/restaurant"], ["Menu", "/restaurant/menu"]]), menuSchema)} />
      <PageHero kicker="Menu & online order" title={<>Order from the <em className="accent">Pashupati kitchen</em></>} lede="Add dishes, choose pickup, dine-in, delivery or room service, and the order goes straight to our kitchen." image={img.thali} crumbs={[["Restaurant", "/restaurant"], ["Menu", "/restaurant/menu"]]} />
      <MenuBrowser sections={menu} />
    </>
  );
}
