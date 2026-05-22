import { useEffect, useState } from "react";
import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { navLinks } from "../data/portfolioData";

const Navbar = ({ isLight, onToggleTheme }) => {
  const [open, setOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => setSticky(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-2 z-50 mx-auto w-[94%] max-w-6xl rounded-2xl border border-white/10 ${sticky ? "glass" : "bg-transparent"}`}>
      <nav className="flex items-center justify-between px-5 py-3">
        <a href="#home" className="font-display text-lg font-bold tracking-wide">PKB</a>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <li key={item.name}>
              <a className="text-sm text-slate-200 transition hover:text-cyan-300" href={item.href}>
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            onClick={onToggleTheme}
            className="grid h-10 w-10 place-content-center rounded-full border border-white/20 bg-white/10"
            aria-label="Toggle theme"
          >
            {isLight ? <FiMoon /> : <FiSun />}
          </button>
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="grid h-10 w-10 place-content-center rounded-full border border-white/20 bg-white/10 md:hidden"
            aria-label="Open menu"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 px-5 pb-4 pt-3 md:hidden">
          <ul className="space-y-3">
            {navLinks.map((item) => (
              <li key={item.name}>
                <a href={item.href} onClick={() => setOpen(false)} className="block text-sm text-slate-200">
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
