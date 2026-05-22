import { Header }            from '@/components/layout/Header';
import { Footer }            from '@/components/layout/Footer';
import { HeroSection }       from '@/components/sections/HeroSection';
import { StatsSection }      from '@/components/sections/StatsSection';
import { SummarySection }    from '@/components/sections/SummarySection';
import { ProjectsSection }   from '@/components/sections/ProjectsSection';
import { ServicesSection }   from '@/components/sections/ServicesSection';
import { SkillsSection }     from '@/components/sections/SkillsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { EducationSection }  from '@/components/sections/EducationSection';
import { PersonalSection }   from '@/components/sections/PersonalSection';
import { ContactSection }    from '@/components/sections/ContactSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <StatsSection />
        <SummarySection />
        <ProjectsSection />
        <ServicesSection />
        <SkillsSection />
        <ExperienceSection />
        <EducationSection />
        <PersonalSection />
        <ContactSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  );
}
