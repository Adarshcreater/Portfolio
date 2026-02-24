import { motion, useScroll, useTransform } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
  FaDatabase,
  FaGithub,
  FaRobot,
} from "react-icons/fa";

const icons = [
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaJava,
  FaDatabase,
  FaGithub,
  FaRobot,
];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

export default function FloatingIconCloud() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {icons.map((Icon, i) => {
        const y = useTransform(
          scrollYProgress,
          [0, 1],
          [0, random(-60, 60)]
        );

        const opacity = useTransform(
          scrollYProgress,
          [0, 0.2, 0.8, 1],
          [0.08, 0.12, 0.12, 0.08]
        );

        return (
          <motion.div
            key={i}
            style={{
              y,
              opacity,
              fontSize: `${random(2.5, 4.5)}rem`,
              top: `${random(5, 95)}%`,
              left: `${random(5, 95)}%`,
            }}
            className="absolute text-white"
            animate={{
              x: [0, random(-30, 30), 0],
            }}
            transition={{
              duration: random(16, 26),
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Icon />
          </motion.div>
        );
      })}
    </div>
  );
}
