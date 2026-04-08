"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Menu, X } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Blog", href: "#blog" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navItems.map((item) => item.name.toLowerCase());
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Init
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (href: string, sectionName: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(sectionName.toLowerCase());
    setMobileMenuOpen(false); // Auto-close on click
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 flex flex-col items-center pt-6 pb-4 px-6 transition-all duration-300",
        scrolled ? "bg-slate-950/80 backdrop-blur-md border-b border-white/5 py-4 pt-4" : "bg-transparent"
      )}
    >
      <div className="w-full max-w-5xl flex flex-col items-center relative gap-4">
        <nav className="glass w-full md:w-auto rounded-full px-5 py-3 md:py-2 flex justify-between items-center relative z-20">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#home", "home");
            }}
            className="font-bold text-lg tracking-tight text-white hover:opacity-80 transition-opacity whitespace-nowrap md:mr-6"
          >
            Arham<span className="text-emerald-400">.Ali</span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex gap-1 items-center">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative px-3 py-1.5 text-sm font-medium transition-colors hover:text-emerald-400"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href, item.name);
                }}
              >
                <span className={cn("relative z-10", activeSection === item.name.toLowerCase() ? "text-slate-950" : "text-slate-200")}>{item.name}</span>
                {activeSection === item.name.toLowerCase() && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-emerald-400 rounded-full -z-0"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </a>
            ))}

            <div className="w-px h-6 bg-white/20 mx-2" />

            <div className="flex items-center gap-3 pr-2">
              <a
                href="https://github.com/Muhammad-Arham-tech"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-emerald-400 hover:scale-110 transition-all"
              >
                <FiGithub className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/arham-ali-86038437a"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-emerald-400 hover:scale-110 transition-all"
              >
                <FiLinkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:arhamrehmani@gmail.com"
                className="text-slate-400 hover:text-emerald-400 hover:scale-110 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white hover:text-emerald-400 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-emerald-400" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute top-[105%] left-0 right-0 bg-[#020617] border border-white/5 border-b-2 border-b-emerald-500 rounded-3xl p-6 flex flex-col gap-4 md:hidden z-10 shadow-2xl"
            >
              <div className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "text-lg font-medium py-2 px-4 rounded-xl transition-colors",
                      activeSection === item.name.toLowerCase() ? "bg-emerald-500/10 text-emerald-400" : "text-white hover:bg-white/5 hover:text-emerald-400"
                    )}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href, item.name);
                    }}
                  >
                    {item.name}
                  </a>
                ))}
              </div>

              <div className="w-full h-px bg-white/10 my-2" />

              <div className="flex justify-center gap-6">
                <a
                  href="https://github.com/Muhammad-Arham-tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-emerald-400 hover:scale-110 transition-all"
                >
                  <FiGithub className="w-6 h-6" />
                </a>
                <a
                  href="https://www.linkedin.com/in/arham-ali-86038437a"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-emerald-400 hover:scale-110 transition-all"
                >
                  <FiLinkedin className="w-6 h-6" />
                </a>
                <a
                  href="mailto:arhamrehmani@gmail.com"
                  className="text-white hover:text-emerald-400 hover:scale-110 transition-all"
                >
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
