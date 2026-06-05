import { FiGithub, FiInstagram, FiLinkedin } from "react-icons/fi";

const Footer = () => (
  <footer className="border-t border-white/10 py-8">
    <div className="mx-auto flex w-[92%] max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
      <p className="text-sm text-slate-300">Designed & Developed by Piyush Kumar Barnwal</p>
      <div className="flex gap-3 text-lg">
        <a href="https://github.com/piyushbarnwal811-netizen" target="_blank" rel="noreferrer" className="transition hover:text-cyan-300"><FiGithub /></a>
        <a href="https://linkedin.com/in/piyush-kumar-barnwal-b12678314" target="_blank" rel="noreferrer" className="transition hover:text-cyan-300"><FiLinkedin /></a>
        <a href="https://instagram.com/piyushbarnwal68" target="_blank" rel="noreferrer" className="transition hover:text-cyan-300"><FiInstagram /></a>
      </div>
    </div>
  </footer>
);

export default Footer;


