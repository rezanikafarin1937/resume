"use client";

import { useRef } from "react";
import styles from "./farsi.module.scss";
import html2pdf from "html2pdf.js";

const skills = [
  "HTML و CSS",
  "Sass و BEM",
  "Tailwind CSS",
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Express و NestJS",
  "React Native",
];

const tools = [
  "Jest",
  "Vite",
  "React Query",
  "Git",
  "Figma",
  "REST API",
  "npm",
  "JSON Server",
];

const experiences = [
  {
    title: "توسعه‌دهنده فرانت‌اند | فریلنسر",
    company: "فعالیت مستقل",
    location: "دورکاری",
    date: "فروردین ۱۴۰۰ تا کنون",
    description:
      "طراحی و توسعه رابط‌های کاربری واکنش‌گرا با استفاده از React و Next.js، پیاده‌سازی کامپوننت‌های قابل استفاده مجدد و اتصال به API.",
  },
  {
    title: "توسعه‌دهنده فرانت‌اند",
    company: "باسلام",
    location: "قم، ایران",
    date: "آذر ۱۳۹۸ تا فروردین ۱۴۰۰",
    description:
      "مشارکت در توسعه و بهبود رابط کاربری برنامه‌های تحت وب با استفاده از Vue.js و پیاده‌سازی امکانات مورد نیاز محصولات.",
  },
  {
    title: "توسعه‌دهنده فرانت‌اند",
    company: "روشان کاوان",
    location: "اراک، ایران",
    date: "شهریور ۱۳۹۷ تا آذر ۱۳۹۸",
    description:
      "طراحی و پیاده‌سازی صفحات وب و توسعه رابط کاربری پروژه‌ها با استفاده از Vue.js.",
  },
];

export default function TemplateFrontend() {
  const resumeRef = useRef<HTMLDivElement>(null);


const getPdf = async () => {
  const element = resumeRef.current;
  if (!element) return;

  // انتظار برای بارگذاری فونت وزیر
  await document.fonts.load('400 12px "Vazirmatn"');
  await document.fonts.load('700 12px "Vazirmatn"');
  await document.fonts.ready;

  const options = {
    margin: 0,
    filename: "Reza-Nikafarin-Resume-FA.pdf",
    image: {
      type: "jpeg",
      quality: 0.98,
    },
    html2canvas: {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
    },
    jsPDF: {
      unit: "mm",
      format: "a4",
      orientation: "portrait",
    },
    pagebreak: {
      mode: ["css", "legacy"],
    },
  };

  await html2pdf().set(options).from(element).save();
};




  return (
    <div className={styles.page} dir="rtl">
      <button className={styles.downloadButton} onClick={getPdf}>
        دریافت رزومه PDF
      </button>

      <div className={styles.resume} ref={resumeRef} dir="rtl" data-resume>
        <aside className={styles.sidebar}>
          <div className={styles.avatarWrapper}>
            <img
              src="/images/image.jpg"
              alt="رضا نیک‌آفرین"
              className={styles.avatar}
            />

            <a
              href="https://rezanikafarin1937.github.io/poyapage"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.portfolioLink}
            >
              مشاهده نمونه‌کارها
            </a>
          </div>

          <section className={styles.sideSection}>
            <h2>اطلاعات تماس</h2>

            <div className={styles.contactItem}>
              <span>تلفن</span>
              <a href="tel:09186936959">۰۹۱۸۶۹۳۶۹۵۹</a>
            </div>

            <div className={styles.contactItem}>
              <span>ایمیل</span>
              <a href="mailto:rezanikafarin100@gmail.com">
                rezanikafarin100@gmail.com
              </a>
            </div>

            <div className={styles.contactItem}>
              <span>گیت‌هاب</span>
              <a
                href="https://github.com/rezanikafarin1937/"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/rezanikafarin1937
              </a>
            </div>
          </section>

          <section className={styles.sideSection}>
            <h2>مهارت‌های تخصصی</h2>

            <ul className={styles.skillList}>
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>

          <section className={styles.sideSection}>
            <h2>ابزارها و فناوری‌ها</h2>

            <ul className={styles.skillList}>
              {tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </section>

          <section className={styles.sideSection}>
            <h2>زبان</h2>
            <p className={styles.language}>انگلیسی</p>
          </section>
        </aside>

        <main className={styles.mainContent}>
          <header className={styles.header}>
            <h1>رضا نیک‌آفرین</h1>
            <h2>توسعه‌دهنده فرانت‌اند</h2>
            <div className={styles.headerLine} />
          </header>

          <section className={styles.mainSection}>
            <h2>درباره من</h2>

            <p className={styles.profileText}>
              توسعه‌دهنده فرانت‌اند با تجربه در طراحی و پیاده‌سازی رابط‌های
              کاربری و برنامه‌های تحت وب. مسلط به React، Next.js، JavaScript و
              TypeScript و دارای سابقه فعالیت در توسعه پروژه‌های مبتنی بر
              Vue.js. علاقه‌مند به نوشتن کد تمیز، معماری قابل نگهداری،
              بهینه‌سازی عملکرد و ایجاد تجربه کاربری مناسب.
            </p>
          </section>

          <section className={styles.mainSection}>
            <h2>سوابق شغلی</h2>

            <div className={styles.experienceList}>
              {experiences.map((item, index) => (
                <article className={styles.experience} key={index}>
                  <div className={styles.experienceHeader}>
                    <h3>{item.title}</h3>
                    <span>{item.date}</span>
                  </div>

                  <div className={styles.company}>
                    {item.company}
                    <span>{item.location}</span>
                  </div>

                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.mainSection}>
            <h2>حوزه‌های تخصصی</h2>

            <ul className={styles.focusList}>
              <li>طراحی و توسعه وب‌سایت‌های واکنش‌گرا</li>
              <li>توسعه کامپوننت‌های قابل استفاده مجدد در React</li>
              <li>پیاده‌سازی برنامه‌های مدرن با Next.js</li>
              <li>اتصال به REST API و مدیریت داده‌ها</li>
              <li>توجه به کیفیت کد، ساختار و عملکرد برنامه</li>
            </ul>
          </section>

          <footer className={styles.footer}>
            <span>رضا نیک‌آفرین</span>
            <span>توسعه‌دهنده فرانت‌اند</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
