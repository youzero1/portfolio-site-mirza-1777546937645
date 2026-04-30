import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import Button from '@/components/ui/Button';
import styles from './CallToAction.module.css';

export default function CallToAction() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.blob} />
        <h2 className={styles.title}>Have a project in mind?</h2>
        <p className={styles.description}>
          I'm currently available for freelance work and open to full-time opportunities.
          Let's build something amazing together.
        </p>
        <Link to="/contact">
          <Button size="lg">
            <Mail size={18} /> Get In Touch
          </Button>
        </Link>
      </div>
    </section>
  );
}
