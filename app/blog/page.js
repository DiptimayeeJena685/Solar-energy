import SectionIntro from '@/components/ui/SectionIntro';
import BlogList from '@/components/blog/BlogList';

export const metadata = { title: 'The SolarVista journal', description: 'Thoughtful notes on solar energy, storage, sustainability, and better buildings.' };

export default function BlogPage() {
  return <div className="page-shell page-kicker"><SectionIntro eyebrow="The bright note" title="Ideas for a cleaner everyday." copy="Meaningful, fictional editorial content about solar, storage, energy efficiency, and the people who make systems useful." /><BlogList /></div>;
}
