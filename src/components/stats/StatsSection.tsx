import styles from './StatsSection.module.css';

const stats = [
  { value: '5+', label: 'Years Experience' },
  { value: '40+', label: 'Projects Completed' },
  { value: '25+', label: 'Happy Clients' },
  { value: '10k+', label: 'Lines of Code' },
];

export default function StatsSection() {
  return (
    <section id="stats" className={styles.section}>
      <div className={styles.container}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.card}>
            <span className={styles.value}>{stat.value}</span>
            <span className={styles.label}>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
