import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Lock scrolling while loader is active
    document.body.style.overflow = "hidden";
    
    // Smooth realistic loading progression
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete(), 800);
          return 100;
        }
        const jump = Math.random() > 0.6 ? Math.floor(Math.random() * 12 + 3) : Math.floor(Math.random() * 3 + 1);
        return prev + jump > 100 ? 100 : prev + jump;
      });
    }, 200);

    return () => {
      document.body.style.overflow = "";
      clearInterval(interval);
    };
  }, [onComplete]);

  const loadingText = "FILLING UP...".split("");
  const colors = ['#FF4D4D', '#FFE500', '#00E5FF', '#C499FF', '#FF9900'];

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#7BFFB9] selection:bg-black selection:text-white overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut", delay: 0.4 }}
    >
      {/* Cartoonistic Sunburst Background */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-15" 
        style={{ backgroundImage: 'repeating-conic-gradient(from 0deg at 50% 50%, #000 0deg 10deg, transparent 10deg 20deg)' }} 
      />

      {/* Chunky Brutalist Liquid Circle */}
      <motion.div 
        className="relative z-20 flex items-center justify-center w-[300px] h-[300px] md:w-[380px] md:h-[380px] bg-white border-[10px] border-black rounded-full shadow-[20px_20px_0px_#FF007F] overflow-hidden"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ scale: 50, opacity: 1 }} // Massive zoom-in exit!
        transition={{ 
          y: { type: "spring", bounce: 0.6, duration: 1 },
          opacity: { duration: 0.4 },
          scale: { duration: 0.8, ease: [0.83, 0, 0.17, 1] }
        }}
      >
        {/* SINGLE FRONT LIQUID CONTAINER */}
        <motion.div 
          className="absolute left-[-50%] top-0 w-[200%] h-[600px]"
          initial={{ y: 400 }}
          animate={{ y: 400 - (progress * 5), rotate: [0, 6, -6, 0] }}
          transition={{ 
            y: { ease: "linear", duration: 0.4 },
            rotate: { repeat: Infinity, duration: 3, ease: "easeInOut" }
          }}
          style={{ originY: 1, originX: 0.5 }}
        >
          {/* Front Wave */}
          <motion.div 
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-24"
          >
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
              <path d="M0,60 C150,120 150,0 300,60 C450,120 450,0 600,60 C750,120 750,0 900,60 C1050,120 1050,0 1200,60 L1200,120 L0,120 Z" fill="#00E5FF" />
              <path d="M0,60 C150,120 150,0 300,60 C450,120 450,0 600,60 C750,120 750,0 900,60 C1050,120 1050,0 1200,60" stroke="black" strokeWidth="6" fill="none" strokeLinecap="round" />
            </svg>
          </motion.div>
          {/* Front Solid Body */}
          <div className="absolute top-[95px] left-0 w-full h-[505px] bg-[#00E5FF] border-r-[8px] border-black" />
        </motion.div>

        {/* Percentage Text overlaid (BEBAS NEUE) */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none drop-shadow-[4px_4px_0px_#fff]">
          <span className="font-bebas text-[120px] md:text-[150px] leading-none text-black tracking-widest mt-4">
            {progress}%
          </span>
        </div>
      </motion.div>

      {/* Quirky Cartoon Typography */}
      <AnimatePresence>
        {progress < 100 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", bounce: 0.5, delay: 0.2 }}
            className="mt-12 z-10 -rotate-2"
          >
            <h2 className="font-bebas text-5xl md:text-6xl font-black tracking-widest flex">
              {loadingText.map((char, index) => (
                <motion.span
                  key={index}
                  animate={{ y: [0, -12, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 0.6,
                    delay: index * 0.05,
                    ease: "easeInOut"
                  }}
                  className={char === " " ? "w-4" : ""}
                  style={{
                    color: char === " " ? "transparent" : colors[index % colors.length],
                    textShadow: char === " " ? "none" : '4px 4px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000'
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </h2>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
