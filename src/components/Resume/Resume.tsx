
"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./resume.module.scss";

// آیکون‌های SVG مستقل از کتابخانه
type IconName =
  | "code"
  | "download"
  | "linkedin"
  | "github"
  | "mail"
  | "phone"
  | "map"
  | "briefcase"
  | "graduation"
  | "external"
  | "monitor"
  | "layers"
  | "sparkles";

function Icon({
  name,
  size = 20,
}: {
  name: IconName;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "github":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 2.13 3.36 1.53.1-.74.4-1.24.72-1.53-2.48-.28-5.08-1.24-5.08-5.5 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.95 0 0 .95-.3 3.05 1.14a10.6 10.6 0 0 1 5.56 0c2.1-1.43 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.16 1.77 1.16 2.99 0 4.27-2.61 5.21-5.1 5.49.4.35.76 1.02.76 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
        </svg>
      );

    case "linkedin":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.97H4.96V9.4h2.97v9.57ZM6.44 8.09a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.6 10.88h-2.97v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.76V9.4h2.85v1.31h.04c.4-.75 1.37-1.55 2.82-1.55 3.01 0 3.57 1.98 3.57 4.56v5.25Z" />
        </svg>
      );

    case "code":
      return (
        <svg {...common}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
        </svg>
      );

    case "download":
      return (
        <svg {...common}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      );

    case "mail":
      return (
        <svg {...common}>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <polyline points="22 6 12 13 2 6" />
        </svg>
      );

    case "phone":
      return (
        <svg {...common}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92Z" />
        </svg>
      );

    case "map":
      return (
        <svg {...common}>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );

    case "briefcase":
      return (
        <svg {...common}>
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      );

    case "graduation":
      return (
        <svg {...common}>
          <path d="m22 10-10 5L2 10l10-5 10 5Z" />
          <path d="M6 12v5c3.5 3 8.5 3 12 0v-5" />
          <path d="M22 10v6" />
        </svg>
      );

    case "external":
      return (
        <svg {...common}>
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        </svg>
      );

    case "monitor":
      return (
        <svg {...common}>
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <path d="M8 21h8M12 17v4" />
        </svg>
      );

    case "layers":
      return (
        <svg {...common}>
          <path d="m12 2 10 5-10 5L2 7l10-5Z" />
          <path d="m2 12 10 5 10-5" />
          <path d="m2 17 10 5 10-5" />
        </svg>
      );

    case "sparkles":
      return (
        <svg {...common}>
          <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
          <path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z" />
        </svg>
      );

    default:
      return null;
  }
}

// آدرس عکس خودت را اینجا قرار بده
const profileImage = "/images/your-photo.jpg";

// اطلاعات شخصی
const profile = {
  name: "رضا نیک‌آفرین",
  englishName: "Reza Nikafarin",
  job: "توسعه‌دهنده فرانت‌اند",
  location: "ایران",
  email: "your-email@example.com",
  phone: "09xxxxxxxxx",
  github: "https://github.com/your-username",
  linkedin: "https://linkedin.com/in/your-profile",
  resumeFile: "/files/resume.pdf",
};

// خلاصه حرفه‌ای
const summary =
  "توسعه‌دهنده فرانت‌اند علاقه‌مند به طراحی و پیاده‌سازی رابط‌های کاربری مدرن، واکنش‌گرا و کاربرپسند. تمرکز بر توسعه وب‌سایت با React و Next.js، رعایت اصول کدنویسی تمیز و ساخت تجربه کاربری مناسب.";

// مهارت‌ها
const skillGroups: {
  title: string;
  icon: IconName;
  skills: string[];
}[] = [
  {
    title: "ساختار و طراحی رابط کاربری",
    icon: "monitor",
    skills: ["HTML5", "CSS3", "BEM", "Responsive Design"],
  },
  {
    title: "استایل‌دهی و طراحی",
    icon: "layers",
    skills: ["Sass / SCSS", "Tailwind CSS"],
  },
  {
    title: "برنامه‌نویسی و توسعه",
    icon: "code",
    skills: ["JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    title: "ابزارها و مدیریت کد",
    icon: "briefcase",
    skills: ["Git", "GitHub"],
  },
];

// پروژه‌ها
const projects: {
  title: string;
  description: string;
  technologies: string[];
  link: string;
}[] = [];

// سوابق کاری
const experiences: {
  title: string;
  company: string;
  period: string;
  description: string;
}[] = [];

// تحصیلات
const education: {
  degree: string;
  institute: string;
  period: string;
}[] = [];

export default function Resume() {
  return (
    <main className={styles.resume} dir="rtl">
      <div className={styles.bgGlow} />

      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <Link href="/" className={styles.brand}>
            <span className={styles.brandIcon}>
              <Icon name="code" size={23} />
            </span>

            <span className={styles.brandText}>
              <strong>PoyaPage</strong>
              <small>Frontend Development</small>
            </span>
          </Link>

          <a
            href={profile.resumeFile}
            download
            className={styles.downloadButton}
          >
            <Icon name="download" size={17} />
            دریافت رزومه
          </a>
        </header>

        {/* Profile */}
        <section className={styles.profile}>
          <div className={styles.profileInfo}>
            <span className={styles.eyebrow}>
              <Icon name="sparkles" size={15} />
              درباره من
            </span>

            <h1>{profile.name}</h1>

            <h2>{profile.job}</h2>

            <p className={styles.summary}>{summary}</p>

            <div className={styles.profileDetails}>
              <span>
                <Icon name="map" size={16} />
                {profile.location}
              </span>

              <a href={`mailto:${profile.email}`}>
                <Icon name="mail" size={16} />
                {profile.email}
              </a>
            </div>

            <div className={styles.socials}>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Icon name="github" size={19} />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Icon name="linkedin" size={19} />
              </a>

              <a href={`tel:${profile.phone}`} aria-label="Phone">
                <Icon name="phone" size={19} />
              </a>
            </div>
          </div>

          <div className={styles.profileImageWrapper}>
            <div className={styles.imageFrame}>
              <Image
                src={profileImage}
                alt={`تصویر ${profile.name}`}
                width={280}
                height={340}
                priority
                className={styles.profileImage}
              />
            </div>

            <span className={styles.imageDecoration}>
              <Icon name="code" size={24} />
            </span>
          </div>
        </section>

        {/* Skills */}
        <section className={styles.section}>
          <div className={styles.sectionHeading}>
            <div>
              <span className={styles.sectionLabel}>WHAT I KNOW</span>
              <h2>مهارت‌های فنی</h2>
            </div>

            <span className={styles.sectionIcon}>
              <Icon name="code" size={22} />
            </span>
          </div>

          <div className={styles.skillsGrid}>
            {skillGroups.map((group) => (
              <article className={styles.skillCard} key={group.title}>
                <div className={styles.skillTitle}>
                  <span>
                    <Icon name={group.icon} size={21} />
                  </span>

                  <h3>{group.title}</h3>
                </div>

                <div className={styles.skillList}>
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        {projects.length > 0 && (
          <section className={styles.section}>
            <div className={styles.sectionHeading}>
              <div>
                <span className={styles.sectionLabel}>MY WORK</span>
                <h2>نمونه‌کارها</h2>
              </div>

              <span className={styles.sectionIcon}>
                <Icon name="monitor" size={22} />
              </span>
            </div>

            <div className={styles.projectsGrid}>
              {projects.map((project) => (
                <article
                  className={styles.projectCard}
                  key={project.title}
                >
                  <div className={styles.projectTop}>
                    <h3>{project.title}</h3>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`مشاهده ${project.title}`}
                    >
                      <Icon name="external" size={18} />
                    </a>
                  </div>

                  <p>{project.description}</p>

                  <div className={styles.projectTech}>
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <section className={styles.section}>
            <div className={styles.sectionHeading}>
              <div>
                <span className={styles.sectionLabel}>EXPERIENCE</span>
                <h2>سوابق کاری</h2>
              </div>

              <span className={styles.sectionIcon}>
                <Icon name="briefcase" size={22} />
              </span>
            </div>

            <div className={styles.timeline}>
              {experiences.map((item, index) => (
                <article
                  className={styles.timelineItem}
                  key={`${item.company}-${index}`}
                >
                  <span className={styles.timelineDot} />

                  <div>
                    <h3>{item.title}</h3>
                    <strong>{item.company}</strong>
                    <small>{item.period}</small>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section className={styles.section}>
            <div className={styles.sectionHeading}>
              <div>
                <span className={styles.sectionLabel}>EDUCATION</span>
                <h2>تحصیلات</h2>
              </div>

              <span className={styles.sectionIcon}>
                <Icon name="graduation" size={22} />
              </span>
            </div>

            <div className={styles.educationGrid}>
              {education.map((item, index) => (
                <article
                  className={styles.educationCard}
                  key={`${item.institute}-${index}`}
                >
                  <Icon name="graduation" size={22} />
                  <h3>{item.degree}</h3>
                  <p>{item.institute}</p>
                  <small>{item.period}</small>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Contact */}
        <section className={styles.contact}>
          <div>
            <span>LET'S WORK TOGETHER</span>
            <h2>آماده همکاری و خلق ایده‌های جدید هستم</h2>
            <p>
              برای شروع همکاری یا گفتگو درباره پروژه‌ها،
              خوشحال می‌شوم با من در ارتباط باشید.
            </p>
          </div>

          <a
            href={`mailto:${profile.email}`}
            className={styles.contactButton}
          >
            <Icon name="mail" size={18} />
            ارتباط با من
          </a>
        </section>

        {/* Footer */}
        <footer className={styles.footer}>
          <span>© {new Date().getFullYear()} PoyaPage</span>
          <span>طراحی و توسعه توسط {profile.name}</span>
        </footer>
      </div>
    </main>
  );
}
