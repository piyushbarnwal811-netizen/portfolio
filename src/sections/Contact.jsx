import { useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiInstagram, FiLinkedin, FiMail } from "react-icons/fi";
import SectionTitle from "../components/SectionTitle";

const initialForm = { name: "", email: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Valid email is required";
    if (form.message.trim().length < 10) next.message = "Message must be at least 10 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm(initialForm);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section id="contact" className="section">
      <SectionTitle title="Contact Me" subtitle="Let us Build Together" />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-2xl p-6">
          <p className="mb-4 text-slate-300">Open to internships and software engineering roles.</p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><FiMail /> Email: piyushbarnwal.dev@gmail.com</li>
            <li className="flex items-center gap-2">
              <FiLinkedin /> LinkedIn:
              <a
                href="https://www.linkedin.com/in/piyush-kumar-barnwal-b12678314"
                target="_blank"
                rel="noreferrer"
                className="text-cyan-300 hover:underline"
              >
                linkedin.com/in/piyush-kumar-barnwal-b12678314
              </a>
            </li>
            <li className="flex items-center gap-2">
              <FiGithub /> GitHub:
              <a
                href="https://github.com/piyushbarnwal811-netizen"
                target="_blank"
                rel="noreferrer"
                className="text-cyan-300 hover:underline"
              >
                github.com/piyushbarnwal811-netizen
              </a>
            </li>
            <li className="flex items-center gap-2">
              <FiInstagram /> Instagram:
              <a
                href="https://instagram.com/piyushbarnwal68"
                target="_blank"
                rel="noreferrer"
                className="text-cyan-300 hover:underline"
              >
                instagram.com/piyushbarnwal68
              </a>
            </li>
          </ul>
        </div>

        <motion.form onSubmit={onSubmit} className="glass rounded-2xl p-6" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="mb-4">
            <label htmlFor="name" className="mb-1 block text-sm">Name</label>
            <input id="name" className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 outline-none" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="email" className="mb-1 block text-sm">Email</label>
            <input id="email" type="email" className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 outline-none" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="message" className="mb-1 block text-sm">Message</label>
            <textarea id="message" rows="4" className="w-full rounded-lg border border-white/20 bg-white/10 px-3 py-2 outline-none" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
          </div>

          <button type="submit" className="rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2 font-semibold text-slate-950">Send Message</button>
          {submitted && <p className="mt-3 text-sm text-green-400">Message validated successfully.</p>}
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;

