import { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  FiArrowUp,
  FiArrowUpRight,
  FiBookOpen,
  FiBriefcase,
  FiCode,
  FiFolder,
  FiHome,
  FiMail,
  FiMoon,
  FiSun,
  FiUser,
} from "react-icons/fi";

interface NavItem {
  href: string;
  label: string;
  icon: IconType;
  accent: "blue" | "yellow" | "red" | "teal";
}

export const nav: NavItem[] = [
  { href: "#about", label: "About", icon: FiUser, accent: "blue" },
  { href: "#projects", label: "Projects", icon: FiFolder, accent: "yellow" },
  { href: "#experience", label: "Experience", icon: FiBriefcase, accent: "red" },
  { href: "#skills", label: "Skills", icon: FiCode, accent: "teal" },
  { href: "#education", label: "Education", icon: FiBookOpen, accent: "blue" },
  { href: "#contact", label: "Contact", icon: FiMail, accent: "yellow" },
];

const dock: NavItem[] = [{ href: "#top", label: "Home", icon: FiHome, accent: "blue" }, ...nav];

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const toggle = () => {
    document.documentElement.classList.toggle("dark", !dark);
    try {
      localStorage.setItem("ms-theme", dark ? "light" : "dark");
    } catch {}
    setDark(!dark);
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="grid h-11 w-11 place-items-center rounded-full text-muted hover:text-fg transition-colors"
    >
      {dark ? <FiSun className="h-5 w-5" /> : <FiMoon className="h-5 w-5" />}
    </button>
  );
}

function useActiveSection() {
  const [active, setActive] = useState("#top");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(`#${e.target.id}`);
          }
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    dock.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) {
        observer.observe(el);
      }
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const backToTopRef = useRef<HTMLAnchorElement>(null);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > window.innerHeight * 0.25);
      backToTopRef.current?.style.setProperty("--progress", `${(window.scrollY / distance) * 100}%`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const item = dock.find(({ href }) => href === active);
    if (item) {
      document.documentElement.dataset.accent = item.accent;
    }
  }, [active]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-30 transition-colors duration-500 ${scrolled ? "bg-bg/80 backdrop-blur-lg" : ""}`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <a href="#top" className="text-xl font-extrabold tracking-tight text-fg">
            Maroof Sultan
          </a>
          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className={`inline-flex h-11 items-center gap-1.5 rounded-2xl border border-line px-4 text-[15px] font-semibold text-fg transition-all duration-500 hover:border-fg ${scrolled ? "" : "invisible opacity-0"}`}
            >
              Let's talk
              <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <nav aria-label="Sections" className="dock" data-visible={scrolled}>
        {dock.map(({ href, label, icon: Icon }) => (
          <a key={href} href={href} aria-label={label} aria-current={active === href ? "true" : undefined}>
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span aria-hidden="true">{label}</span>
          </a>
        ))}
      </nav>

      <a ref={backToTopRef} href="#top" aria-label="Back to top" className="back-to-top" data-visible={scrolled}>
        <FiArrowUp className="h-5 w-5" aria-hidden="true" />
      </a>
    </>
  );
}
