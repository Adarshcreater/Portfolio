import { useEffect, useState } from "react";

/* 👇 ADD LINKS HERE (TOP OF FILE) */
const links = [
  { id: "projects", label: "Work" },
  { id: "resume", label: "Resume AI" },
  { id: "freelance", label: "FreelanceConnect" },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);

  /* 👇 SCROLL BACKGROUND CHANGE */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* 👇 ACTIVE SECTION HIGHLIGHT */
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white text-black shadow-sm"
          : "bg-transparent text-white"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <span className="font-semibold tracking-wide">Adarsh</span>

        {/* Links */}
        <div className="space-x-6 text-sm">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`transition ${
                active === link.id
                  ? "font-semibold underline"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              {link.label}
            </a>
          ))}

          {/* Static contact link */}
          <a
            href="#contact"
            className="opacity-70 hover:opacity-100 transition"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
