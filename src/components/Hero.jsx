import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import HeroCursorShapes from "./HeroCursorShapes";
import CustomCursor from "./CustomCursor";

export default function Hero() {
  const [showCustomCursor, setShowCustomCursor] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      // Hide custom cursor when scrolled past 85% of hero section
      const heroHeight = window.innerHeight;
      const shouldShow = window.scrollY < heroHeight * 0.85;
      setShowCustomCursor(shouldShow);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Custom cursor - only active in hero section */}
      <CustomCursor isActive={showCustomCursor} />

      <section 
        className={`relative min-h-screen flex items-center px-6 overflow-hidden ${
          showCustomCursor ? "cursor-none" : ""
        }`}
      >
        
        {/* Cursor-following shapes — HERO ONLY (background layer) */}
        <HeroCursorShapes />

        {/* Hero content */}
        <div className="relative z-10 max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-16 items-center">
          
          {/* LEFT — TEXT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-semibold leading-tight">
              Building reliable backend systems
              <br />
              <span className="text-gray-400">
                that scale with ambition.
              </span>
            </h1>

            <p className="mt-6 text-lg text-gray-400 max-w-xl">
              I design and engineer backend-first, AI-integrated web platforms
              that solve real business problems — fast, secure, and
              production-ready.
            </p>

            <div className="mt-10 flex gap-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-full bg-white text-black font-medium hover:opacity-80 transition"
              >
                View Work
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-full border border-gray-600 hover:border-white transition"
              >
                Let's Talk
              </a>
            </div>
          </motion.div>

          {/* RIGHT — IMAGE (UNCHANGED PHOTO) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="flex justify-center relative z-20"
          >
            {/* Soft halo (depth only) */}
            <div className="absolute w-96 h-96 rounded-full bg-white/5 blur-3xl" />

            {/* Ring wrapper */}
            <div className="relative p-2 rounded-full bg-gradient-to-br from-white/30 via-white/10 to-transparent">
              <div className="rounded-full bg-black p-1">
                <img
                  src="/projects/profile.jpg"
                  alt="Adarsh Prabhalkar"
                  className="w-72 h-72 md:w-96 md:h-96 rounded-full object-cover"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </>
  );
}