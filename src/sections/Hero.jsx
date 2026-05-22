import { motion } from "framer-motion";
import { FiDownload, FiMail } from "react-icons/fi";
import Typewriter from "../components/Typewriter";
import { typingSkills } from "../data/portfolioData";

const Hero = () => (
  <section id="home" className="section relative grid-bg pt-36">
    <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
      <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <p className="mb-4 inline-flex rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-1 text-sm text-cyan-300">
          B.Tech CSE Student | India
        </p>
        <h1 className="font-display text-4xl font-extrabold leading-tight md:text-6xl">
          Hi, I&apos;m <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">Piyush Kumar Barnwal</span>
        </h1>
        <p className="mt-5 text-lg text-slate-300">Aspiring Software Engineer & Full Stack Developer</p>
        <p className="mt-2 text-base text-slate-300/90">Focused on <Typewriter words={typingSkills} /></p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 font-semibold text-slate-950 shadow-glow">
            View Projects
          </a>
          <a href="/resume.pdf" className="glass rounded-xl px-5 py-3 font-semibold" download>
            <span className="inline-flex items-center gap-2"><FiDownload /> Download Resume</span>
          </a>
          <a href="#contact" className="glass rounded-xl px-5 py-3 font-semibold">
            <span className="inline-flex items-center gap-2"><FiMail /> Contact Me</span>
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="glass animate-float rounded-3xl p-6"
      >
        <div className="rounded-2xl border border-cyan-300/20 bg-slate-900/80 p-5">
          <p className="text-sm text-cyan-300">Developer Console</p>
          <pre className="mt-4 overflow-auto text-xs text-slate-200">{`const piyush = {
  role: "Software Engineer",
  strengths: ["Java", "DSA", "React"],
  goal: "Build impactful products"
};`}</pre>
        </div>
      </motion.div>
    </div>
  </section>
);

export default Hero;
