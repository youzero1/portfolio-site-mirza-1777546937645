import { ArrowDown, Github, Linkedin, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '@/components/ui/Button';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <div className={styles.blob1} />
        <div className={styles.blob2} />
        <div className={styles.grid} />
      </div>

      <div className={styles.container}>
        <div className={styles.badge}>👋 Available for hire</div>
        <h1 className={styles.heading}>
          Hi, I'm <span className={styles.highlight}>Alex Johnson</span>
        </h1>
        <h2 className={styles.subheading}>Full-Stack Developer & UI/UX Enthusiast</h2>
        <p className={styles.description}>
          I craft beautiful, performant web applications that merge elegant design with
          robust engineering. Passionate about turning ideas into digital experiences.
        </p>

        <div className={styles.actions}>
          <Link to="/projects">
            <Button size="lg">View My Work</Button>
          </Link>
          <Button size="lg" variant="outline" href="#">
            <Download size={18} /> Download CV
          </Button>
        </div>

        <div className={styles.socials}>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <Github size={20} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <Linkedin size={20} />
          </a>
        </div>
      </div>

      <a href="#stats" className={styles.scroll}>
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
