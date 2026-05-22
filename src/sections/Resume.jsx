import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import SectionTitle from "../components/SectionTitle";

const Resume = () => (
  <section id="resume" className="section">
    <SectionTitle title="Resume" subtitle="Professional Snapshot" />
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-3xl p-7 md:p-10"
    >
      <h3 className="font-display text-2xl font-bold">Piyush Kumar Barnwal</h3>
      <p className="mt-2 text-slate-300">
        Aspiring Software Engineer focused on Java Development, DSA, and Full Stack Web Development.
      </p>
      <a
        href="/resume.pdf"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 font-semibold text-slate-950"
        download
      >
        <FiDownload /> Download Resume
      </a>
    </motion.div>
  </section>
);

export default Resume;
