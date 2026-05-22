import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import SectionTitle from "../components/SectionTitle";
import { projects } from "../data/portfolioData";

const Projects = () => (
  <section id="projects" className="section">
    <SectionTitle title="Featured Projects" subtitle="My Work" />
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project, index) => (
        <motion.article
          key={project.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: index * 0.06 }}
          className="glass group rounded-2xl p-5 transition hover:-translate-y-1"
        >
          <div className="mb-4 h-36 rounded-xl bg-gradient-to-br from-cyan-500/40 via-blue-500/30 to-violet-500/30" />
          <h3 className="text-xl font-bold">{project.title}</h3>
          <p className="mt-2 text-sm text-slate-300">{project.description}</p>
          <p className="mt-3 text-xs uppercase tracking-widest text-cyan-300">{project.tech}</p>

          <div className="mt-5 flex gap-3">
            <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-3 py-2 text-sm">
              <FiGithub /> GitHub
            </a>
            <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-cyan-300/40 px-3 py-2 text-sm text-cyan-300">
              <FiExternalLink /> Live Demo
            </a>
          </div>
        </motion.article>
      ))}
    </div>
  </section>
);

export default Projects;
