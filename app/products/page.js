import SectionIntro from '@/components/ui/SectionIntro';
import ProductCatalog from '@/components/products/ProductCatalog';

export const metadata = { title: 'Solar products', description: 'Browse a demonstration catalogue of SolarVista solar, storage, monitoring, and EV charging products.' };

export default function ProductsPage() {
  return <div className="page-shell page-kicker"><SectionIntro eyebrow="The equipment layer" title="Good systems are built from good pieces." copy="Explore a sample catalogue of panels, inverters, batteries, monitoring tools, and EV charging. Prices and specifications are illustrative." /><ProductCatalog /></div>;
}
