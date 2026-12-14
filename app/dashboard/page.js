import SectionIntro from '@/components/ui/SectionIntro';
import EnergyDashboard from '@/components/dashboard/EnergyDashboard';

export const metadata = { title: 'Energy monitoring dashboard', description: 'Explore a simulated SolarVista energy monitoring dashboard with interactive charts and demo data.' };

export default function DashboardPage() {
  return <div className="page-shell page-kicker"><SectionIntro eyebrow="Energy OS / demonstration dashboard" title="See the system, clearly." copy="A professional monitoring experience built with simulated local data. Nothing here is live, connected, or a reading from a real property." /><EnergyDashboard /></div>;
}
