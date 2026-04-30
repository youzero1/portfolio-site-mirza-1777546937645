import HeroSection from '@/components/hero/HeroSection';
import StatsSection from '@/components/stats/StatsSection';
import FeaturedProjects from '@/components/projects/FeaturedProjects';
import SkillsPreview from '@/components/skills/SkillsPreview';
import CallToAction from '@/components/cta/CallToAction';

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturedProjects />
      <SkillsPreview />
      <CallToAction />
    </>
  );
}
