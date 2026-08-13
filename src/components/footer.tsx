import { FadeIn } from "@/animations/fade_in"
import { FaTwitter, FaLinkedin, FaInstagram, FaEnvelope, FaHeart } from "react-icons/fa"
import { Link } from "react-scroll"
import { FluidArrowRight } from "@/utils/fluid_arrow"
import { motion } from "framer-motion"

const Footer = () => {
  return (
    <footer className="relative bg-black text-white pt-24 pb-12 px-6 flex flex-col items-center border-t-[8px] border-black z-20 overflow-hidden">
      {/* Cartoon Halftone Background */}
      <div className="absolute inset-0 pointer-events-none opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #666 3px, transparent 3px)', backgroundSize: '28px 28px' }} />

      <div className="w-full max-w-6xl mx-auto relative z-10 flex flex-col items-center">
        
        <FadeIn delay={0.1} direction="up" className="w-full flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 mb-16 border-b-[4px] border-white/20 pb-12">
          
          <div className="flex-1 max-w-3xl text-center lg:text-left">
            <h2 className="font-bebas text-5xl md:text-7xl lg:text-[85px] text-white tracking-wide leading-[1] drop-shadow-[4px_4px_0px_rgba(0,0,0,0.5)]">
              BUILDING THINGS THAT DON'T JUST LOOK GOOD, BUT <br className="hidden lg:block" />
              <span className="inline-block bg-[#00E5FF] text-black px-4 md:px-6 py-1 md:py-2 border-[4px] border-white rounded-2xl shadow-[8px_8px_0px_#FF4D4D] -rotate-3 hover:rotate-3 transition-transform duration-300 mx-2 mt-4 lg:mt-6 cursor-pointer">ACTUALLY WORK</span>
            </h2>
          </div>
          
          <div className="flex flex-col gap-4 w-full lg:w-auto items-center lg:items-end shrink-0 pt-2">
            <div className="grid grid-cols-2 gap-4 w-full max-w-[400px]">
              {[
                { name: 'Twitter', icon: FaTwitter, color: 'bg-[#FFE500]' },
                { name: 'LinkedIn', icon: FaLinkedin, color: 'bg-[#00E676]' },
                { name: 'Instagram', icon: FaInstagram, color: 'bg-[#00E5FF]' },
                { name: 'Email', icon: FaEnvelope, color: 'bg-[#FF4D4D]' }
              ].map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className={`flex items-center justify-center gap-2 font-bebas text-xl md:text-2xl px-4 py-4 border-[3px] border-black rounded-xl text-black transition-all duration-300 shadow-[6px_6px_0px_#fff] hover:-translate-y-2 hover:shadow-[8px_8px_0px_#fff] hover:rotate-3 ${social.color}`}
                >
                  <social.icon className="w-5 h-5 md:w-6 md:h-6" />
                  {social.name}
                </a>
              ))}
            </div>
            <Link
              to="work"
              smooth={true}
              duration={500}
              offset={-50}
              className="cursor-pointer flex items-center justify-center gap-3 w-full max-w-[400px] font-bebas text-2xl md:text-3xl px-8 py-4 border-[4px] border-black rounded-2xl text-black transition-all duration-300 shadow-[8px_8px_0px_#fff] hover:-translate-y-2 hover:shadow-[12px_12px_0px_#fff] hover:-rotate-3 bg-[#C499FF] mt-2"
            >
              VIEW MY WORK
              <FluidArrowRight className="w-6 h-6 md:w-7 md:h-7" />
            </Link>
          </div>
          
        </FadeIn>

        {/* Huge Animated Cartoon Text */}
        <div className="w-full mt-8 md:mt-12 mb-16 flex justify-center overflow-visible pointer-events-none opacity-90 relative">
          <h1 className="font-bebas text-[35vw] md:text-[28vw] leading-[0.75] flex select-none whitespace-nowrap [-webkit-text-stroke:4px_black] md:[-webkit-text-stroke:8px_black] drop-shadow-[10px_10px_0px_#FF4D4D]">
            {"TRISHA".split("").map((char, index) => (
              <motion.span
                key={index}
                animate={{
                  y: [0, -30, 0],
                  rotate: [index % 2 === 0 ? -6 : 6, index % 2 === 0 ? 6 : -6, index % 2 === 0 ? -6 : 6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.15,
                }}
                className={`inline-block ${
                  index % 3 === 0 ? 'text-[#FFE500]' : index % 3 === 1 ? 'text-[#00E5FF]' : 'text-[#00E676]'
                }`}
              >
                {char}
              </motion.span>
            ))}
          </h1>
        </div>

        <FadeIn delay={0.3} direction="up" className="w-full flex flex-col md:flex-row justify-between items-center gap-6 border-t-[4px] border-white/20 pt-8 mt-auto text-center md:text-left">
          <p className="font-flexa font-medium text-lg md:text-xl text-gray-400 md:w-1/3">
            © {new Date().getFullYear()} Trisha. All rights reserved.
          </p>
          
          <p className="font-flexa font-medium text-lg md:text-xl text-gray-300 flex items-center justify-center gap-2 md:w-1/3">
            Developed with <FaHeart className="text-[#FF4D4D] w-5 h-5" /> by <span className="font-bebas text-2xl tracking-wide text-white">SAAHIL</span>
          </p>
          
          <div className="flex justify-center md:justify-end md:w-1/3">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex items-center gap-2 font-bebas text-2xl md:text-3xl bg-white text-black px-6 py-3 border-[3px] border-black rounded-xl shadow-[4px_4px_0px_#fff] hover:-translate-y-1 hover:shadow-[6px_6px_0px_#FFE500] hover:bg-[#FFE500] hover:text-black transition-all duration-300"
            >
            BACK TO TOP
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </button>
          </div>
        </FadeIn>

      </div>
    </footer>
  )
}

export default Footer
