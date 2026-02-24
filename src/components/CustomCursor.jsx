import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

// Generate trailing shapes with different delays
const trailingShapes = Array.from({ length: 12 }).map((_, i) => ({
  id: i,
  size: 80 - i * 4, // Decreasing size
  delay: i * 0.015,
  stiffness: 100 - i * 5,
  damping: 20 + i * 2,
  opacity: 0.4 - i * 0.025,
}));

export default function CustomCursor({ isActive }) {
  const cursorX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const cursorY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, [cursorX, cursorY]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]">
      {/* Main cursor - large circle */}
      <MainCursorCircle cursorX={cursorX} cursorY={cursorY} />

      {/* Trailing shapes */}
      {trailingShapes.map((shape) => (
        <TrailingShape
          key={shape.id}
          shape={shape}
          cursorX={cursorX}
          cursorY={cursorY}
        />
      ))}
    </div>
  );
}

function MainCursorCircle({ cursorX, cursorY }) {
  const springConfig = { damping: 20, stiffness: 180 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  return (
    <motion.div
      style={{ x, y }}
      className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2"
    >
      {/* Outer glow */}
      <div className="absolute inset-0 w-20 h-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20 blur-xl" />
      
      {/* Main circle */}
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-800 to-black border-2 border-white/30 shadow-2xl" />
      
      {/* Inner dot */}
      <div className="absolute top-1/2 left-1/2 w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
    </motion.div>
  );
}

function TrailingShape({ shape, cursorX, cursorY }) {
  const springConfig = {
    stiffness: shape.stiffness,
    damping: shape.damping,
  };
  
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  return (
    <motion.div
      style={{ x, y, opacity: shape.opacity }}
      className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2"
    >
      <div
        className="border border-white/20 bg-gray-800/20"
        style={{
          width: shape.size,
          height: shape.size,
          borderRadius: shape.id % 3 === 0 ? "50%" : "12px",
        }}
      />
    </motion.div>
  );
}