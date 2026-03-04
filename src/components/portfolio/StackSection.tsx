import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const stackGroups = [
  {
    title: "Core",
    items: [
      { name: "TypeScript", tip: "Primary language across all projects" },
      { name: "Node.js", tip: "Runtime for every backend service built" },
      { name: "NestJS", tip: "Used in production across 3 companies" },
      { name: "Golang", tip: "CI/CD tooling and platform services at AB InBev" },
      { name: "Python", tip: "Automation scripts that saved hours of manual work" },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { name: "Kubernetes", tip: "3,400+ automated deployments at AB InBev" },
      { name: "Helm", tip: "Chart management for multi-environment releases" },
      { name: "Docker", tip: "Containerized every service shipped" },
      { name: "GitHub Actions", tip: "CI/CD pipelines across multiple orgs" },
      { name: "AWS", tip: "ECS, Lambda, S3, RDS in production" },
      { name: "GCP", tip: "GKE clusters and cloud infrastructure at scale" },
    ],
  },
  {
    title: "Data & Messaging",
    items: [
      { name: "PostgreSQL", tip: "Primary database in most projects" },
      { name: "MongoDB", tip: "Document store for flexible schemas" },
      { name: "Redis", tip: "Caching and session management" },
      { name: "Kafka", tip: "Event streaming in distributed systems" },
      { name: "RabbitMQ", tip: "Message queues for async processing" },
    ],
  },
];

const StackSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="stack" ref={ref} className="py-24 section-container">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-4xl font-bold mb-12"
      >
        Stack
      </motion.h2>

      <div className="space-y-10">
        {stackGroups.map((group, gi) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: gi * 0.15 }}
          >
            <h3 className="text-sm text-muted-foreground uppercase tracking-widest mb-4">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {group.items.map((item) => (
                <Tooltip key={item.name}>
                  <TooltipTrigger asChild>
                    <span className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium cursor-default hover:bg-primary/20 transition-colors">
                      {item.name}
                    </span>
                  </TooltipTrigger>
                  <TooltipContent className="bg-card border-border text-foreground">
                    {item.tip}
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default StackSection;
