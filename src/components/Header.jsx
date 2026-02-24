import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { FaSun, FaMoon, FaGithub, FaLinkedin, FaEnvelope, FaTelegram } from "react-icons/fa";

export default function Header({ theme, setTheme }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-lg border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#home"
          className="text-2xl font-bold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            {"<YourName />"}
          </span>
        </motion.a>

        {/* Right side - Theme Toggle & Social Icons */}
        <div className="flex items-center gap-4">
          {/* Theme Toggle */}
          <motion.button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {theme === "dark" ? (
              <FaSun className="text-yellow-400" size={20} />
            ) : (
              <FaMoon className="text-blue-400" size={20} />
            )}
          </motion.button>

          {/* Social Icons */}
          <div className="hidden md:flex items-center gap-3">
            {[
              { icon: FaGithub, href: "https://github.com/yourusername", label: "GitHub" },
              { icon: FaLinkedin, href: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
              { icon: FaTelegram, href: "https://t.me/yourusername", label: "Telegram" },
              { icon: FaEnvelope, href: "#contact", label: "Email" },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                aria-label={social.label}
              >
                <social.icon size={18} />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </motion.header>
  );
}