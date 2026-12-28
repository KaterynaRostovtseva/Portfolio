import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { useLang } from "../context/LanguageContext";
import { useTranslations } from "../hooks/useTranslations";

const projects = [
  {
    title: { ua: "Комерційні клієнтські проєкти (CMS і вебзастосунки)", en: "Commercial Client Projects (CMS & Web Apps)" },
    description: {
      ua: "Фриланс / оплачені клієнтські проєкти, Web studio A. Boyko, жовтень 2025 – лютий 2026. Кілька оплачених вебзастосунків і маркетингових сайтів. React, TypeScript, React Router v7 (Remix), Contentful. Репозиторії закриті під NDA.",
      en: "Freelance / paid client projects, Web studio A. Boyko, Oct 2025 – Feb 2026. Multiple paid web applications and marketing websites. React, TypeScript, React Router v7 (Remix), Contentful. Repositories are private under NDA.",
    },
    tech: ["React", "TypeScript", "React Router", "Remix", "Contentful", "REST API"],
    links: [],
  },
  {
    title: { ua: "CRM автошколи", en: "Driving School CRM" },
    description: {
      ua: "Командний продуктовий проєкт Team Challenge, серпень 2026 – грудень 2026. Єдина фронтенд-розробниця. Екрани для учнів, адміністраторів, викладачів теорії та інструкторів. Розклад, запис на практику, теорія онлайн і тести.",
      en: "Team Product Project for Team Challenge, Aug 2026 – Dec 2026. Sole frontend developer. Screens for students, administrators, theory teachers, and instructors. Schedules, practical-lesson booking, online theory, and tests.",
    },
    tech: ["React", "TypeScript", "Redux Toolkit", "RTK Query", "Ant Design", "Vitest"],
    links: [
      { href: "https://stage-drive-frontend-test-910081714151.us-central1.run.app/login", label: { ua: "Відкрити сайт", en: "Open site" } },
      { href: "https://github.com/stage-drive/stage-drive-frontend", label: { ua: "Код на GitHub", en: "GitHub code" } },
    ],
  },
  {
    title: { ua: "Wearly Shop", en: "Wearly Shop" },
    description: {
      ua: "Командний продуктовий проєкт Team Challenge, березень 2026 – листопад 2026. Єдина фронтенд-розробниця. Магазин одягу: каталог, кабінет, промокоди й адмінка. Архітектура Feature-Sliced Design.",
      en: "Team Product Project for Team Challenge, Mar 2026 – Nov 2026. Sole frontend developer. Clothing store with a catalog, account, promo codes, and an admin panel. Feature-Sliced Design.",
    },
    tech: ["Next.js", "React", "TypeScript", "Redux Toolkit", "RTK Query", "REST API", "Feature-Sliced Design"],
    image: "/images/wearly-shop-store.png",
    imagePosition: "top" as const,
    links: [{ href: "https://onwearly.pp.ua/", label: { ua: "Відкрити сайт", en: "Open site" } }],
  },
  {
    title: { ua: "Coffeelane", en: "Coffeelane" },
    description: {
      ua: "Командний продуктовий проєкт, травень 2025 – лютий 2026. Єдина фронтенд-розробниця. Магазин кави: каталог, кошик, оформлення замовлення, авторизація й адмінка.",
      en: "Team Product Project, May 2025 – Feb 2026. Sole frontend developer. Coffee store with a catalog, cart, checkout, authentication, and an admin area.",
    },
    tech: ["React", "Redux Toolkit", "Material UI", "REST API", "Axios", "Vite"],
    image: "/images/Coffee page.png",
    links: [
      { href: "https://coffelane.vercel.app/", label: { ua: "Відкрити сайт", en: "Open site" } },
      { href: "https://github.com/KaterynaRostovtseva/Coffelane-e-commerce", label: { ua: "Код на GitHub", en: "GitHub code" } },
    ],
  },
  {
    title: { ua: "Cursor workflow", en: "Cursor workflow" },
    description: {
      ua: "Публічні правила для Cursor, грудень 2026. Перевірка змін винесена в окрему функцію і закрита тестом на Vitest.",
      en: "Public Cursor rules, December 2026. The review check is a plain function, covered by Vitest.",
    },
    tech: ["React", "TypeScript", "Vite", "Vitest"],
    links: [{ href: "https://github.com/KaterynaRostovtseva/cursor-workflow", label: { ua: "Код на GitHub", en: "GitHub code" } }],
  },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, staggerChildren: 0.2 },
  },
};

export default function Projects() {
  const { lang, setLang } = useLang();
  const t = useTranslations(lang);

  return (
    <section className="section-default">
      <motion.h2 className="heading-section mb-4" initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        {t.projects_title}
      </motion.h2>

      <motion.p className="max-w-2xl mx-auto mb-12 text-default" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }}>
        {t.projects_subtitle}
      </motion.p>

      <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        {projects.map((project, i) => (
          <motion.div key={i} variants={sectionVariants} whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 200 }}>
            <ProjectCard
              title={project.title[lang]}
              description={project.description[lang]}
              tech={project.tech}
              image={project.image}
              imagePosition={"imagePosition" in project ? project.imagePosition : "center"}
              links={(project.links ?? []).map((item) => ({ href: item.href, label: item.label[lang] }))}
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}


