import type { Metadata } from "next";
import styles from "./page.module.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Reza Nikafarin | Frontend Developer Resume",
  description:
    "Explore the professional resume of Reza Nikafarin, including skills, work experience and projects in frontend development with React, Next.js and TypeScript.",

  alternates: {
    canonical: "/",
    languages: {
      "fa-IR": "/fa/",
      "en-US": "/en/",
      "x-default": "/",
    },
  },

  openGraph: {
    title: "Reza Nikafarin | Frontend Developer Resume",
    description:
      "Explore the skills, professional experience and projects of Reza Nikafarin, a Frontend Developer specializing in React and Next.js.",
    url: "/",
    locale: "en_US",
    type: "website",
  },
};

export default function Home() {
  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.logo}>RN.</span>
          <span className={styles.headerText}>PERSONAL RESUME</span>
        </header>

        <section className={styles.content}>
          <span className={styles.eyebrow}>PROFESSIONAL PROFILE</span>

          <h1>Reza Nikafarin</h1>

          <h2>Frontend Developer | React & Next.js</h2>

          <p className={styles.description}>
            Frontend Developer specializing in React, Next.js and TypeScript,
            building modern, responsive and user-friendly web experiences.
          </p>

          <div className={styles.languageTitle}>Select Your Language</div>

          <div className={styles.languageOptions}>
            <Link href="/fa" className={styles.languageCard}>
              <span className={styles.languageCode}>FA</span>
              <span className={styles.languageName}>فارسی</span>
              <span className={styles.languageDescription}>
                مشاهده رزومه فارسی
              </span>
              <span className={styles.arrow}>←</span>
            </Link>

            <Link href="/en" className={styles.languageCard}>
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
