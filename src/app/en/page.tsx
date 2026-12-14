import type { Metadata } from "next";
import English from "@/templates/English/English";

export const metadata: Metadata = {
  title: "Reza Nikafarin | Frontend Developer Resume",

  description:
    "Professional resume of Reza Nikafarin, Frontend Developer specializing in React, Next.js, TypeScript and modern responsive web development.",


  alternates: {
    canonical: "/en/",
    languages: {
      "fa-IR": "/fa/",
      "en-US": "/en/",
      "x-default": "/",
    },
  },

  openGraph: {
    type: "profile",
    locale: "en_US",
    title: "Reza Nikafarin | Frontend Developer Resume",
    description:
      "Explore the skills, professional experience and projects of Reza Nikafarin, a React and Next.js Frontend Developer.",
    url: "/en/",
    siteName: "Reza Nikafarin Resume",
  },
};

export default function EnglishResumePage() {
  return <English />;
}
