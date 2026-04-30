import { Briefcase, User, Code } from 'lucide-react';
import SectionTitle from '@/components/ui/SectionTitle';
import SkillBar from '@/components/skills/SkillBar';
import { skills } from '@/data/skills';
import { experiences } from '@/data/experience';
import styles from './About.module.css';

const categories = ['Frontend', 'Backend', 'DevOps'];

export default function About() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.label}>About Me</span>
          <h1 className={styles.heading}>Passionate Developer.<br />Creative Thinker.</h1>
          <p className={styles.bio}>
            I'm Alex Johnson, a full-stack developer with 5+ years of experience building web applications
            that people love. I specialize in React ecosystems and Node.js backends, and I care deeply about
            clean code, performance, and developer experience.
          </p>
          <p className={styles.bio}>
            When I'm not coding, you'll find me exploring trails, contributing to open-source, or
            experimenting with generative AI art.
          </p>
        </div>
        <div className={styles.avatarWrapper}>
          <div className={styles.avatar}>
            <User size={64} />
          </div>
          <div className={styles.avatarRing} />
        </div>
      </section>

      {/* Skills */}
      <section className={styles.section}>
        <div className={styles.container}>
          <SectionTitle label="Skills" title="Technical Expertise" />
          <div className={styles.skillsGrid}>
            {categories.map((cat) => (
              <div key={cat} className={styles.skillCategory}>
                <div className={styles.catHeader}>
                  <Code size={18} />
                  <h3 className={styles.catTitle}>{cat}</h3>
                </div>
                <div className={styles.skillBars}>
                  {skills
                    .filter((s) => s.category === cat)
                    .map((skill) => (
                      <SkillBar key={skill.name} skill={skill} />
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className={styles.section2}>
        <div className={styles.container}>
          <SectionTitle label="Career" title="Work Experience" />
          <div className={styles.timeline}>
            {experiences.map((exp) => (
              <div key={exp.id} className={styles.timelineItem}>
                <div className={styles.timelineDot}>
                  <Briefcase size={16} />
                </div>
                <div className={styles.timelineContent}>
                  <div className={styles.timelineMeta}>
                    <span className={styles.period}>{exp.period}</span>
                  </div>
                  <h3 className={styles.role}>{exp.role}</h3>
                  <p className={styles.company}>{exp.company}</p>
                  <p className={styles.expDesc}>{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
