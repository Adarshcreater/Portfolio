import { motion } from "framer-motion";
import { FaJava, FaReact, FaDatabase, FaGithub, FaRobot } from "react-icons/fa";

const skills = [
  { icon: <FaJava />, label: "Java" },
  { icon: <FaReact />, label: "React" },
  { icon: <FaDatabase />, label: "SQL" },
  { icon: <FaRobot />, label: "AI Integration" },
  { icon: <FaGithub />, label: "GitHub" },
];

export default function Skills() {
  return (
    <section id="skills" className="px-10 md:px-24 py-32 bg-black">
      <h2 className="text-3xl md:text-4xl font-semibold mb-12">
        Tools I ship with.
      </h2>

      <div className="flex gap-10 flex-wrap">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, delay: i * 0.3 }}
            className="w-24 h-24 flex flex-col items-center justify-center rounded-2xl bg-[#111] text-gray-300"
          >
            <div className="text-3xl mb-2">{skill.icon}</div>
            <span className="text-sm">{skill.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
