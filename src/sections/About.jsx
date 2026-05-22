import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";

const About = () => (
  <section id="about" className="section">
    <SectionTitle title="About Me" subtitle="Who I Am" />
    <motion.p
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-7 text-base leading-8 text-slate-200"
    >
      I am Piyush Kumar Barnwal, a B.Tech Computer Science student passionate about software development,
      Java development, data structures, algorithms, and modern web technologies. I enjoy solving real
      problems through clean code, structured thinking, and continuous learning. I am currently sharpening
      my full stack development and problem-solving skills to build scalable products and contribute to
      high-performance engineering teams. My goal is to secure impactful internship and software engineering
      opportunities where I can learn fast, deliver consistently, and grow into a strong product-minded developer.
    </motion.p>
  </section>
);

export default About;
