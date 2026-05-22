import { motion } from "framer-motion";

const SectionTitle = ({ title, subtitle }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="mb-10"
  >
    <p className="mb-3 text-sm uppercase tracking-[0.35em] text-cyan-300">{subtitle}</p>
    <h2 className="font-display text-3xl font-bold md:text-5xl">{title}</h2>
  </motion.div>
);

export default SectionTitle;
