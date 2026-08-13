import { FadeIn } from "@/animations/fade_in";
import { motion } from "framer-motion";
import { FluidArrowRight } from "@/utils/fluid_arrow";

const services = [
  {
    num: "01",
    tag: "Brand Identity",
    title: "Crafting Brand Systems That Stand Out",
    desc: "I design bold, unapologetic visual identities and logos that refuse to be ignored.",
    image: "/doodle_trophy_1786553724291.png",
    color: "#C499FF", // Lavender
    height: "md:min-h-[460px]",
    rotate: 2,
    button: "View Projects"
  },
  {
    num: "02",
    tag: "Web Design",
    title: "Designing High-Converting Experiences",
    desc: "I build brutalist, high-performance websites focused on driving engagement and sales.",
    image: "/doodle_moneyguy_1786553737715.png",
    color: "#4D79FF", // Blue
    height: "md:min-h-[540px] md:-translate-y-8",
    rotate: -2,
    button: "See Live Sites"
  },
  {
    num: "03",
    tag: "Print Editorial",
    title: "Elevating Your Physical Brand Presence",
    desc: "I create tactile, heavy-ink layouts and editorial designs that demand to be held.",
    image: "/doodle_mountain_1786553782080.png",
    color: "#00E676", // Green
    height: "md:min-h-[460px]",
    rotate: 1,
    button: "Explore Prints"
  }
];

export default function Services() {
  return (
    <section id="services" className="relative py-32 bg-white min-h-[80vh] flex flex-col items-center justify-center z-20 w-full selection:bg-black selection:text-white">

      {/* Decorative Blocky Steps Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] -translate-y-[99%] z-40 pointer-events-none drop-shadow-[0px_-6px_0px_rgba(0,0,0,0.15)]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[90px]">
          <path d="M0 120 L0 40 L400 40 L400 80 L800 80 L800 10 L1200 10 L1200 120 Z" fill="#FFFFFF" />
          <path d="M0 40 L400 40 L400 80 L800 80 L800 10 L1200 10" stroke="black" strokeWidth="8" fill="none" strokeLinejoin="miter" strokeMiterlimit="10" />
        </svg>
      </div>

      {/* Halftone Dot Pattern Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(black 2px, transparent 2px)', backgroundSize: '24px 24px' }} />

      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">

        <FadeIn delay={0.2} direction="up" className="flex flex-col items-center mb-24 relative z-20 w-full">

          <div className="relative mb-14 mt-4">
            <span className="inline-block bg-black text-white font-bebas text-6xl md:text-[100px] px-8 md:px-12 py-2 md:py-3 -rotate-2 shadow-[12px_12px_0px_#FF4D4D] border-[4px] border-black">
              SERVICES
            </span>
            <div className="absolute -right-6 md:-right-10 -top-8 bg-[#FFE500] border-[4px] border-black rounded-full w-20 h-20 flex items-center justify-center font-bebas text-3xl text-black shadow-[4px_4px_0px_#000] rotate-12 z-20 hover:scale-110 transition-transform cursor-crosshair">
              100%
            </div>
            <div className="absolute -left-4 md:-left-6 -bottom-5 bg-[#00E676] border-[4px] border-black px-3 py-1.5 font-bebas text-xl md:text-2xl text-black shadow-[4px_4px_0px_#000] -rotate-6 z-20 hover:scale-110 transition-transform cursor-crosshair">
              TOP TIER
            </div>
          </div>
          
          {/* Premium Minor Subheading */}
          <p className="font-syne text-xl md:text-3xl font-black text-black max-w-5xl text-center leading-[1.3] px-4">
            Delivering high-impact brutalist design solutions that <span className="inline-block bg-[#C499FF] px-3 py-1 border-[3px] border-black shadow-[4px_4px_0px_#000] -rotate-1 mx-1">elevate brands</span>, engage audiences, and refuse to be ignored.
          </p>
        </FadeIn>

        {/* Added group/grid to enable focus dimming effect */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 mt-16 mb-24 md:mb-48 items-start group/grid relative z-20">
          {services.map((svc, i) => (
            <FadeIn key={svc.num} delay={0.3 + i * 0.1} direction="up" className="w-full">
              {/* Dimming effect: fades and desaturates un-hovered cards in the grid */}
              <motion.div
                initial={{ rotate: svc.rotate }}
                whileHover={{ y: -10, scale: 1.02, rotate: 0 }}
                className={`relative flex flex-col border-[4px] border-black p-6 md:p-8 shadow-[12px_12px_0px_#000] hover:shadow-[20px_20px_0px_#000] transition-all duration-300 group cursor-crosshair rounded-xl ${svc.height} group-hover/grid:opacity-60 group-hover/grid:grayscale-[50%] hover:!opacity-100 hover:!grayscale-0`}
                style={{ backgroundColor: svc.color }}
              >
                {/* Top Header with Doodle and Eyes */}
                <div className="flex justify-between items-start mb-4">
                  {/* Illustration (mix-blend-multiply removes the white BG generated by AI) */}
                  <img src={svc.image} alt={svc.tag} className="w-32 h-32 object-contain mix-blend-multiply pointer-events-none drop-shadow-sm" />

                  {/* Cute Eyes Icon */}
                  <div className="opacity-100 flex gap-1 mt-2">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="8" cy="12" r="3" fill="black"></circle>
                      <circle cx="16" cy="12" r="3" fill="black"></circle>
                      <path d="M6 9c1.5 -1.5 2.5 -1.5 4 0"></path>
                      <path d="M14 9c1.5 -1.5 2.5 -1.5 4 0"></path>
                    </svg>
                  </div>
                </div>

                {/* Tag Pill with Blinking Indicator */}
                <div className="self-start border-[2px] border-black rounded-full px-4 py-1.5 mb-6 font-syne font-bold text-sm bg-transparent text-black flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-black animate-pulse"></span>
                  {svc.tag}
                </div>

                <h3 className="font-syne text-2xl md:text-3xl font-black mb-4 leading-[1.1] text-black tracking-tight group-hover:underline decoration-4 underline-offset-4">{svc.title}</h3>

                <p className="font-syne text-sm md:text-base font-bold text-black/80 leading-snug mb-8">
                  {svc.desc}
                </p>

                {/* Brutalist Arrow Button */}
                <div className="mt-auto w-full flex justify-between items-end group/btn pt-4">
                  <div className="relative font-bebas text-2xl md:text-3xl text-black uppercase pb-1 group-hover/btn:pr-6 transition-all duration-300">
                    {svc.button}
                    <div className="absolute bottom-0 left-0 w-full h-[4px] bg-black rounded-full -rotate-2 origin-left transition-all duration-300"></div>
                  </div>
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-black border-[3px] border-black rounded-full flex items-center justify-center text-white shadow-[4px_4px_0px_rgba(255,255,255,1)] -rotate-45 group-hover/btn:scale-110 group-hover/btn:rotate-0 transition-transform duration-300">
                    <FluidArrowRight size={28} />
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Bottom Scrolling Marquee Ribbon */}
      <div className="absolute bottom-[30px] md:bottom-[50px] -left-[5vw] w-[110vw] bg-[#FF4D4D] border-y-[4px] border-black py-6 md:py-10 overflow-hidden flex whitespace-nowrap z-30 rotate-3 origin-center">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 45, ease: "linear", repeat: Infinity }}
          className="flex gap-8 md:gap-12 items-center font-bebas text-6xl md:text-[80px] tracking-widest text-black"
        >
          {Array.from({ length: 6 }).flatMap(() => [
            "AVAILABLE FOR NEW PROJECTS",
            "BRAND IDENTITY",
            "WEB DESIGN",
            "PRINT EDITORIAL"
          ]).map((text, i) => (
            <div key={i} className="flex items-center gap-8 md:gap-12">
              <span style={{ WebkitTextStroke: '2px black' }}>{text}</span>
              <svg className="w-12 h-12 md:w-20 md:h-20 shrink-0 text-[#FFE500] drop-shadow-[4px_4px_0px_#000] -rotate-12" viewBox="0 0 24 24" fill="currentColor" stroke="black" strokeWidth="1.5" strokeLinejoin="round">
                <path d="M14.5 12l5.77-3.33-2-3.46L12.5 8.54V2h-4v6.54L2.73 5.21l-2 3.46L6.5 12l-5.77 3.33 2 3.46L8.5 15.46V22h4v-6.54l5.77 3.33 2-3.46L14.5 12z" />
              </svg>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
