import { useState } from 'react';
import SectionTitle from '@/components/ui/SectionTitle';
import ProjectCard from '@/components/projects/ProjectCard';
import { projects } from '@/data/projects';
import styles from './Projects.module.css';

const allTags = ['All', 'React', 'Node.js', 'TypeScript', 'Docker', 'Python'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.tags.includes(activeFilter));

  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <SectionTitle
          label="Portfolio"
          title="All Projects"
          subtitle="Every project I've built — personal, freelance, and open source."
        />
      </div>

      <div className={styles.container}>
        <div className={styles.filters}>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveFilter(tag)}
              className={activeFilter === tag ? styles.filterActive : styles.filter}
            >
              {tag}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className={styles.empty}>No projects found for this filter.</p>
        )}
      </div>
    </div>
  );
}
