import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import { skills } from "../data/portfolioData";

const Skills = () => (
  <section id="skills" className="section">
    <SectionTitle title="Skills & Expertise" subtitle="Tech Stack" />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((skill, index) => (
        <motion.article
          key={skill}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: index * 0.05 }}
          className="glass rounded-xl px-5 py-4 text-sm font-semibold"
        >
          {skill}
        </motion.article>
      ))}
    </div>
  </section>
);

export default Skills;
