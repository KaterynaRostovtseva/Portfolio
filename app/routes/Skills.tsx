import { motion } from "framer-motion";
import { Globe, Layers, MousePointer2, TestTube } from "lucide-react";
import { FaReact, FaHtml5, FaCss3Alt } from "react-icons/fa";
import {
  SiTypescript,
  SiRedux,
  SiReactquery,
  SiAxios,
  SiTestinglibrary,
  SiTailwindcss,
  SiMaterialdesign,
  SiNextdotjs,
  SiReactrouter,
  SiStrapi,
  SiContentful,
  SiVite,
  SiAntdesign,
} from "react-icons/si";
import { useLang } from "../context/LanguageContext";
import { useTranslations } from "../hooks/useTranslations";

const skills = [
  { name: "React", icon: <FaReact className="text-blue-500" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-black dark:text-white" /> },
  { name: "React Router", icon: <SiReactrouter className="text-red-500" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
  { name: "Redux Toolkit", icon: <SiRedux className="text-purple-500" /> },
  { name: "RTK Query", icon: <SiReactquery className="text-red-500" /> },
  { name: "Axios", icon: <SiAxios className="text-purple-600" /> },
  { name: "REST API", icon: <Globe className="text-blue-600" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" /> },
  { name: "Material UI", icon: <SiMaterialdesign className="text-indigo-500" /> },
  { name: "Ant Design", icon: <SiAntdesign className="text-sky-600" /> },
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-400" /> },
  { name: "Strapi", icon: <SiStrapi className="text-indigo-600" /> },
  { name: "Contentful", icon: <SiContentful className="text-sky-600" /> },
  { name: "Vite", icon: <SiVite className="text-purple-600" /> },
  { name: "Feature-Sliced Design", icon: <Layers className="text-blue-600" /> },
  { name: "Vitest", icon: <TestTube className="text-green-600" /> },
  { name: "React Testing Library", icon: <SiTestinglibrary className="text-red-500" /> },
  { name: "Cursor", icon: <MousePointer2 className="text-gray-800 dark:text-gray-100" /> },
];

export default function Skills() {
  const { lang, setLang } = useLang();
  const t = useTranslations(lang);

  return (
    <section className="section-default">
      <motion.h2 className="heading-section mb-4" initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        {t.skills_title}
      </motion.h2>

      <motion.p className="max-w-2xl mx-auto mb-12 text-default" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }}>
        {t.skills_text}
      </motion.p>

      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0, y: 50 },
          visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.05 } }, // Ускорила анимацию появления карточек
        }}
      >
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            className="flex flex-col items-center justify-center p-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition cursor-pointer"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <div className="text-5xl mb-2">{skill.icon}</div>
            <p className="text-gray-700 dark:text-gray-300 font-medium text-center">{skill.name}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

