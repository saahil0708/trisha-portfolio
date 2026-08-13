import { FadeIn } from "@/animations/fade_in"

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Founder, Rivera Tech",
    text: "Working with them completely changed the trajectory of our brand. The brutalist design approach cut through the noise and got us noticed instantly. Absolutely unparalleled creativity.",
    color: "bg-[#00E676]",
    rotation: "-rotate-2"
  },
  {
    name: "Samantha Lee",
    role: "Creative Director",
    text: "They don't just make things look good; they create digital experiences that punch you right in the face (in a good way!). Our engagement skyrocketed.",
    color: "bg-[#FFE500]",
    rotation: "rotate-3"
  },
  {
    name: "Marcus Johnson",
    role: "CEO, NextGen Startups",
    text: "Bold, unapologetic, and highly effective. The attention to detail in the micro-animations and typography is what makes their work stand out from every generic agency out there.",
    color: "bg-[#C499FF]",
    rotation: "-rotate-1"
  },
  {
    name: "Elena Rostova",
    role: "Indie Game Developer",
    text: "I needed a portfolio that matched the chaotic energy of my games. They delivered something so uniquely aggressive and beautiful. 10/10 would hire again.",
    color: "bg-[#FF4D4D]",
    rotation: "rotate-2"
  }
]

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-32 bg-[#C499FF] flex flex-col items-center justify-center z-20 w-full overflow-hidden border-t-[4px] border-black">
      {/* Comic Action Stripes Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 40px, transparent 40px, transparent 80px)' }} />
      <div className="w-full max-w-7xl mx-auto px-6 relative z-10">

        <FadeIn delay={0.2} direction="up" className="flex flex-col items-center mb-24 relative z-20 w-full">
          <div className="relative mb-14 mt-4 text-center">
            <span className="inline-block bg-[#FFE500] text-black font-bebas text-5xl md:text-[80px] px-8 md:px-12 py-2 md:py-3 -rotate-2 shadow-[12px_12px_0px_#00E676] border-[4px] border-black">
              WORD ON THE STREET!
            </span>
            <div className="absolute -right-6 md:-right-12 -top-8 md:-top-12 bg-[#FF4D4D] border-[4px] border-black rounded-full w-20 h-20 md:w-28 md:h-28 flex items-center justify-center rotate-12 z-20 shadow-[6px_6px_0px_#000]">
              <span className="font-bebas text-3xl md:text-5xl text-white italic font-black">POW!</span>
            </div>
          </div>

          <p className="font-syne text-xl md:text-3xl font-black text-black max-w-4xl text-center leading-[1.3] px-4">
            Don't just take my word for it. Here's what <span className="inline-block bg-[#FF4D4D] text-black px-3 py-1 border-[3px] border-black shadow-[4px_4px_0px_#000] rotate-1 mx-1">the clients</span> have to say.
          </p>
        </FadeIn>

        <div className="flex flex-col items-center max-w-4xl mx-auto -space-y-2 md:-space-y-3 relative z-20 mt-20 md:mt-32">
          {testimonials.map((test, i) => {
            const avatarColors = ["bg-[#FF6B35]", "bg-[#8CC63F]", "bg-[#008DFF]", "bg-[#FF99E6]"];
            const aColor = avatarColors[i % avatarColors.length];

            return (
              <FadeIn key={i} delay={0.3 + i * 0.1} direction="up" className="w-full relative" style={{ zIndex: 10 + i }}>
                <div
                  className={`${test.color} border-[4px] border-black rounded-tr-3xl rounded-tl-3xl rounded-br-3xl rounded-bl-none p-6 md:p-8 shadow-[12px_12px_0px_#000] flex flex-col md:flex-row items-start md:items-center gap-6 ${test.rotation} hover:scale-[1.03] hover:-translate-y-2 hover:rotate-0 transition-all duration-300 relative group`}
                >
                  <div className={`shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-white font-bebas text-4xl md:text-5xl font-bold border-[4px] border-black shadow-[6px_6px_0px_#000] ${aColor} group-hover:rotate-12 transition-transform duration-300`}>
                    {test.name.charAt(0)}
                  </div>

                  <div className="flex-grow flex flex-col pr-0 md:pr-24">
                    <h3 className="font-bebas text-2xl md:text-4xl tracking-wide text-black">{test.name}</h3>
                    <p className="text-black/70 font-flexa font-medium text-sm md:text-base mb-2">{test.role}</p>
                    <p className="font-flexa text-sm md:text-lg font-medium text-black/90 leading-snug">
                      {test.text}
                    </p>
                  </div>

                  <div className="absolute -top-4 -right-4 bg-black text-white px-4 py-2 rounded-xl flex items-center gap-1 border-[4px] border-black shadow-[6px_6px_0px_#FF99E6] rotate-6 group-hover:-rotate-6 transition-transform duration-300">
                    <svg className="w-5 h-5 text-[#FFE500]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="font-bebas text-xl md:text-2xl mt-1">5/5</span>
                  </div>

                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
