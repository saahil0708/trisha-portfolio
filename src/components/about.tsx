import { FadeIn } from "@/animations/fade_in";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative pb-32 bg-[#FFE500] min-h-[80vh] flex flex-col items-center justify-center z-20 w-full selection:bg-black selection:text-white -mt-[2px] overflow-hidden">

      {/* Decorative Angled Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] -translate-y-[99%] z-30 pointer-events-none drop-shadow-[0px_-6px_0px_rgba(0,0,0,0.15)]">
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="relative block w-full h-[40px] md:h-[70px]"
        >
          <path d="M0 120 L1200 20 L1200 120 Z" fill="#FFE500" />
          <path d="M0 120 L1200 20" stroke="black" strokeWidth="8" fill="none" />
        </svg>
      </div>

      {/* DRAGGABLE HANGING ID CARD */}
      <motion.div 
        drag
        dragConstraints={{ left: -100, right: 800, top: -50, bottom: 400 }}
        dragElastic={0.2}
        className="absolute top-20 left-10 md:left-24 z-50 cursor-grab active:cursor-grabbing origin-[50%_-400px]"
        initial={{ rotate: -5 }}
        animate={{ rotate: [3, -3, 3] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
      >
        {/* Curvy String extending off-screen */}
        <div className="absolute bottom-[100%] left-1/2 -translate-x-1/2 w-[40px] h-[800px] pointer-events-none -mb-2">
          <svg width="40" height="800" viewBox="0 0 40 800" className="w-full h-full overflow-visible">
            <path 
              d="M20,0 C60,300 -20,500 20,800" 
              stroke="black" 
              strokeWidth="6" 
              fill="none" 
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Lanyard/Clip (decorative) */}
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-12 h-8 border-[4px] border-black bg-[#e5e5e5] rounded-t-full shadow-[4px_4px_0px_#000] z-10 flex justify-center pt-1.5">
          <div className="w-4 h-1.5 bg-black rounded-full" />
        </div>

        {/* DRAG ME Hint */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.5, type: "spring" }}
          className="absolute -right-24 top-16 rotate-12 z-50 pointer-events-none flex items-center gap-1"
        >
          <div className="bg-[#FF4D4D] border-[3px] border-black text-white font-bebas text-xl px-3 py-1 shadow-[4px_4px_0px_#000] -rotate-6">
            DRAG ME!
          </div>
        </motion.div>
        
        {/* The Card */}
        <div className="relative w-48 md:w-56 bg-white border-[6px] border-black rounded-2xl shadow-[12px_12px_0px_#00E5FF] p-4 flex flex-col pointer-events-none">
          {/* Header */}
          <div className="bg-black text-white font-bebas text-center py-1.5 text-2xl tracking-widest rounded-t-lg -mx-4 -mt-4 border-b-[6px] border-black">
            CREATIVE ID
          </div>
          
          {/* Photo Area */}
          <div className="mt-4 border-[4px] border-black aspect-square bg-[#FFE500] overflow-hidden flex items-center justify-center relative shadow-[inset_4px_4px_0px_rgba(0,0,0,0.1)]">
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Trisha Profile" 
              className="w-full h-full object-cover grayscale"
            />
            <div className="absolute top-1.5 right-1.5 bg-black text-white font-mono text-[10px] px-1.5 py-0.5 rotate-6">
              VERIFIED
            </div>
          </div>
          
          {/* Details */}
          <div className="mt-4 font-mono text-black">
            <div className="text-xs font-bold border-b-2 border-black/20 pb-1">ID: #DESIGNER-01</div>
            <div className="text-3xl font-bebas uppercase mt-2 leading-none">TRISHA</div>
            <div className="text-[10px] font-bold uppercase mt-1 bg-[#A855F7] text-white px-2 py-0.5 inline-block border-[2px] border-black -rotate-2">
              Lead Designer
            </div>
            
            {/* Barcode */}
            <div className="mt-4 flex h-8 w-full gap-[2px] items-end justify-between px-1 opacity-80">
              <div className="w-1 h-full bg-black"></div>
              <div className="w-3 h-full bg-black"></div>
              <div className="w-2 h-full bg-black"></div>
              <div className="w-4 h-full bg-black"></div>
              <div className="w-1 h-full bg-black"></div>
              <div className="w-2 h-full bg-black"></div>
              <div className="w-3 h-full bg-black"></div>
              <div className="w-1 h-full bg-black"></div>
              <div className="w-5 h-full bg-black"></div>
              <div className="w-2 h-full bg-black"></div>
              <div className="w-1 h-full bg-black"></div>
              <div className="w-3 h-full bg-black"></div>
              <div className="w-2 h-full bg-black"></div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="w-full max-w-[90rem] mx-auto px-6 relative z-10 flex flex-col items-center mt-8">
        <FadeIn delay={0.2} direction="up" className="w-full">
          <div className="font-bebas uppercase tracking-wide text-black w-full flex flex-wrap justify-center items-center gap-x-5 gap-y-5 md:gap-y-6 mt-10">
            
            {/* Chunk 1 */}
            <span className="inline-block bg-[#A855F7] border-[3px] border-black rounded-[2.5rem] px-6 py-2 md:py-2 -rotate-6 shadow-[8px_8px_0px_#000] hover:rotate-0 transition-transform">
              <span className="text-white text-5xl md:text-7xl lg:text-[90px] leading-none" style={{ WebkitTextStroke: '2px black' }}>"HELLO!"</span>
            </span>
            
            <span className="text-3xl md:text-5xl lg:text-[55px] leading-none translate-y-2">I'M TRISHA, A</span>

            {/* Chunk 2 */}
            <span className="inline-block bg-[#4D79FF] border-[3px] border-black rounded-[2.5rem] px-6 py-2 md:py-3 rotate-3 shadow-[8px_8px_0px_#000] hover:-rotate-2 transition-transform">
              <span className="text-white text-6xl md:text-[85px] lg:text-[100px] leading-none" style={{ WebkitTextStroke: '3px black' }}>GRAPHIC DESIGNER</span>
            </span>

            <span className="text-2xl md:text-4xl lg:text-[45px] leading-none rotate-2">WITH</span>

            {/* Chunk 3 */}
            <span className="text-white text-5xl md:text-7xl lg:text-[80px] leading-none drop-shadow-[4px_4px_0px_#000] -rotate-3" style={{ WebkitTextStroke: '3px black' }}>
              OVER 5+ YEARS
            </span>
            
            <span className="text-3xl md:text-5xl lg:text-[55px] leading-none -translate-y-2">OF</span>

            {/* Chunk 4 */}
            <span className="text-[#A855F7] text-6xl md:text-[80px] lg:text-[90px] leading-none drop-shadow-[4px_4px_0px_#000] rotate-2">EXPERIENCE</span>
            
            <span className="text-3xl md:text-5xl lg:text-[55px] leading-none translate-y-3">HELPING BRANDS</span>

            {/* Chunk 5 */}
            <span className="text-white text-6xl md:text-[85px] lg:text-[100px] leading-none drop-shadow-[5px_5px_0px_#000] -rotate-2" style={{ WebkitTextStroke: '3px black' }}>STAND OUT</span>
            
            <span className="text-2xl md:text-4xl lg:text-[45px] leading-none -rotate-1">THROUGH BOLD,</span>

            {/* Chunk 6 */}
            <span className="text-transparent text-5xl md:text-7xl lg:text-[85px] leading-none rotate-1" style={{ WebkitTextStroke: '3px black' }}>
              CARTOONY AESTHETICS,
            </span>
            
            <span className="text-2xl md:text-4xl lg:text-[45px] leading-none translate-y-2">AND</span>

            {/* Chunk 7 */}
            <span className="inline-block bg-[#FF4D4D] border-[3px] border-black rounded-[2.5rem] px-6 py-2 md:py-2 rotate-2 shadow-[8px_8px_0px_#000] hover:-rotate-3 transition-transform">
              <span className="text-white text-4xl md:text-6xl lg:text-[80px] leading-none" style={{ WebkitTextStroke: '2px black' }}>VISUAL STORYTELLING</span>
            </span>

          </div>
        </FadeIn>
      </div>
    </section>
  );
}
