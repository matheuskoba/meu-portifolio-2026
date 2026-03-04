import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "ConnectAI",
    company: "IT Tech",
    description:
      "AI-powered customer service agent built from scratch. Integrated ChatGPT and LLaVA into production workflows.",
    tags: ["Node.js", "NestJS", "LLMs", "Microservices", "Kubernetes"],
    badge: "AI Project",
    badgeColor: "bg-purple-500/20 text-purple-400",
    link: null,
  },
  {
    title: "AutoHub",
    company: "Personal project",
    description:
      "Smart queue management system for automotive detailing businesses. Live at autohub.lat",
    tags: ["Next.js", "TypeScript", "Supabase", "Vercel", "CI/CD"],
    badge: "Live Product",
    badgeColor: "bg-emerald-500/20 text-emerald-400",
    link: "https://autohub.lat",
  },
  {
    title: "AB InBev Platform",
    company: "AB InBev",
    description:
      "Maintained CI/CD infrastructure supporting 3,400+ deployments/year across factory applications globally.",
    tags: ["Golang", "Helm", "Kubernetes", "GitHub Actions", "GCP"],
    badge: "Scale",
    badgeColor: "bg-amber-500/20 text-amber-400",
    link: null,
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={ref} className="py-24 section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-4xl font-bold mb-12"
      >
        Projects
      </motion.h2>

      <div className="space-y-6">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="group p-6 md:p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors"
          >
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <h3 className="text-xl md:text-2xl font-bold">{project.title}</h3>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${project.badgeColor}`}>
                {project.badge}
              </span>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>

            <p className="text-sm text-muted-foreground mb-1">{project.company}</p>
            <p className="text-muted-foreground mb-5 leading-relaxed">{project.description}</p>

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1 rounded-full bg-secondary text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
