import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const SHAPES = Array.from({ length: 25 }).map((_, i) => ({
  id: i,
  size: i % 4 === 0 ? 140 : i % 4 === 1 ? 100 : i % 4 === 2 ? 60 : 35,
  type: i % 4 === 0 ? "circle" : i % 4 === 1 ? "hexagon" : i % 4 === 2 ? "square" : "diamond",
  top: `${(i * 11) % 95}%`,
  left: `${(i * 17) % 95}%`,
  depth: 0.02 + (i % 7) * 0.008,
  rotation: (i * 23) % 360,
}));

export default function HeroCursorShapes() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const handleMove = (e) => {
      if (raf.current) return;

      raf.current = requestAnimationFrame(() => {
        setOffset({
          x: (e.clientX - window.innerWidth / 2) * 0.025,
          y: (e.clientY - window.innerHeight / 2) * 0.025,
        });
        raf.current = null;
      });
    };

    window.addEventListener("mousemove", handleMove);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {SHAPES.map((s) => (
        <motion.div
          key={s.id}
          className="absolute"
          style={{
            width: s.size,
            height: s.size,
            top: s.top,
            left: s.left,
          }}
          animate={{
            x: offset.x * s.depth,
            y: offset.y * s.depth,
            rotate: s.rotation + offset.x * 0.1,
          }}
          transition={{
            type: "spring",
            stiffness: 25,
            damping: 30,
          }}
        >
          <ShapeElement type={s.type} size={s.size} />
        </motion.div>
      ))}
    </div>
  );
}

function ShapeElement({ type, size }) {
  const baseClasses = "w-full h-full border border-white/10 bg-gradient-to-br from-white/5 to-transparent";
  
  switch (type) {
    case "circle":
      return <div className={`${baseClasses} rounded-full`} />;
    
    case "hexagon":
      return (
        <div 
          className={baseClasses}
          style={{
            clipPath: "polygon(30% 0%, 70% 0%, 100% 50%, 70% 100%, 30% 100%, 0% 50%)",
          }}
        />
      );
    
    case "square":
      return <div className={`${baseClasses} rounded-lg`} />;
    
    case "diamond":
      return (
        <div 
          className={baseClasses}
          style={{
            clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
          }}
        />
      );
    
    default:
      return <div className={`${baseClasses} rounded-lg`} />;
  }
}