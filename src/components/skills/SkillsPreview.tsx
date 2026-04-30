import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import SkillBar from './SkillBar';
import { skills } from '@/data/skills';
import styles from './SkillsPreview.module.css';

export default function SkillsPreview() {
  const topSkills = skills.slice(0, 6);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <SectionTitle
          label="Expertise"
          title="Skills & Technologies"
          subtitle="Technologies I work with day-to-day to build great products."
        />
        <div className={styles.grid}>
          {topSkills.map((skill) => (
            <SkillBar key={skill.name} skill={skill} />
          ))}
        </div>
        <div className={styles.cta}>
          <Link to="/about" className={styles.link}>
            More About Me <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
