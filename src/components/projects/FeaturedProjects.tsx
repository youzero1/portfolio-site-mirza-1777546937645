import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import ProjectCard from './ProjectCard';
import { projects } from '@/data/projects';
import styles from './FeaturedProjects.module.css';

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionTitle
          label="Portfolio"
          title="Featured Projects"
          subtitle="A selection of my best work — from concept to production."
        />
        <div className={styles.grid}>
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className={styles.cta}>
          <Link to="/projects" className={styles.link}>
            View All Projects <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
