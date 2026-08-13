import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { FadeIn } from "@/animations/fade_in";
import Matter from "matter-js";

const skills = [
  { name: "Photoshop", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/photoshop/photoshop-plain.svg" },
  { name: "Illustrator", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/illustrator/illustrator-plain.svg" },
  { name: "Premiere Pro", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/premierepro/premierepro-plain.svg" },
  { name: "Figma", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" },
  { name: "CorelDraw", iconUrl: "https://cdn.simpleicons.org/coreldraw/43B02A" },
  { name: "After Effects", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/aftereffects/aftereffects-plain.svg" },
  { name: "Canva", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg" }
];

export default function Skills() {
  const windowRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(windowRef, { once: true, amount: 0.3 });
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const engineRef = useRef<Matter.Engine | null>(null);

  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [isClosed, setIsClosed] = useState(false);

  useEffect(() => {
    if (!windowRef.current || isClosed || isMinimized || !isInView) return;

    const Engine = Matter.Engine,
      Runner = Matter.Runner,
      MouseConstraint = Matter.MouseConstraint,
      Mouse = Matter.Mouse,
      World = Matter.World,
      Bodies = Matter.Bodies;

    // Create engine
    const engine = Engine.create();
    engineRef.current = engine;
    const world = engine.world;

    const width = windowRef.current.clientWidth;
    const height = windowRef.current.clientHeight;

    // Create bodies for each skill
    const itemWidth = 128;
    const itemHeight = 128;

    const bodies = skills.map((_, i) => {
      // distribute them horizontally and a bit vertically staggered
      const startX = Math.max(itemWidth, Math.min(width - itemWidth, (width / skills.length) * i + itemWidth / 2));
      const startY = -itemHeight * (i + 1); // Drop from above the window

      return Bodies.rectangle(startX, startY, itemWidth, itemHeight, {
        restitution: 0.6, // Bounciness
        friction: 0.1,
        frictionAir: 0.02,
        chamfer: { radius: 20 },
        render: { visible: false } // We render via DOM
      });
    });

    // Add boundaries (walls and floor)
    const wallOptions = { isStatic: true, render: { visible: false } };
    const ground = Bodies.rectangle(width / 2, height + 50, width * 2, 100, wallOptions);
    const leftWall = Bodies.rectangle(-50, height / 2, 100, height * 2, wallOptions);
    const rightWall = Bodies.rectangle(width + 50, height / 2, 100, height * 2, wallOptions);

    World.add(world, [...bodies, ground, leftWall, rightWall]);

    // Add mouse control
    const mouse = Mouse.create(windowRef.current);
    const mConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    });
    World.add(world, mConstraint);

    // Keep the mouse in sync with rendering
    const runner = Runner.create();
    Runner.run(runner, engine);

    // Sync DOM elements with Matter bodies
    let animationFrameId: number;
    const updateDOM = () => {
      bodies.forEach((body, i) => {
        const el = itemsRef.current[i];
        if (el) {
          // Adjust translate to center the element on the body's position
          const x = body.position.x - itemWidth / 2;
          const y = body.position.y - itemHeight / 2;
          el.style.transform = `translate(${x}px, ${y}px) rotate(${body.angle}rad)`;
        }
      });
      animationFrameId = requestAnimationFrame(updateDOM);
    };
    updateDOM();

    // Handle window resize to update ground/walls
    const handleResize = () => {
      if (!windowRef.current) return;
      const newWidth = windowRef.current.clientWidth;
      const newHeight = windowRef.current.clientHeight;

      Matter.Body.setPosition(ground, { x: newWidth / 2, y: newHeight + 50 });
      Matter.Body.setPosition(rightWall, { x: newWidth + 50, y: newHeight / 2 });
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      Runner.stop(runner);
      Engine.clear(engine);
    };
  }, [isClosed, isMinimized, isMaximized, isInView]); // Re-run if window state changes

  return (
    <section id="skills" className="relative py-32 bg-[#FF99E6] min-h-[100vh] flex flex-col items-center justify-center z-30 w-full selection:bg-black selection:text-white">
      {/* Decorative Angled Divider */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-[0] -translate-y-[99%] z-40 pointer-events-none drop-shadow-[0px_-6px_0px_rgba(0,0,0,0.15)]">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[60px] md:h-[100px]">
          <path d="M0 16.48 L1200 120 L0 120 Z" fill="#FF99E6" />
          <path d="M0 16.48 L1200 120" stroke="black" strokeWidth="8" fill="none" />
        </svg>
      </div>

      <div className="absolute inset-0 opacity-30 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 3px, transparent 3px)', backgroundSize: '40px 40px' }} />
      <div className="w-full max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center">
        <FadeIn delay={0.2} direction="up" className="w-full">
          <div className="flex flex-col items-center mb-16 relative">
            <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-6 mb-6 relative z-20">
              <span className="inline-block bg-[#A855F7] border-[4px] border-black px-8 py-2 md:py-3 -rotate-6 shadow-[12px_12px_0px_#000] hover:rotate-0 transition-transform">
                <h2 className="font-bebas text-7xl md:text-[120px] text-white leading-none tracking-wider drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]" style={{ WebkitTextStroke: '2px black' }}>
                  MY
                </h2>
              </span>
              <span className="inline-block bg-[#FFE500] border-[4px] border-black px-10 py-2 md:py-3 rotate-3 shadow-[12px_12px_0px_#000] hover:-rotate-3 transition-transform translate-y-2">
                <h2 className="font-bebas text-7xl md:text-[120px] text-black leading-none tracking-wider">
                  TOOLKIT
                </h2>
              </span>
            </div>
            <div className="relative inline-block mt-4 group">
              <div className="absolute inset-0 bg-black translate-x-3 translate-y-3 rounded-full"></div>
              <div className="relative bg-white border-[4px] border-black px-8 md:px-12 py-3 md:py-4 rounded-full flex items-center gap-4 -rotate-1 hover:rotate-1 transition-transform cursor-default">
                <svg className="w-6 h-6 md:w-8 md:h-8 text-[#FF4D4D] animate-[spin_4s_linear_infinite]" viewBox="0 0 24 24" fill="currentColor" stroke="black" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                <p className="font-syne font-bold text-lg md:text-2xl text-black uppercase tracking-widest whitespace-nowrap">
                  The software stack I use to bring ideas to life
                </p>
                <svg className="w-6 h-6 md:w-8 md:h-8 text-[#FF4D4D] animate-[spin_4s_linear_infinite_reverse]" viewBox="0 0 24 24" fill="currentColor" stroke="black" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.4} direction="up" className={`w-full mx-auto transition-all duration-500 ease-in-out ${isMaximized ? 'max-w-[100%]' : 'max-w-5xl'}`}>
          {isClosed ? (
            <div
              className="flex flex-col items-center justify-center cursor-pointer group w-32 mx-auto mt-20"
              onClick={() => setIsClosed(false)}
            >
              <div className="w-20 h-20 bg-white border-[4px] border-black rounded-lg shadow-[8px_8px_0px_#000] flex items-center justify-center group-hover:-translate-y-2 group-hover:shadow-[12px_12px_0px_#000] transition-all">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
              </div>
              <span className="mt-4 font-mono font-bold bg-white px-2 py-1 border-[2px] border-black group-hover:bg-[#FFE500] transition-colors">
                SKILLS.EXE
              </span>
            </div>
          ) : (
            /* Retro Window */
            <div className={`w-full bg-white border-[4px] border-black shadow-[16px_16px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col transition-all duration-300 ${isMaximized ? 'rounded-none min-h-[85vh]' : 'rounded-2xl'}`}>

              {/* Title Bar */}
              <div className="bg-[#FFE500] border-b-[4px] border-black px-4 md:px-6 py-3 flex items-center justify-between select-none">
                {/* Retro Command Prompt Path */}
                <div className="font-mono font-bold text-sm md:text-xl tracking-tight flex items-center gap-3 bg-white px-3 md:px-4 py-1 md:py-2 border-[3px] border-black shadow-[inset_4px_4px_0px_#e5e7eb] rounded-md">
                  <svg className="w-5 h-5 hidden md:block" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                  C:\TRISHA\SKILLS.EXE
                  <span className="w-2 md:w-3 h-5 md:h-6 bg-black animate-pulse"></span>
                </div>
                {/* Window Controls with Micro-Animations */}
                <div className="flex gap-2 md:gap-3">
                  <div
                    onClick={() => setIsMinimized(!isMinimized)}
                    className="w-8 h-8 md:w-10 md:h-10 border-[3px] border-black bg-white flex items-center justify-center cursor-pointer hover:bg-gray-200 shadow-[3px_3px_0px_#000] active:translate-y-[3px] active:translate-x-[3px] active:shadow-none transition-all group"
                  >
                    <div className="w-4 h-[3px] md:w-5 md:h-[4px] bg-black group-hover:scale-x-125 transition-transform duration-200"></div>
                  </div>
                  <div
                    onClick={() => setIsMaximized(!isMaximized)}
                    className="w-8 h-8 md:w-10 md:h-10 border-[3px] border-black bg-white flex items-center justify-center cursor-pointer hover:bg-gray-200 shadow-[3px_3px_0px_#000] active:translate-y-[3px] active:translate-x-[3px] active:shadow-none transition-all group"
                  >
                    <div className="w-4 h-4 md:w-5 md:h-5 border-[3px] md:border-[4px] border-black group-hover:scale-90 transition-transform duration-200"></div>
                  </div>
                  <div
                    onClick={() => setIsClosed(true)}
                    className="w-8 h-8 md:w-10 md:h-10 border-[3px] border-black bg-[#FF4D4D] flex items-center justify-center cursor-pointer hover:bg-red-500 shadow-[3px_3px_0px_#000] active:translate-y-[3px] active:translate-x-[3px] active:shadow-none transition-all group"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" stroke="white" strokeWidth="4" strokeLinecap="square" className="w-3 h-3 md:w-4 md:h-4 group-hover:rotate-90 group-hover:scale-125 transition-transform duration-300">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Window Content */}
              <motion.div
                initial={false}
                animate={{ height: isMinimized ? 0 : 'auto', opacity: isMinimized ? 0 : 1 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden relative"
              >
                <div
                  ref={windowRef}
                  className="w-full min-h-[400px] md:min-h-[500px] relative bg-white overflow-hidden"
                  style={{
                    backgroundImage: 'linear-gradient(45deg, #f4f4f4 25%, transparent 25%), linear-gradient(-45deg, #f4f4f4 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #f4f4f4 75%), linear-gradient(-45deg, transparent 75%, #f4f4f4 75%)',
                    backgroundSize: '20px 20px',
                    backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
                  }}
                >
                  <div className="absolute top-6 left-8 bg-black text-white px-4 py-2 font-syne font-bold rounded-lg rotate-2 shadow-[4px_4px_0px_#FF4D4D] z-10 pointer-events-none">
                    Hint: Toss the icons around! 🖱️
                  </div>

                  {skills.map((skill, index) => (
                    <div
                      key={skill.name}
                      ref={(el) => { itemsRef.current[index] = el; }}
                      className="absolute flex flex-col items-center justify-center cursor-grab active:cursor-grabbing z-20"
                      style={{ width: '128px', height: '128px', top: 0, left: 0, opacity: isInView ? 1 : 0 }}
                    >
                      <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem] border-[4px] border-black shadow-[8px_8px_0px_#000] flex items-center justify-center bg-white pointer-events-none select-none">
                        <img draggable="false" src={skill.iconUrl} alt={skill.name} className="w-16 h-16 md:w-20 md:h-20 object-contain drop-shadow-sm pointer-events-none select-none" />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
