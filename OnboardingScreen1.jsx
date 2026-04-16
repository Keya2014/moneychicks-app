import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export default function OnboardingScreen1({ onGetStarted, onSignIn }) {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-between px-6 py-16">
      {/* Hero Area */}
      <div className="flex-1 flex items-center justify-center">
        <motion.div
          className="text-center"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          {/* Line 1 & 2: FINANCE BROS ARE OVERRATED */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-none"
            style={{ color: "#e4a4bd" }}
          >
            FINANCE BROS
            <br />
            ARE OVERRATED
          </h1>

          {/* Line 3 & 4: THE FUTURE IS MONEY CHICKS */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-none mt-3"
            style={{ color: "#e5272e" }}
          >
            THE FUTURE IS
            <br />
            MONEY CHICKS
          </h1>

          {/* Sub-headline */}
          <p
            className="mt-8 text-base sm:text-lg font-light tracking-wide lowercase"
            style={{ color: "rgba(255,255,255,0.55)" }}
          >
            which means you&apos;re basically the future
          </p>
        </motion.div>
      </div>

      {/* Action Area */}
      <motion.div
        className="w-full max-w-xs flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {/* Primary Button */}
        <motion.button
          onClick={onGetStarted}
          className="w-full bg-white text-black font-bold text-base rounded-full py-4 px-8 tracking-tight"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          Get Started
        </motion.button>

        {/* Secondary Button */}
        <button
          onClick={onSignIn}
          className="text-sm font-light tracking-wide lowercase transition-opacity duration-200 hover:opacity-100 opacity-50"
          style={{ color: "#ffffff" }}
        >
          i already have an account
        </button>
      </motion.div>
    </div>
  );
}
