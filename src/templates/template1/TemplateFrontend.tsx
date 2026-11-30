
"use client";

import { useRef } from "react";
import styles from "./template1.module.scss";
import Progressbar from "@/components/progressbar/Progressbar";
import html2pdf from "html2pdf.js";

const skills = [
  { title: "HTML, CSS", full: 95 },
  { title: "Sass, BEM", full: 95 },
  { title: "Tailwind CSS", full: 85 },
  { title: "JavaScript", full: 90 },
  { title: "TypeScript", full: 80 },
  { title: "React.js", full: 90 },
  { title: "Next.js", full: 85 },
  { title: "Node.js", full: 40 },
  { title: "Express, NestJS", full: 5 },
  { title: "React Native", full: 15 },
];

const tools = [
  { title: "Jest", full: 20 },
  { title: "Vite", full: 100 },
  { title: "React Query", full: 0 },
  { title: "Git", full: 85 },
  { title: "Figma", full: 50 },
  { title: "REST API", full: 100 },
  { title: "npm", full: 100 },
  { title: "JSON Server", full: 100 },
];

const TemplateFrontend = () => {
  const tagRef = useRef<HTMLDivElement | null>(null);

  const getPdf = async () => {
    const element = tagRef.current;

    if (!element) return;

    try {
      // Wait for fonts
      await document.fonts.ready;

      // Wait for images
      const images = Array.from(element.querySelectorAll("img"));

      await Promise.all(
        images.map((img) => {
          if (img.complete) {
            return Promise.resolve();
          }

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
    } catch (error) {
      console.error("PDF generation failed:", error);
      alert("Unable to generate PDF. Please try again.");
    }
  };

  return (
    <>
      <div className={styles.page}>
        <button
          type="button"
          className={styles.downloadButton}
          onClick={getPdf}
        >
          Download PDF
        </button>

        <div className={styles.box} ref={tagRef}>
          {/* Header */}
          <div className={styles.box__header}>
            <div className={styles.box__avatar}>
              <img
                src="/resume/images/image.jpg"
                alt="Reza Nikafarin"
              />
            </div>

            <div className={styles.box__present}>
              <div className={styles.box__title}>
                <h1>Reza Nikafarin</h1>
                <h2>Front End Developer</h2>
              </div>

              <div className={styles.box__contact}>
                <div>
                  <span className={styles.box__email}>Mobile: </span>
                  09186936959
                </div>

                <div>
                  <span className={styles.box__email}>Email: </span>
                  rezanikafarin100@gmail.com
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className={styles.box__body}>
            {/* Skills */}
            <div className={styles.box__skills}>
              <i>
                <a
                  href="https://rezanikafarin1937.github.io/poyapage"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ width: "100%" }}
                >
                  Reza Nikafarin Portfolio
                </a>
              </i>

              <div className="space-big" />

              <i className="title-bold">Skills</i>
              <hr />
              <br />

              {skills.map((skill) => (
                <div key={skill.title}>
                  <i className={styles.box__skills__skill}>
                    {skill.title}
                  </i>
                  <Progressbar full={skill.full} />
                </div>
              ))}

              <br />

              <i className="title-bold">Tools</i>
              <hr />

              {tools.map((tool) => (
                <div key={tool.title}>
                  <i className={styles.box__skills__skill}>
                    {tool.title}
                  </i>
                  <Progressbar full={tool.full} />
                </div>
              ))}
            </div>

            {/* Profile and Experience */}
            <div className={styles.box__profile}>
              <div className="title-bold">Profile</div>
              <div className="space" />

              <p>
                Highly accomplished and user-focused Front-end Developer
                adept in collaborating with UX and design teams to plan
                the technical writing and execution of functional
                specifications for websites and applications. Experienced
                in building multi-platform websites using Responsive Web
                Design/RWD.
              </p>

              <div className="space-big" />

              <div className="title-bold">Work Experience</div>
              <br />

              <div className="title">
                Frontend Developer — Roshan Kavan, Arak, Iran
                September 2018 – December 2019
              </div>

              <p>
                Worked as a Frontend Developer at Roshan Kavan, using
                Vue.js to develop web projects and gaining practical
                experience in frontend development.
              </p>

              <br />

              <div className="title">
                Frontend Developer — Basalam, Qom, Iran
                December 2019 – April 2021
              </div>

              <p>
                Worked as a Frontend Developer at Basalam, using Vue.js
                to develop web applications and gaining valuable
                professional experience in frontend development.
              </p>

              <br />

              <div className="title">
                Freelance Frontend Developer April 2021 – Present
              </div>

              <p>
                Working as a freelance Frontend Developer, using React
                and Next.js to develop web applications and responsive
                user interfaces, and delivering a variety of projects
                for clients.
              </p>

              <div className="space-big" />

              <div className="title-bold">
                Front-end Developer Responsibilities
              </div>

              <div className="title">Senior Front-end Developer</div>

              <div className={styles.box__contact}>
                August 2015 – Present
              </div>

              <ul className={styles.box__contact}>
                <li>
                  Design, develop, test and deploy design features in a
                  timely manner.
                </li>
                <li>
                  Continually work to ensure the user experience
                  determines design choices.
                </li>
                <li>
                  Work to achieve a balance between functional and
                  aesthetic designs.
                </li>
                <li>
                  Maintain brand consistency throughout the design
                  process.
                </li>
                <li>Apply engineering best practices.</li>
                <li>
                  Work to solve complex challenges with modern web
                  application development processes.
                </li>
                <li>
                  Create wireframes to illustrate advanced solutions
                  for applications.
                </li>
              </ul>

              <div className="space-big" />

              <div className="title">Education</div>

              <div className={styles.box__contact}>
                09/2008 - 05/2012, Bachelor of Science in Computer
                Science, University of Central Florida, Orlando
              </div>

              <div className="space-big" />

              <div className="title">Languages</div>

              <div className={styles.box__contact}>English</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TemplateFrontend;





// "use client"
// import { useRef } from "react";
// import styles from "./template1.module.scss";
// import Progressbar from "@/components/progressbar/Progressbar";
// import html2pdf from "html2pdf.js";

// const templateFrontend = () => {
//   const skills = [
//     { title: "Html,Css", full: 95 },
//     { title: "Sass,BEM", full: 95 },
//     { title: "TailwindCss", full: 85 },
//     { title: "javaScript", full: 90 },
//     { title: "Typescript", full: 80 },
//     { title: "React.js", full: 90 },
//     { title: "Next.js", full: 85 },
//     { title: "Node.js", full: 40 },
//     { title: "Express,Nest", full: 5 },
//     { title: "ReactNative", full: 15 },
    
//   ];
//   const tools = [
//     { title: "Jest", full: 20 },
//     { title: "Vit", full: 100 },
//     { title: "ReactQuery", full: 0 },
//     { title: "Git", full: 85 },
//     { title: "Figma", full: 50 },
//     { title: "REST API", full: 100 },
//     { title: "npm", full: 100 },
//     { title: "json-server", full: 100 },
//   ];

//   const getPdf = () =>{
//    html2pdf()
//     .from(tagRef.current)
//     .save("invoice.pdf");

// }

//   const tagRef = useRef<HTMLElement | null>(null);



//   return (
//     <>
//     <div className={styles.box} ref={tagRef}>
//       <div className={styles.box__header}>
//         <div className={styles.box__avatar}>
//           <img src="../../../images/image.jpg" alt="" />
//         </div>
//         <div className={styles.box__present}>
//           <div className={styles.box__title}>
//             <h1>Reza Nikafarin</h1>
//             <h2>Front End Developer</h2>
//           </div>
//           <div className={styles.box__contact}>
//             <div>
//               <span className={styles.box__email}>mobile : </span> 09186936959
//             </div>
//             <div>
//               <span className={styles.box__email}>email : </span>{" "}
//               rezanikafarin100@gmail.com
//             </div>
//             {/* <a href="https://github.com/rezanikafarin1937">github</a> */}
//           </div>
//         </div>
//       </div>
//       <div className={styles.box__body}>
//         <div className={styles.box__skills}>
//           <i>
//             <a href="#" style={{ width: "100%" }}>
//               Reza Nikafarin Portfolio
//             </a>
//           </i>
//           <div className="space-big"></div>

//           <i className="title-bold">Skills</i>
//           <hr />
//           <br />
//           {skills.map((skill, index) => (
//             <div key={index}>
//               <i className={styles.box__skills__skill}>{skill.title}</i>
//               <Progressbar full={skill.full} />
//             </div>
//           ))}
//           <br />

//           <i className="title-bold">Tools</i>
//           <hr />
//           {tools.map((tool, index) => (
//             <div key={index}>
//               <i className={styles.box__skills__skill}>{tool.title}</i>
//               <Progressbar full={tool.full} />
//             </div>
//           ))}
//         </div>
//         <div className={styles.box__profile}>
//           <div className="title-bold">Profile</div>
//           <div className="space"></div>
//           <p>
//             Highly accomplished and user-focused Front-end Developer adept in
//             collaborating with UX and design teams to plan the technical writing
//             and execution of functional specifications for websites and
//             applications. Experienced in building multi-platform websites using
//             Responsive Web Design/RWD.
//           </p>
//           <div className="space-big"></div>
//           <div className="title-bold">Work Experience</div>
//           <br />
//           <div className="title">
//             Frontend Developer — Roshan Kavan, Arak, Iran September 2018 –
//             December 2019
//           </div>
//           <p>
//             Worked as a Frontend Developer at Roshan Kavan, using Vue.js to
//             develop web projects and gaining practical experience in frontend
//             development.
//           </p>
//           <br />
//           <div className="title">
//             Frontend Developer — Basalam, Qom, Iran December 2019 – April 2021
//           </div>
//           <p>
//             Worked as a Frontend Developer at Basalam, using Vue.js to develop
//             web applications and gaining valuable professional experience in
//             frontend development.
//           </p>
//           <br />
//           <div className="title">
//             Freelance Frontend Developer April 2021 – Present
//           </div>
//           <p>
//             Working as a freelance Frontend Developer, using React and Next.js
//             to develop web applications and responsive user interfaces, and
//             delivering a variety of projects for clients.
//           </p>

//           <div className="space-big"></div>
//           <div className="title-bold">
//             Front-end Developer resume examples & templates
//           </div>
//           <div className="title">Senior Front-end Developer</div>
//           <div className={styles.box__contact}>Agust 2015 - present</div>
//           <ul className={styles.box__contact}>
//             <li>
//               Design, develop, test and deploy design features in a timely
//               manner.
//             </li>
//             <li>
//               Continually work to ensure the user experience determines design
//               choices.
//             </li>
//             <li>
//               Work to achieve a balance between functional and aesthetic
//               designs.
//             </li>
//             <li>Maintain brand consistency throughout the design process. </li>
//             <li>Apply engineering best practices. </li>
//             <li>
//               Work to solve complex challenges with the utilization of modern
//               web application development processes and standard
//               methodologies.{" "}
//             </li>
//             <li>
//               Create wireframes to illustrate advanced solutions for
//               applications.{" "}
//             </li>
//           </ul>
//           <div className="space-big"></div>
//           <div className="title">Senior Front-end Developer</div>
//           <div className={styles.box__contact}>Agust 2015 - present</div>
//           <ul className={styles.box__contact}>
//             <li>
//               Design, develop, test and deploy design features in a timely
//               manner.
//             </li>
//             <li>
//               Continually work to ensure the user experience determines design
//               choices.
//             </li>
//             <li>
//               Work to achieve a balance between functional and aesthetic
//               designs.
//             </li>
//             <li>Maintain brand consistency throughout the design process. </li>
//             <li>Apply engineering best practices. </li>
//             <li>
//               Work to solve complex challenges with the utilization of modern
//               web application development processes and standard
//               methodologies.{" "}
//             </li>
//             <li>
//               Create wireframes to illustrate advanced solutions for
//               applications.{" "}
//             </li>
//           </ul>

//           <div className="title">Education</div>
//           <div className={styles.box__contact}>
//             09/2008 - 05/2012, Bachelor of Science in Computer Science,
//             University of Central Florida, Orlando
//           </div>
//           <div className="space-big"></div>
//           <div className="title">Languages</div>
//           <div className={styles.box__contact}>English</div>
//         </div>
//       </div>
//     </div>
//     <br />
//     <button onClick={getPdf}>download pdf</button>
//     </>
//   );
// };

// export default templateFrontend;
