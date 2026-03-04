import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import matheusPhoto from "@/assets/matheus-photo.jpeg";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="py-24 section-container">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-[1fr_280px] gap-12 items-center"
      >
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">About</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed text-base md:text-lg">
            <p>
              I'm a Senior Full Stack Engineer with 6+ years building scalable backend systems,
              cloud-native architectures, and AI-powered services.
            </p>
            <p>
              I've worked remotely with companies in Belgium, Brazil, and the US — designing
              microservices, automating infrastructure, and shipping products that run at scale.
            </p>
            <p>
              I use AI agents as a productivity layer in my workflow — not to replace engineering
              judgment, but to move faster without cutting corners.
            </p>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="w-56 h-56 md:w-64 md:h-64 rounded-2xl overflow-hidden glow">
            <img src={matheusPhoto} alt="Matheus Kobayashi" className="w-full h-full object-cover" />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
