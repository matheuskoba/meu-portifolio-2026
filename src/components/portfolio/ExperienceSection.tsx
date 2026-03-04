import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const experiences = [
  {
    company: "ANTT",
    title: "Senior Full Stack Engineer",
    period: "2025",
    badge: null,
    bullets: [
      "Architecting scalable backend systems for government transportation platform",
      "Implementing cloud-native microservices with TypeScript and NestJS",
      "Driving test coverage and CI/CD best practices across teams",
    ],
  },
  {
    company: "AB InBev",
    title: "Software Engineer",
    period: "2023 - 2025",
    badge: "International",
    bullets: [
      "Maintained CI/CD infrastructure supporting 3,400+ deployments/year globally",
      "Built platform tooling in Golang for Kubernetes-based factory applications",
      "Reduced deployment failures through automated validation pipelines",
    ],
  },
  {
    company: "IT Tech",
    title: "Lead Software Engineer",
    period: "2022 - 2025",
    badge: null,
    bullets: [
      "Led development of ConnectAI — an AI-powered customer service agent",
      "Managed engineering team and defined technical architecture decisions",
      "Shipped microservices platform handling real-time AI inference at scale",
    ],
  },
  {
    company: "Elo Fiscal",
    title: "Software Engineer",
    period: "2022 - 2023",
    badge: null,
    bullets: [
      "Built fiscal automation tools for Brazilian tax compliance",
      "Developed REST APIs and integrated with government systems",
      "Improved system reliability and reduced processing time significantly",
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="experience" ref={ref} className="py-24 section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-4xl font-bold mb-12"
      >
        Experience
      </motion.h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

        <div className="space-y-2">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative pl-12 md:pl-16"
            >
              {/* Dot */}
              <div className="absolute left-[11px] md:left-[19px] top-5 w-3 h-3 rounded-full bg-primary border-2 border-background" />

              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full text-left py-4 px-4 rounded-lg hover:bg-secondary/50 transition-colors group"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-semibold text-lg">{exp.company}</span>
                  {exp.badge && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary font-medium">
                      {exp.badge}
                    </span>
                  )}
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground ml-auto transition-transform ${
                      openIndex === i ? "rotate-180" : ""
                    }`}
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {exp.title} · {exp.period}
                </p>
              </button>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <ul className="px-4 pb-4 space-y-2">
                      {exp.bullets.map((bullet, bi) => (
                        <li key={bi} className="text-muted-foreground text-sm flex gap-2">
                          <span className="text-primary mt-1">-</span>
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
