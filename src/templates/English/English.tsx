
"use client";

import { useRef } from "react";
import styles from "./english.module.scss";
// import html2pdf from "html2pdf.js";

const skills = [
  "HTML5",
  "CSS3",
  "Sass / SCSS",
  "BEM",
  "Tailwind CSS",
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
];

const tools = [
  "Git / GitHub",
  "Vite",
  "REST API",
  "npm",
  "JSON Server",
  "Figma",
  "Jest",
];

const experiences = [
  {
    role: "Freelance Frontend Developer",
    company: "Independent",
    period: "April 2021 – Present",
    description:
      "Developing responsive web applications and modern user interfaces using React and Next.js. Working on independent projects with a focus on clean code, usability, and responsive design.",
  },
  {
    role: "Frontend Developer",
    company: "Basalam — Qom, Iran",
    period: "December 2019 – April 2021",
    description:
      "Developed web applications using Vue.js and collaborated on frontend implementation, gaining professional experience in building user-focused web interfaces.",
  },
  {
    role: "Frontend Developer",
    company: "Roshan Kavan — Arak, Iran",
    period: "September 2018 – December 2019",
    description:
      "Worked on frontend development of web projects using Vue.js and gained practical experience in modern web development.",
  },
];

const TemplateFrontend = () => {
  const resumeRef = useRef<HTMLDivElement | null>(null);

  // const getPdf = async () => {
  //   const element = resumeRef.current;

  //   if (!element) return;

  //   try {
  //     // Wait until fonts are loaded
  //     await document.fonts.ready;

  //     // Wait until all images inside the resume are loaded
  //     const images = Array.from(element.querySelectorAll("img"));

  //     await Promise.all(
  //       images.map((img) => {
  //         if (img.complete) {
  //           return Promise.resolve();
  //         }

  //         return new Promise<void>((resolve) => {
  //           img.onload = () => resolve();
  //           img.onerror = () => resolve();
  //         });
  //       })
  //     );

  //     const options = {
  //       margin: 0,
  //       filename: "Reza-Nikafarin-Resume-EN.pdf",

  //       image: {
  //         type: "jpeg" as const,
  //         quality: 0.98,
  //       },

  //       html2canvas: {
  //         scale: 2,
  //         useCORS: true,
  //         backgroundColor: "#ffffff",
  //         logging: false,
  //       },

  //       jsPDF: {
  //         unit: "mm" as const,
  //         format: "a4" as const,
  //         orientation: "portrait" as const,
  //       },

  //       pagebreak: {
  //         mode: ["css", "legacy"] as const,
  //       },
  //     };

  //     await html2pdf().set(options).from(element).save();
  //   } catch (error) {
  //     console.error("PDF generation failed:", error);
  //     alert("Unable to generate PDF. Please try again.");
  //   }
  // };


const getPdf = async () => {
  const element = resumeRef.current;

  if (!element) return;

  // بارگذاری کتابخانه فقط در مرورگر
  const html2pdf = (await import("html2pdf.js")).default;

  await document.fonts.ready;

  const images = Array.from(element.querySelectorAll("img"));

  await Promise.all(
    images.map((img) => {
      if (img.complete) return Promise.resolve();

      return new Promise<void>((resolve) => {
        img.onload = () => resolve();
        img.onerror = () => resolve();
      });
    })
  );

  const options = {
    margin: 0,
    filename: "Reza-Nikafarin-Resume-EN.pdf",
    image: {
      type: "jpeg" as const,
      quality: 0.98,
    },
    html2canvas: {
      scale: 2,
      useCORS: true,
      backgroundColor: "#ffffff",
      logging: false,
    },
    jsPDF: {
      unit: "mm" as const,
      format: "a4" as const,
      orientation: "portrait" as const,
    },
    pagebreak: {
      mode: ["css", "legacy"] as const,
    },
  };

  await html2pdf().set(options).from(element).save();
};




  return (
    <main className={styles.page}>
      <button
        type="button"
        className={styles.downloadButton}
        onClick={getPdf}
      >
        Download PDF
      </button>
      <br />
      <div className={styles.resume} ref={resumeRef}>
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.avatarWrapper}>
            <img
              // src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/image.jpg`}
              src="/resume/images/image.jpg"
              alt="Reza Nikafarin"
              className={styles.avatar}
            />

            <a
              href="https://rezanikafarin1937.github.io/poyapage"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.portfolioLink}
            >
              View My Portfolio
            </a>
          </div>

          <section className={styles.sidebarSection}>
            <h3>CONTACT</h3>

            <div className={styles.contactItem}>
              <span>PHONE</span>
              <a href="tel:09186936959">09186936959</a>
            </div>

            <div className={styles.contactItem}>
              <span>EMAIL</span>
              <a href="mailto:rezanikafarin100@gmail.com">
                rezanikafarin100@gmail.com
              </a>
            </div>

            <div className={styles.contactItem}>
              <span>GITHUB</span>
              <a
                href="https://github.com/rezanikafarin1937"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Profile
              </a>
            </div>
          </section>

          <section className={styles.sidebarSection}>
            <h3>TECHNICAL SKILLS</h3>

            <div className={styles.tags}>
              {skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </section>

          <section className={styles.sidebarSection}>
            <h3>TOOLS & TECHNOLOGIES</h3>

            <div className={styles.tags}>
              {tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </section>

          <section className={styles.sidebarSection}>
            <h3>LANGUAGE</h3>
            <p className={styles.language}>English</p>
          </section>
        </aside>

        {/* Main Content */}
        <div className={styles.mainContent}>
          <header className={styles.header}>
            <span className={styles.headerLabel}>PROFESSIONAL RESUME</span>

            <h1>
              REZA
              <br />
              <strong>NIKAFARIN</strong>
            </h1>

            <h2>FRONTEND DEVELOPER</h2>

            <div className={styles.headerLine} />
          </header>

          {/* Profile */}
          <section className={styles.section}>
            <div className={styles.sectionHeading}>
              <span>01</span>
              <h3>PROFILE</h3>
            </div>

            <p className={styles.profileText}>
              Frontend Developer with professional experience in building
              responsive web applications and user interfaces. Experienced in
              React, Next.js, JavaScript, and TypeScript, with a background in
              Vue.js development. Focused on clean code, maintainable
              architecture, performance, and creating intuitive user
              experiences.
            </p>
          </section>

          {/* Experience */}
          <section className={styles.section}>
            <div className={styles.sectionHeading}>
              <span>02</span>
              <h3>WORK EXPERIENCE</h3>
            </div>

            <div className={styles.experienceList}>
              {experiences.map((item) => (
                <article className={styles.experience} key={item.company}>
                  <div className={styles.experienceTop}>
                    <div>
                      <h4>{item.role}</h4>
                      <h5>{item.company}</h5>
                    </div>

                    <span className={styles.period}>{item.period}</span>
                  </div>

                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Development Focus */}
          <section className={styles.section}>
            <div className={styles.sectionHeading}>
              <span>03</span>
              <h3>DEVELOPMENT FOCUS</h3>
            </div>

            <ul className={styles.focusList}>
              <li>Responsive and mobile-first web development</li>
              <li>Reusable React components and clean code</li>
              <li>Modern Next.js application development</li>
              <li>REST API integration and frontend architecture</li>
            </ul>
          </section>

          {/* Footer */}
          <footer className={styles.footer}>
            <span>REZA NIKAFARIN</span>
            <span>FRONTEND DEVELOPER</span>
          </footer>
        </div>
      </div>
    </main>
  );
};

export default TemplateFrontend;
