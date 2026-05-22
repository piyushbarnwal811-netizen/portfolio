import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import SectionTitle from "../components/SectionTitle";
import { achievements } from "../data/portfolioData";

const Achievements = () => (
  <section id="achievements" className="section">
    <SectionTitle title="Achievements" subtitle="Growth Journey" />
    <div className="grid gap-3">
      {achievements.map((item, index) => (
        <motion.div
          key={item}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.06 }}
          className="glass flex items-center gap-3 rounded-xl px-4 py-3"
        >
          <FiCheckCircle className="text-cyan-300" />
          <p className="text-sm md:text-base">{item}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default Achievements;
