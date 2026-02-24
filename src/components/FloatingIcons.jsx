import { motion } from "framer-motion";
import {
  FaReact,
  FaJava,
  FaDatabase,
  FaGithub,
  FaNodeJs,
} from "react-icons/fa";

const icons = [
  FaReact,
  FaJava,
  FaDatabase,
  FaGithub,
  FaNodeJs,
];

export default function FloatingIcons() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {icons.map((Icon, i) => (
        <motion.div
          key={i}
          className="absolute text-gray-400/20"
          style={{
            left: `${20 + i * 15}%`,
            top: `${10 + i * 20}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 12 + i * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Icon size={48} />
        </motion.div>
      ))}
    </div>
  );
}
