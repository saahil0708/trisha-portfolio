import { lazy, useEffect } from "react"
import Lenis from "lenis"

const Navbar = lazy(() => import("@/components/navbar"))
const Hero = lazy(() => import("@/components/hero"))
const About = lazy(() => import("@/components/about"))
const Services = lazy(() => import("@/components/services"))
const Skills = lazy(() => import("@/components/skills"))
const Education = lazy(() => import("@/components/education"))
const Testimonials = lazy(() => import("@/components/testimonials"))
const Work = lazy(() => import("@/components/work"))
const Contact = lazy(() => import("@/components/contact"))
const Footer = lazy(() => import("@/components/footer"))

function Home() {
  useEffect(() => {
    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      autoRaf: true,
    })

    const handleBeforeUnload = () => {
      sessionStorage.setItem('scrollPos', window.scrollY.toString());
    };
    window.addEventListener('beforeunload', handleBeforeUnload);

    const savedPos = sessionStorage.getItem('scrollPos');
    if (savedPos) {
      // Small delay ensures Framer Motion has begun rendering heights
      setTimeout(() => {
        window.scrollTo({ top: parseInt(savedPos, 10), behavior: 'instant' });
      }, 100);
    }

    return () => {
      lenis.destroy();
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#252525] text-white selection:bg-purple-500 selection:text-white overflow-x-clip relative">

      {/* Global Coal / Hazy Texture Overlays */}
      <div
        className="fixed inset-0 z-50 pointer-events-none mix-blend-overlay opacity-[0.15]"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      />
      <div
        className="fixed inset-0 z-0 pointer-events-none opacity-40"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.05) 0%, transparent 60%), radial-gradient(circle at 100% 100%, rgba(0,0,0,0.2) 0%, transparent 50%)' }}
      />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Skills />
      <Education />
      <Work />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  )
}

export default Home