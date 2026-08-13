import { motion, useMotionValue, useTransform } from "framer-motion";
import React from "react";
import { Link } from "react-scroll";

export default function Hero() {
  // 3D Tilt Logic for Polaroid Card
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(event.clientX - centerX);
    y.set(event.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col items-center justify-center selection:bg-black selection:text-[#FF007F] overflow-hidden bg-[#FF007F]"
      style={{
        backgroundImage: "radial-gradient(#000 3px, transparent 0)",
        backgroundSize: "32px 32px",
        backgroundPosition: "0 0"
      }}
    >

      {/* Container */}
      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 pt-32 md:pt-0 flex flex-col md:flex-row items-center justify-between z-10 gap-12 md:gap-0 mt-10 md:mt-0">

        {/* Left Side: Typography */}
        <div className="w-full md:w-[55%] flex flex-col items-start z-20">

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
            className="inline-block bg-white border-[4px] border-black px-6 py-2 mb-4 shadow-[6px_6px_0px_#000] -rotate-3 hover:rotate-0 transition-transform cursor-default"
          >
            <span className="font-bebas text-2xl md:text-4xl text-black tracking-widest">WELCOME TO MY WORLD</span>
          </motion.div>

          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.3, delay: 0.2 }}
            className="font-bebas flex flex-col text-white text-[22vw] md:text-[11rem] leading-[0.8] tracking-tight cursor-default relative z-20"
            style={{
              textShadow: '-4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000, 4px 4px 0 #000, 10px 10px 0 #000'
            }}
          >
            <motion.span whileHover={{ scale: 1.02, rotate: -1 }} className="origin-left transition-transform">CREATIVE</motion.span>
            <motion.span whileHover={{ scale: 1.02, rotate: 1 }} className="text-[#00E5FF] -mt-1 md:-mt-4 origin-left transition-transform relative">
              DESIGNER
            </motion.span>
          </motion.h1>

          {/* Premium Tactile Button */}
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6, type: "spring", bounce: 0.5 }}
            className="mt-10 md:mt-12 inline-flex"
          >
            <Link
              to="work"
              smooth={true}
              duration={500}
              offset={-50}
              className="inline-flex items-center gap-4 bg-[#FFD700] border-[4px] border-black px-12 py-4 font-bebas text-3xl md:text-5xl text-black shadow-[8px_8px_0px_#000] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[12px_12px_0px_#000] active:translate-y-[8px] active:translate-x-[8px] active:shadow-none transition-all cursor-pointer group"
            >
              DOWNLOAD RESUME
            </Link>
          </motion.div>
        </div>

        {/* Right Side: 3D Interactive Avatar */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3, type: "spring", bounce: 0.5 }}
          className="w-full md:w-[45%] flex justify-center md:justify-end z-20 mt-12 md:mt-0 pb-20 md:pb-0 perspective-[1000px]"
        >
          {/* Polaroid Card with 3D Tilt */}
          <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="bg-white p-4 pb-16 border-[6px] border-black shadow-[25px_25px_0px_#000] w-[300px] md:w-[450px] rotate-3 cursor-crosshair transition-shadow duration-300 hover:shadow-[35px_35px_0px_#000]"
          >
            <div
              className="w-full aspect-square border-[4px] border-black overflow-hidden bg-yellow-300 relative group"
              style={{ transform: "translateZ(30px)" }}
            >
              <img src="/images/avatar.png" alt="Trisha Avatar" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
