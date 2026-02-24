import { motion } from "framer-motion";

export default function LaptopFrame({ image, title }) {
  return (
    <motion.div
      whileHover={{ rotateX: 4, rotateY: -4, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="relative w-full max-w-xl mx-auto"
    >
      {/* Screen */}
      <div className="relative bg-gray-900 border border-gray-700 rounded-xl shadow-2xl overflow-hidden">
        {/* Camera */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-600 rounded-full" />

        <div className="p-4 bg-black">
          <img
            src={image}
            alt={title}
            className="w-full h-56 object-cover rounded-md"
          />
        </div>
      </div>

      {/* Keyboard */}
      <div className="mt-2 mx-auto w-[95%] h-5 bg-gray-300 rounded-md shadow-inner" />

      {/* Base */}
      <div className="mx-auto mt-1 w-[70%] h-2 bg-gray-400 rounded-b-xl" />
    </motion.div>
  );
}
