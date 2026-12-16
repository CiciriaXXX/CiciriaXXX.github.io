import { styles } from '../../styles/portfolioStyles';
import { HeroImage } from './HeroImage';

// Opening section with author identity and short bio.
export function HeroSection({ personalInfo }) {
  return (
    <section id="home" className={styles.hero.section}>
      <div className={styles.hero.inner}>
        <HeroImage />
        <div className={styles.hero.copy}>
          <h1 className={styles.hero.title}>{personalInfo.name}</h1>
          <p className={styles.hero.subtitle}>Shichun Xu</p>
          <div className={styles.hero.body}>
            <p>
              <span className={styles.hero.accentText}>Tech Artist and Game Developer</span>
            </p>
            <p className={styles.hero.bodySmall}>
              {personalInfo.bio}
            </p>
            <p className={styles.hero.bodySmall}>{personalInfo.creativeApproach}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
