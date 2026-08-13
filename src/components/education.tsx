import { FadeIn } from "@/animations/fade_in";
import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="relative py-32 bg-[#4D79FF] min-h-[100vh] flex flex-col items-center justify-center z-20 w-full selection:bg-[#FFE500] selection:text-black">

      {/* Decorative Angled Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] -translate-y-[99%] z-40 pointer-events-none drop-shadow-[0px_-6px_0px_rgba(0,0,0,0.15)]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[100px]">
          <path d="M0 120 L1200 16.48 L1200 120 Z" fill="#4D79FF" />
          <path d="M0 120 L1200 16.48" stroke="black" strokeWidth="8" fill="none" />
        </svg>
      </div>

      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'linear-gradient(black 2px, transparent 2px), linear-gradient(90deg, black 2px, transparent 2px)', backgroundSize: '50px 50px' }} />

      <div className="w-full max-w-[90rem] mx-auto px-6 relative z-10 flex flex-col items-center">

        <FadeIn delay={0.2} direction="up" className="w-full">
          <div className="flex flex-col items-center mb-28 relative">
            <span className="relative inline-block bg-[#FF4D4D] border-[4px] border-black px-12 py-4 rotate-2 shadow-[12px_12px_0px_#000]">
              <h2 className="font-bebas text-7xl md:text-[130px] text-white leading-none tracking-wider" style={{ WebkitTextStroke: '2px black' }}>
                EDUCATION
              </h2>
            </span>

            {/* Fun sticker attached to title */}
            <div className="absolute -right-6 -top-6 bg-[#FFE500] border-[3px] border-black rounded-full w-20 h-20 flex items-center justify-center text-3xl shadow-[4px_4px_0px_#000] animate-[spin_10s_linear_infinite] z-20">
              🌟
            </div>
          </div>
        </FadeIn>

        {/* Changed gap and alignments for a premium, uneven scattered layout */}
        <div className="flex flex-col md:flex-row justify-center items-center md:items-stretch gap-12 md:gap-8 lg:gap-12 w-full max-w-7xl relative z-30">

          {/* Primary School Ticket */}
          <FadeIn delay={0.3} direction="up" className="w-full md:w-1/3 md:-mt-12">
            <motion.div
              whileHover={{ rotate: -2, y: -20 }}
              initial={{ rotate: -6 }}
              className="relative h-full bg-[#FFE500] border-[4px] border-black flex flex-col shadow-[12px_12px_0px_#000] hover:shadow-[24px_24px_0px_#000] transition-shadow duration-300 ease-out cursor-crosshair"
            >
              <div className="p-6 md:p-8 flex-grow flex flex-col relative overflow-hidden">
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <span className="font-syne font-black text-xl uppercase tracking-widest border-b-[3px] border-black pb-1">PASS / 01</span>
                    <p className="font-mono text-xs font-bold mt-2 opacity-70">NO: 001-2005</p>
                  </div>
                  <div className="w-12 h-12 bg-white border-[3px] border-black rounded-full flex items-center justify-center text-2xl shadow-[4px_4px_0px_#000]">
                    🖍️
                  </div>
                </div>

                <h3 className="font-bebas text-5xl md:text-6xl text-black leading-none mb-4 uppercase">Primary School</h3>
                <p className="font-syne text-lg md:text-xl font-bold border-l-[6px] border-black pl-4 text-black">Local Primary Academy</p>

                {/* Stamp */}
                <div className="absolute right-2 top-1/2 opacity-80 rotate-[20deg] pointer-events-none border-[4px] border-red-500 rounded-md p-1">
                  <div className="border-[2px] border-red-500 text-red-500 font-bebas text-3xl px-3 py-1 rounded-sm">COMPLETED</div>
                </div>
              </div>

              {/* Dashed Tear Line */}
              <div className="w-full border-t-[4px] border-black border-dashed relative"></div>

              {/* Bottom Tear-off Section */}
              <div className="p-6 flex justify-between items-center bg-white border-t-[4px] border-black text-black">
                <div className="font-mono text-sm font-bold flex flex-col">
                  <span>ADMITTED: 2005</span>
                  <span>GRADUATED: 2012</span>
                </div>
                {/* Fake Barcode */}
                <div className="flex gap-[3px] h-10 opacity-80">
                  <div className="w-[3px] h-full bg-black"></div>
                  <div className="w-[6px] h-full bg-black"></div>
                  <div className="w-[2px] h-full bg-black"></div>
                  <div className="w-[8px] h-full bg-black"></div>
                  <div className="w-[3px] h-full bg-black"></div>
                  <div className="w-[5px] h-full bg-black"></div>
                  <div className="w-[2px] h-full bg-black"></div>
                </div>
              </div>
            </motion.div>
          </FadeIn>

          {/* Secondary School Ticket */}
          <FadeIn delay={0.5} direction="up" className="w-full md:w-1/3 md:mt-16">
            <motion.div
              whileHover={{ rotate: 1, y: -20 }}
              initial={{ rotate: 4 }}
              className="relative h-full bg-[#FF99E6] border-[4px] border-black flex flex-col shadow-[12px_12px_0px_#000] hover:shadow-[24px_24px_0px_#000] transition-shadow duration-300 ease-out cursor-crosshair"
            >
              <div className="p-6 md:p-8 flex-grow flex flex-col relative overflow-hidden">
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <span className="font-syne font-black text-xl uppercase tracking-widest border-b-[3px] border-black pb-1">PASS / 02</span>
                    <p className="font-mono text-xs font-bold mt-2 opacity-70">NO: 002-2012</p>
                  </div>
                  <div className="w-12 h-12 bg-white border-[3px] border-black rounded-full flex items-center justify-center text-2xl shadow-[4px_4px_0px_#000]">
                    🎒
                  </div>
                </div>

                <h3 className="font-bebas text-5xl md:text-6xl text-black leading-none mb-4 uppercase">Secondary School</h3>
                <p className="font-syne text-lg md:text-xl font-bold border-l-[6px] border-black pl-4 text-black">Regional High School</p>

                {/* Badges */}
                <div className="mt-8 flex flex-wrap gap-2">
                  <span className="bg-black text-white px-3 py-1 font-syne text-sm font-bold shadow-[2px_2px_0px_rgba(255,255,255,0.5)]">🎨 Arts</span>
                  <span className="bg-white text-black border-[2px] border-black px-3 py-1 font-syne text-sm font-bold shadow-[2px_2px_0px_#000]">✍️ Design</span>
                </div>
              </div>

              <div className="w-full border-t-[4px] border-black border-dashed relative"></div>

              <div className="p-6 flex justify-between items-center bg-white border-t-[4px] border-black text-black">
                <div className="font-mono text-sm font-bold flex flex-col">
                  <span>ADMITTED: 2012</span>
                  <span>GRADUATED: 2017</span>
                </div>
                <div className="flex gap-[3px] h-10 opacity-80">
                  <div className="w-[5px] h-full bg-black"></div>
                  <div className="w-[2px] h-full bg-black"></div>
                  <div className="w-[7px] h-full bg-black"></div>
                  <div className="w-[3px] h-full bg-black"></div>
                  <div className="w-[5px] h-full bg-black"></div>
                  <div className="w-[2px] h-full bg-black"></div>
                  <div className="w-[4px] h-full bg-black"></div>
                </div>
              </div>
            </motion.div>
          </FadeIn>

          {/* College Ticket */}
          <FadeIn delay={0.7} direction="up" className="w-full md:w-1/3 md:-mt-6">
            <motion.div
              whileHover={{ rotate: -1, y: -20 }}
              initial={{ rotate: -3 }}
              className="relative h-full bg-[#A855F7] border-[4px] border-black flex flex-col shadow-[12px_12px_0px_#000] hover:shadow-[24px_24px_0px_#000] transition-shadow duration-300 ease-out cursor-crosshair"
            >
              <div className="p-6 md:p-8 flex-grow flex flex-col relative overflow-hidden">
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <span className="font-syne font-black text-xl uppercase tracking-widest border-b-[3px] border-black pb-1 text-white">PASS / 03</span>
                    <p className="font-mono text-xs font-bold mt-2 text-white opacity-90">NO: 003-2017</p>
                  </div>
                  <div className="w-12 h-12 bg-white border-[3px] border-black rounded-full flex items-center justify-center text-2xl shadow-[4px_4px_0px_#000]">
                    🎓
                  </div>
                </div>

                <h3 className="font-bebas text-5xl md:text-6xl text-white leading-none mb-4 uppercase" style={{ WebkitTextStroke: '1.5px black' }}>College & Uni</h3>
                <p className="font-syne text-lg md:text-xl font-bold border-l-[6px] border-black pl-4 text-white">University of Graphic Arts</p>

                <div className="mt-8 relative">
                  <div className="absolute inset-0 bg-black translate-x-1 translate-y-1 rounded-sm"></div>
                  <div className="relative bg-[#FFE500] border-[3px] border-black text-black px-4 py-2 font-syne font-bold text-center uppercase -rotate-2">
                    BDes Visual Comm.
                  </div>
                </div>
              </div>

              <div className="w-full border-t-[4px] border-black border-dashed relative"></div>

              <div className="p-6 flex justify-between items-center bg-white border-t-[4px] border-black text-black">
                <div className="font-mono text-sm font-bold flex flex-col">
                  <span>ADMITTED: 2017</span>
                  <span>GRADUATED: 2021</span>
                </div>
                <div className="flex gap-[3px] h-10 opacity-80">
                  <div className="w-[2px] h-full bg-black"></div>
                  <div className="w-[8px] h-full bg-black"></div>
                  <div className="w-[3px] h-full bg-black"></div>
                  <div className="w-[4px] h-full bg-black"></div>
                  <div className="w-[2px] h-full bg-black"></div>
                  <div className="w-[6px] h-full bg-black"></div>
                  <div className="w-[3px] h-full bg-black"></div>
                </div>
              </div>
            </motion.div>
          </FadeIn>

        </div>
      </div>
    </section>
  )
}
