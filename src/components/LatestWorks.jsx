export default function LatestWorks() {
  const works = [
    {
      id: "resume-analyzer",
      title: "AI Resume Analyzer",
      subtitle: "AI Hiring Tool",
      image: "/projects/resume-analyzer.png",
      tech: ["Java", "Spring Boot", "React", "AI", "MySQL"],
    },
    {
      id: "freelanceconnect",
      title: "FreelanceConnect",
      subtitle: "Freelancing Platform",
      image: "/projects/freelanceconnect.png",
      tech: ["Java", "Spring Boot", "REST", "React"],
    },
    {
      id: "primecontent",
      title: "PRIMECONTENT",
      subtitle: "Subscription Platform",
      image: "/projects/primecontent.png",
      tech: ["Spring Boot", "JWT", "Stripe", "SQL"],
    },
    {
      id: "saksham",
      title: "Saksham Platform",
      subtitle: "Role-Based System",
      image: "/projects/saksham.png",
      tech: ["Java", "RBAC", "SQL"],
    },
    {
      id: "analytics",
      title: "Analytics Dashboard",
      subtitle: "Insights System",
      image: "/projects/analytics.png",
      tech: ["Charts", "APIs", "SQL"],
    },
    {
      id: "content-ai",
      title: "AI Content Engine",
      subtitle: "Automation Tool",
      image: "/projects/content-ai.png",
      tech: ["AI", "Node.js", "React"],
    },
    {
      id: "portfolio",
      title: "Developer Portfolio",
      subtitle: "Personal Brand",
      image: "/projects/portfolio.png",
      tech: ["React", "Tailwind", "Framer Motion"],
    },
  ];

  return (
    <section className="py-32 px-6 bg-black">
      <h2 className="text-4xl font-semibold text-center mb-24">
        Latest Works
      </h2>

      <div className="max-w-6xl mx-auto">
        {works.map((work, i) => (
          <div key={work.id} className="relative">
            
            {/* WORK NODE */}
            <div
              className={`grid md:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Laptop */}
              <div className="flex justify-center">
                <div className="relative max-w-md w-full">
                  <div className="bg-black border border-white/10 rounded-xl p-2">
                    <img
                      src={work.image}
                      alt={work.title}
                      className="rounded-lg w-full object-cover"
                    />
                  </div>
                  <div className="h-2 w-3/4 mx-auto bg-white/10 rounded-b-xl mt-1" />
                </div>
              </div>

              {/* Text */}
              <div>
                <h3 className="text-2xl font-semibold">{work.title}</h3>
                <p className="text-gray-400 mb-4">{work.subtitle}</p>

                <div className="flex flex-wrap gap-2">
                  {work.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-sm rounded-full border border-white/10 text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Connector Line */}
            {i !== works.length - 1 && (
              <svg
                width="2"
                height="120"
                className="mx-auto my-10"
                viewBox="0 0 2 120"
              >
                <line
                  x1="1"
                  y1="0"
                  x2="1"
                  y2="120"
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
