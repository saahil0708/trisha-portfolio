import { FadeIn } from "@/animations/fade_in"

const Contact = () => {
  return (
    <section id="contact" className="relative py-32 bg-[#00E5FF] flex flex-col items-center justify-center z-20 w-full overflow-hidden border-t-[4px] border-black">
      {/* Background Graphic */}
      <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: 'repeating-conic-gradient(from 0deg at 50% 20%, #000 0deg 8deg, transparent 8deg 16deg)' }} />

      <div className="w-full max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center">

        <FadeIn delay={0.2} direction="up" className="flex flex-col items-center mb-16 relative w-full">
          <div className="relative mb-6 text-center">
            <span className="inline-block bg-[#00E676] text-black font-bebas text-5xl md:text-[80px] px-8 md:px-12 py-2 md:py-3 rotate-1 shadow-[12px_12px_0px_#C499FF] border-[4px] border-black">
              LET'S TALK!
            </span>
            <div className="absolute -left-6 md:-left-12 -bottom-8 bg-[#FFE500] border-[4px] border-black rounded-full w-20 h-20 md:w-24 md:h-24 flex items-center justify-center -rotate-12 z-20 shadow-[6px_6px_0px_#000]">
              <span className="font-bebas text-3xl md:text-5xl text-black">YO</span>
            </div>
          </div>
          <p className="font-syne text-lg md:text-2xl font-black text-black text-center max-w-2xl px-4 mt-6">
            Got a crazy idea? Need something built <span className="inline-block bg-[#FF99E6] text-black px-2 py-0 border-[3px] border-black shadow-[4px_4px_0px_#000] -rotate-2 mx-1">yesterday</span>? Drop a message below and let's make it happen.
          </p>
        </FadeIn>

        <FadeIn delay={0.4} direction="up" className="w-full relative z-20">
          <form className="bg-white border-[4px] border-black p-6 md:p-12 shadow-[16px_16px_0px_#FF4D4D] relative" onSubmit={(e) => e.preventDefault()}>
            <div className="flex flex-col gap-6 md:gap-8">

              <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                <div className="flex-1 flex flex-col gap-2">
                  <label htmlFor="name" className="font-bebas text-2xl md:text-3xl text-black">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Bruce Wayne"
                    className="w-full bg-[#f4f4f4] border-[3px] border-black p-4 font-flexa font-medium text-lg focus:outline-none focus:bg-[#FFE500] focus:shadow-[6px_6px_0px_#000] transition-all"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  <label htmlFor="email" className="font-bebas text-2xl md:text-3xl text-black">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="bruce@wayne.com"
                    className="w-full bg-[#f4f4f4] border-[3px] border-black p-4 font-flexa font-medium text-lg focus:outline-none focus:bg-[#00E676] focus:shadow-[6px_6px_0px_#000] transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-bebas text-2xl md:text-3xl text-black">The Master Plan</label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="So, here's the deal..."
                  className="w-full bg-[#f4f4f4] border-[3px] border-black p-4 font-flexa font-medium text-lg focus:outline-none focus:bg-[#C499FF] focus:shadow-[6px_6px_0px_#000] transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white font-bebas text-4xl md:text-5xl py-4 md:py-6 mt-4 border-[4px] border-black shadow-[8px_8px_0px_#00E676] hover:bg-[#FFE500] hover:text-black hover:shadow-[12px_12px_0px_#FF4D4D] hover:-translate-y-2 hover:rotate-1 transition-all duration-300"
              >
                SEND IT!
              </button>
            </div>
          </form>
        </FadeIn>
      </div>
    </section>
  )
}

export default Contact
