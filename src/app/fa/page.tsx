import type { Metadata } from "next";
import Farsi from "@/templates/Farsi/Farsi";

export const metadata: Metadata = {
  title: "رزومه رضا نیک‌آفرین | توسعه‌دهنده فرانت‌اند",

  description:
    "رزومه حرفه‌ای رضا نیک‌آفرین، توسعه‌دهنده فرانت‌اند با تخصص در React، Next.js، TypeScript و طراحی و توسعه وب‌سایت‌های مدرن و واکنش‌گرا.",


  alternates: {
    canonical: "/fa/",
    languages: {
      "fa-IR": "/fa/",
      "en-US": "/en/",
      "x-default": "/",
    },
  },

  openGraph: {
    type: "profile",
    locale: "fa_IR",
    title: "رزومه رضا نیک‌آفرین | توسعه‌دهنده فرانت‌اند",
    description:
      "معرفی مهارت‌ها، سوابق کاری و پروژه‌های رضا نیک‌آفرین، توسعه‌دهنده React و Next.js.",
    url: "/fa/",
    siteName: "رزومه رضا نیک‌آفرین",
  },
};

export default function FarsiResumePage() {
  return <Farsi />;
}
