import { motion } from "framer-motion";
import LaptopFrame from "./LaptopFrame";

const projects = [
  {
    id: "resume",
    title: "AI Resume Analyzer",
    desc: "AI-powered resume evaluation system for intelligent hiring.",
    img: "/projects/resume-analyzer.png",
    tech: ["AI", "React", "Java", "SQL"],
    link:" https://adarshcreater.github.io/resume-analyzer-frontend/",
    github:"https://github.com/Adarshcreater/resume-analyzer-frontend",
  },
  {
    id: "freelance",
    title: "FreelanceConnect",
    desc: "Scalable freelancing platform with backend-first architecture.",
    img: "/projects/freelanceconnect.png",
    tech: ["Spring Boot", "MySQL", "React"],
    link:"",
    github:"",
  },
  {
    id: "Weather",
    title: "Weather Forecast App",
    desc: "Real-time weather forecasting with geolocation and API integration.",
    img: "/projects/primecontent.png",
    tech: ["Auth", "Payments", "RBAC"],
    link:"https://adarshcreater.github.io/weather-forecast-app/",
    github:"https://github.com/Adarshcreater/weather-forecast-app",
  },
  {
    id: "saksham",
    title: "Saksham Platform",
    desc: "Role-based performance & governance system.",
    img: "/projects/saksham.png",
    tech: ["Admin", "Security", "Analytics"],
    link:"",
    github:"",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-white text-black px-10 md:px-24 py-32"
    >
      <h2 className="text-3xl md:text-4xl font-semibold mb-6">
        Production systems I’ve shipped.
      </h2>

      <p className="text-gray-600 mb-24 max-w-xl">
        Real-world platforms designed for scale, performance, and reliability.
      </p>

      <div className="space-y-32 relative">
        {projects.map((p, i) => (
          <section
            key={p.id}
            id={p.id}
            className="relative group rounded-3xl p-8"
          >
            {/* Hover surface */}
            <div className="absolute inset-0 rounded-3xl bg-black/5 opacity-0 group-hover:opacity-100 transition z-0" />

            <motion.div
              initial={{ opacity: 0.3, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center group-hover:-translate-y-1 transition"
            >
              {/* Laptop */}
              <div className={i % 2 === 0 ? "md:order-1" : "md:order-2"}>
                <div className="relative">
                  <LaptopFrame image={p.img} title={p.title} />

                  {/* Connector */}
                  {i !== projects.length - 1 && (
                    <>
                      {/* Node */}
                      <div className="absolute left-1/2 -bottom-6 -translate-x-1/2 w-3 h-3 bg-gray-700 rounded-full z-20" />

                      {/* Line */}
                      <motion.div
                        initial={{ opacity: 0.4 }}
                        animate={{ opacity: [0.4, 0.8, 0.4] }}
                        transition={{
                          duration: 2.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="absolute left-1/2 -bottom-6 h-32 border-l border-dashed border-gray-600"
                      />
                    </>
                  )}
                </div>
              </div>

              {/* Text */}
              <div className={i % 2 === 0 ? "md:order-2" : "md:order-1"}>
                <h3 className="text-2xl font-semibold mb-3">{p.title}</h3>
                <p className="text-gray-600 mb-6">{p.desc}</p>

                {/* Text */}
                <div className={i % 2 === 0 ? "md:order-2" : "md:order-1"}>
                  <h3 className="text-2xl font-semibold mb-3">{p.title}</h3>
                  <p className="text-gray-600 mb-6">{p.desc}</p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-sm rounded-full bg-gray-100 border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  {(p.link || p.github) && (
                    <div className="flex gap-6 mt-6">
                      {p.link && (
                        <a
                          href={p.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium underline hover:opacity-70"
                        >
                          Live Demo →
                        </a>
                      )}
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium underline hover:opacity-70"
                        >
                          GitHub →
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </section>
        ))}
      </div>
    </section>
  );
}
