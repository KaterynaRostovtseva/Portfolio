import { motion } from "framer-motion";
import { useLang } from "../context/LanguageContext";
import { useTranslations } from "../hooks/useTranslations";

const recommendations = [
  {
    name: "Mila-Valeri Dilendorf",
    role: "Project Manager, MultiWork",
    quote:
      "Хочу поділитись рекомендацією щодо Катерини, з якою ми працювали над IT-проектом MultiWork, веб-платформою та мобільним застосунком. На той момент я виконувала роль Project Manager у команді. Катерина працювала frontend-розробницею та швидко продемонструвала високий рівень залученості в процеси. Вона відповідально ставилась до задач, чітко планувала свою роботу, дотримувалась дедлайнів і доводила кожну задачу до повного завершення. Окремо хочу відзначити її здатність підтримувати команду. Катерина допомагала колегам розбиратись зі складними питаннями, пояснювала технічні моменти та включалась в опрацювання нетипових ситуацій. Вона працювала стабільно навіть у напружені періоди та зберігала фокус на результаті. Для мене як для менеджера було важливо, що на Катерину можна було розраховувати без додаткового контролю. Вона демонструвала зрілий підхід до роботи, внутрішню дисципліну та відповідальність за спільний результат команди. Рекомендую Катерину як сильну та надійну спеціалістку, яка здатна ефективно працювати в команді та брати відповідальність за результат.",
  },
  {
    name: "Hlib Tkach",
    role: "Project Manager",
    quote:
      "I had the pleasure of working with Kateryna on a recent project and highly recommend her as a skilled and detail-oriented developer. She consistently provided clear insights and took full ownership of her work—whenever a complex challenge arose, she was proactive in researching and mastering the subject. Kateryna is a fantastic collaborator, and I would welcome the opportunity to work with her again in the future.",
  },
  {
    name: "Nataliia Kolchuk",
    role: "Junior Python Software Engineer, CHI Software",
    quote:
      "I had the pleasure of working with Katerina Rostovtseva on a Team Challenge project for an online coffee shop. She built a clean, responsive frontend with a great user experience for both the client side and admin panel. Katerina is professional, detail-oriented, and collaborated seamlessly with the backend team. I highly recommend her as a skilled Frontend Developer and reliable team player.",
  },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, staggerChildren: 0.15 },
  },
};

export default function Recommendations() {
  const { lang } = useLang();
  const t = useTranslations(lang);

  return (
    <section className="section-default">
      <motion.h2
        className="heading-section mb-4"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {t.recommendations_title}
      </motion.h2>

      <motion.p
        className="max-w-2xl mx-auto mb-12 text-default"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        {t.recommendations_subtitle}
      </motion.p>

      <motion.div
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto w-full"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {recommendations.map((item) => (
          <motion.blockquote
            key={item.name}
            variants={sectionVariants}
            className="flex flex-col h-full bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-left"
          >
            <p className="text-default mb-6 flex-1">“{item.quote}”</p>
            <footer>
              <p className="font-semibold text-blue-600">{item.name}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{item.role}</p>
            </footer>
          </motion.blockquote>
        ))}
      </motion.div>

      <motion.a
        href="https://www.linkedin.com/in/kateryna-rostovtseva-frontend/details/recommendations/"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-outline mt-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        {t.recommendations_linkedin}
      </motion.a>
    </section>
  );
}
