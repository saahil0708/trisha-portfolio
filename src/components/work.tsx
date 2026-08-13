import { useEffect, useRef, useState } from "react";
import { FadeIn } from "@/animations/fade_in";

const projects = [
  {
    title: "SODA POP SURGE",
    type: "POSTER DESIGN",
    image: "/portfolio_soda_1786538304402.png",
    color: "#FF4D4D"
  },
  {
    title: "Y2K CYBER ARCHIVE",
    type: "WEB AESTHETICS",
    image: "/portfolio_y2k_1786538324269.png",
    color: "#A855F7"
  },
  {
    title: "STREETWEAR MASCOT",
    type: "BRAND IDENTITY",
    image: "/portfolio_mascot_1786538437130.png",
    color: "#FFE500"
  },
  {
    title: "NEON TYPE MAG",
    type: "EDITORIAL LAYOUT",
    image: "/portfolio_magazine_1786538475882.png",
    color: "#FF99E6"
  }
];

const duplicatedProjects = [...projects, ...projects, ...projects, ...projects];

export default function Work() {
  const scrollX = useRef(0);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [dimensions, setDimensions] = useState({ w: 1920, cx: 960 });

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        w: window.innerWidth,
        cx: window.innerWidth / 2
      });
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();

    const isMobile = dimensions.w < 768;
    const CARD_WIDTH = isMobile ? 300 : 450;
    const GAP = isMobile ? 64 : 128;
    const TOTAL_ITEM_WIDTH = CARD_WIDTH + GAP;
    const TOTAL_WIDTH = TOTAL_ITEM_WIDTH * duplicatedProjects.length;
    const dipDepth = isMobile ? 60 : 120;

    const animate = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;

      // Move 60 pixels per second leftwards continuously
      scrollX.current -= (60 * delta) / 1000;

      cardsRef.current.forEach((card, idx) => {
        if (!card) return;

        let x = (idx * TOTAL_ITEM_WIDTH + scrollX.current) % TOTAL_WIDTH;
        if (x < -TOTAL_ITEM_WIDTH) x += TOTAL_WIDTH;

        // Calculate physics for the Parabola (Zipline)
        const cardCenter = x + CARD_WIDTH / 2;

        // Parabola mapping to an SVG Quadratic Bezier Curve.
        const y = dipDepth * (1 - Math.pow((cardCenter - dimensions.cx) / dimensions.cx, 2));

        // Calculate the derivative slope so the clip mathematically rotates to match the string curve
        const slope = -2 * dipDepth / Math.pow(dimensions.cx, 2) * (cardCenter - dimensions.cx);
        const physicsAngle = Math.atan(slope) * (180 / Math.PI);

        // Add some organic character rotation
        const organicRotations = [-2, 3, -1, 2];
        const finalAngle = physicsAngle + organicRotations[idx % organicRotations.length];

        // Apply physical translations to the wrapper
        card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${finalAngle}deg)`;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [dimensions.cx, dimensions.w]);

  const dipDepth = dimensions.w < 768 ? 60 : 120;

  return (
    <section id="work" className="relative py-32 bg-[#00E676] min-h-[100vh] flex flex-col items-center justify-center overflow-hidden z-10 w-full selection:bg-black selection:text-white">

      {/* Decorative Jagged Divider from Education Section */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] -translate-y-[99%] z-40 pointer-events-none drop-shadow-[0px_-6px_0px_rgba(0,0,0,0.15)]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[90px]">
          <path d="M0 120 L0 16.48 L100 90 L200 16.48 L300 90 L400 16.48 L500 90 L600 16.48 L700 90 L800 16.48 L900 90 L1000 16.48 L1100 90 L1200 16.48 L1200 120 Z" fill="#00E676" />
          <path d="M0 16.48 L100 90 L200 16.48 L300 90 L400 16.48 L500 90 L600 16.48 L700 90 L800 16.48 L900 90 L1000 16.48 L1100 90 L1200 16.48" stroke="black" strokeWidth="8" fill="none" strokeLinejoin="miter" strokeMiterlimit="10" />
        </svg>
      </div>

      {/* Brutalist Checkerboard Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.07]" style={{ backgroundImage: 'conic-gradient(#000 90deg, transparent 90deg 180deg, #000 180deg 270deg, transparent 270deg 360deg)', backgroundSize: '64px 64px' }} />

      <div className="w-full relative z-10 flex flex-col items-center">

        <FadeIn delay={0.2} direction="up" className="w-full flex justify-center">
          <div className="flex flex-col items-center mb-1 relative max-w-7xl px-6">
            <span className="relative inline-block bg-white border-[4px] border-black px-12 py-4 -rotate-2 shadow-[12px_12px_0px_#000]">
              <h2 className="font-bebas text-7xl md:text-[130px] text-black leading-none tracking-wider">
                SELECTED WORK
              </h2>
            </span>

            <p className="font-syne text-xl md:text-3xl font-black text-black mt-10 text-center max-w-3xl leading-snug relative z-10">
              A handpicked selection of our most <span className="inline-block bg-[#FFE500] px-2 py-1 border-[3px] border-black shadow-[4px_4px_0px_#000] -rotate-2 mx-1">unhinged</span> and visually aggressive digital experiences.
            </p>

            <div className="absolute -left-4 md:-left-10 top-0 bg-[#4D79FF] border-[3px] border-black rounded-full w-20 h-20 md:w-24 md:h-24 flex items-center justify-center shadow-[4px_4px_0px_#000] -rotate-12 z-20 hover:rotate-[360deg] transition-transform duration-700">
              <span className="font-bebas text-3xl md:text-4xl text-white">100%</span>
            </div>
          </div>
        </FadeIn>

        {/* Dynamic Physics Zipline Canvas */}
        <div className="relative w-[100vw] left-1/2 -translate-x-1/2 h-[600px] md:h-[800px] overflow-hidden group mt-10">

          {/* The Single Massive SVG Zipline String */}
          <svg className="absolute top-10 left-0 w-full h-[300px] pointer-events-none z-10 overflow-visible" preserveAspectRatio="none">
            {/* Harsh Brutalist Drop Shadow */}
            <path d={`M 0 0 Q ${dimensions.cx} ${dipDepth * 2} ${dimensions.w} 0`} fill="none" stroke="rgba(0,0,0,0.2)" strokeWidth="12" transform="translate(8, 12)" strokeLinecap="round" />

            {/* Thick Black Outline */}
            <path d={`M 0 0 Q ${dimensions.cx} ${dipDepth * 2} ${dimensions.w} 0`} fill="none" stroke="black" strokeWidth="14" strokeLinecap="round" />

            {/* Inner Cartoon Rope Core */}
            <path d={`M 0 0 Q ${dimensions.cx} ${dipDepth * 2} ${dimensions.w} 0`} fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" />

            {/* Rope Texture (Dashes) to make it look like a twisted cartoon rope */}
            <path d={`M 0 0 Q ${dimensions.cx} ${dipDepth * 2} ${dimensions.w} 0`} fill="none" stroke="black" strokeWidth="6" strokeDasharray="4 20" strokeLinecap="round" />
          </svg>

          {/* Cards Container */}
          <div className="absolute top-10 left-0 w-full h-full">
            {duplicatedProjects.map((project, idx) => {
              return (
                <div
                  key={`${project.title}-${idx}`}
                  ref={el => { cardsRef.current[idx] = el; }}
                  // Transform origin aligns perfectly with the center hole in the clip (12px down)
                  className="absolute top-[-10px] left-0 w-[300px] md:w-[450px] flex flex-col items-center pointer-events-auto origin-[50%_12px] will-change-transform group/wrapper z-20 cursor-crosshair"
                >

                  {/* The Hanging Clip */}
                  <div
                    className="relative w-8 h-12 border-[3px] border-black rounded-sm z-30 shadow-[3px_3px_0px_rgba(0,0,0,1)] flex flex-col items-center justify-start pt-2 origin-top -mb-4"
                    style={{ backgroundColor: project.color }}
                  >
                    <div className="w-3 h-3 bg-white border-[2px] border-black rounded-full shadow-[inset_1px_1px_0px_rgba(0,0,0,0.2)]"></div>
                  </div>

                  {/* Scaling Wrapper for Hover Effects */}
                  <div className="w-full h-full transition-transform duration-300 ease-out">
                    {/* Polaroid Frame (The Hanging Card) */}
                    <div className="bg-white border-[4px] border-black p-4 pb-8 md:p-6 md:pb-12 shadow-[12px_12px_0px_#000] group-hover/wrapper:shadow-[28px_28px_0px_#000] transition-shadow duration-300 relative flex flex-col h-full mt-4">

                      {/* Image Container */}
                      <div className="w-full aspect-[4/3] border-[4px] border-black overflow-hidden relative mb-6">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover/wrapper:scale-110 transition-transform duration-700 ease-in-out pointer-events-none"
                          draggable="false"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover/wrapper:bg-black/10 transition-colors duration-300 pointer-events-none"></div>
                      </div>

                      {/* Meta Info */}
                      <div className="flex justify-between items-end mt-auto">
                        <div>
                          <h3 className="font-bebas text-4xl md:text-5xl text-black leading-none uppercase">{project.title}</h3>
                          <p className="font-syne text-md md:text-xl font-bold mt-2" style={{ color: project.color }}>
                            {project.type}
                          </p>
                        </div>

                        {/* Fake Barcode */}
                        <div className="hidden md:flex gap-1 h-8 opacity-60">
                          <div className="w-1 h-full bg-black"></div>
                          <div className="w-2 h-full bg-black"></div>
                          <div className="w-1 h-full bg-black"></div>
                          <div className="w-3 h-full bg-black"></div>
                          <div className="w-1 h-full bg-black"></div>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* View More Button */}
        <FadeIn delay={0.4} direction="up" className="w-full flex justify-center mt-12 mb-8 z-20 relative">
          <button className="bg-white text-black font-bebas text-4xl md:text-5xl px-12 py-4 md:py-6 border-[4px] border-black shadow-[8px_8px_0px_#000] hover:shadow-[16px_16px_0px_#000] hover:-translate-y-2 hover:-rotate-2 transition-all duration-300 uppercase flex items-center gap-4 group">
            <span className="relative z-10">VIEW ALL ARCHIVES</span>
            <div className="w-8 h-8 md:w-10 md:h-10 bg-[#FF4D4D] border-[3px] border-black rounded-full flex items-center justify-center group-hover:rotate-90 transition-transform duration-300">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14"></path>
                <path d="M12 5v14"></path>
              </svg>
            </div>
          </button>
        </FadeIn>

      </div>
    </section>
  );
}
