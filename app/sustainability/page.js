import SustainabilityClient from '@/components/sustainability/SustainabilityClient';

export const metadata = { title: 'Sustainability', description: 'Explore the assumptions, impact, and long view behind SolarVista renewable energy systems.' };

export default function SustainabilityPage() {
  return <div className="page-shell page-kicker"><SustainabilityClient /></div>;
}
