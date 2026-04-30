import { ExternalLink, Github } from 'lucide-react';
import Tag from '@/components/ui/Tag';
import { Project } from '@/types/index';
import styles from './ProjectCard.module.css';

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.icon}>
          {project.title.charAt(0)}
        </div>
        {project.featured && <span className={styles.featured}>Featured</span>}
      </div>

      <h3 className={styles.title}>{project.title}</h3>
      <p className={styles.description}>{project.description}</p>

      <div className={styles.tags}>
        {project.tags.map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>

      <div className={styles.links}>
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
          <ExternalLink size={16} /> Live Demo
        </a>
        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
          <Github size={16} /> Code
        </a>
      </div>
    </div>
  );
}
