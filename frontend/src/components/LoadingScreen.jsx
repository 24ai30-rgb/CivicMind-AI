import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#020617] via-[#0F172A] to-[#1E293B]">

      {/* Logo */}

      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 0.6,
          type: "spring",
        }}
        className="text-7xl"
      >
        🚀
      </motion.div>

      {/* Title */}

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-5xl font-extrabold text-white mt-6"
      >
        CivicMind AI
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-cyan-400 mt-3 text-lg"
      >
        Smart City Complaint Management
      </motion.p>

      {/* Animated Loading Dots */}

      <div className="flex gap-3 mt-12">

        {[0, 1, 2].map((item) => (
          <motion.div
            key={item}
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              repeat: Infinity,
              duration: 0.8,
              delay: item * 0.2,
            }}
            className="w-4 h-4 rounded-full bg-cyan-400"
          />
        ))}

      </div>

      <motion.p
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
        }}
        className="mt-8 text-gray-300"
      >
        Loading Application...
      </motion.p>

    </div>
  );
}