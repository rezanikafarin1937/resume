
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.logo}>RN.</span>
          <span className={styles.headerText}>PERSONAL RESUME</span>
        </header>

        <section className={styles.content}>
          <span className={styles.eyebrow}>
            PROFESSIONAL PROFILE
          </span>

          <h1>Reza Nikafarin</h1>

          <h2>Frontend Developer</h2>

          <p className={styles.description}>
            Building modern, responsive and user-friendly
            web experiences with React and Next.js.
          </p>

          <div className={styles.languageTitle}>
            Select Your Language
          </div>

          <div className={styles.languageOptions}>
            <Link href="/resume/fa" className={styles.languageCard}>
              <span className={styles.languageCode}>FA</span>
              <span className={styles.languageName}>فارسی</span>
              <span className={styles.languageDescription}>
                مشاهده رزومه فارسی
              </span>
              <span className={styles.arrow}>←</span>
            </Link>

            <Link href="/resume/en" className={styles.languageCard}>
              <span className={styles.languageCode}>EN</span>
              <span className={styles.languageName}>English</span>
              <span className={styles.languageDescription}>
                View English Resume
              </span>
              <span className={styles.arrow}>→</span>
            </Link>
          </div>
        </section>

        <footer className={styles.footer}>
          <span>© 2026 Reza Nikafarin</span>
          <span>Designed with attention to detail</span>
        </footer>
      </div>
    </main>
  );
}

