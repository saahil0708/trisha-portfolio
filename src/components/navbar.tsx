import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-scroll";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { name: "About", to: "about" },
    { name: "Services", to: "services" },
    { name: "Skills", to: "skills" },
    { name: "My Work", to: "work" },
    { name: "Education", to: "education" },
    { name: "Testimonials", to: "testimonials" }
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 w-full z-[100] flex flex-col px-6 py-4 mix-blend-difference md:mix-blend-normal pointer-events-none"
    >
      <div className="flex items-center justify-between w-full relative pointer-events-auto">
        
        {/* Left Menu Button & Dropdown Container */}
        <div className="relative">
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-3 bg-white border-2 border-black rounded-full pr-5 p-1 group hover:shadow-[4px_4px_0px_#000] transition-all duration-300 relative z-50"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 border-black transition-all duration-500 ${isOpen ? 'bg-[#FF4D4D] rotate-90' : 'bg-[#FFE500] group-hover:rotate-180'}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="3" strokeLinecap="square">
                {isOpen ? (
                  <>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                    <line x1="6" y1="18" x2="18" y2="6"></line>
                  </>
                ) : (
                  <>
                    <line x1="4" y1="8" x2="20" y2="8"></line>
                    <line x1="4" y1="16" x2="20" y2="16"></line>
                  </>
                )}
              </svg>
            </div>
            <span className="font-bebas text-lg uppercase text-black tracking-[1px] translate-y-[2px]">{isOpen ? 'Close' : 'Menu'}</span>
          </button>

          {/* Cartoony Dropdown Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute top-full left-0 mt-4 bg-white border-[3px] border-black rounded-[2rem] p-3 shadow-[8px_8px_0px_#000] min-w-[260px] flex flex-col gap-1 z-40"
              >
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 + 0.1 }}
                  >
                    <Link
                      to={link.to}
                      smooth={true}
                      duration={500}
                      offset={-50}
                      onClick={() => setIsOpen(false)}
                      className="cursor-pointer flex items-center justify-between group font-syne font-bold text-xl text-black hover:bg-[#FFE500] hover:translate-x-2 border-2 border-transparent hover:border-black rounded-xl transition-all px-4 py-3"
                    >
                      <div className="flex items-center gap-2">
                        <span className="tracking-normal">{link.name}</span>
                      </div>
                      <svg className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-4 group-hover:translate-x-0" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="3" strokeLinecap="square"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {/* Right Contact Button */}
        <Link 
          to="contact" 
          smooth={true} 
          duration={500} 
          className="cursor-pointer bg-white border-2 border-black rounded-full px-6 py-[10px] font-bebas text-lg uppercase text-black tracking-[1px] hover:shadow-[4px_4px_0px_#000] transition-all duration-300"
        >
          <span className="translate-y-[2px] block">Contact Us</span>
        </Link>

      </div>
    </motion.nav>
  );
}
