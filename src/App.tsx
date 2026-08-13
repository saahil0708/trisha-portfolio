import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import Home from "@/views/index"
import Loader from "@/components/loader"

function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <AnimatePresence>
        {loading && <Loader key="loader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      
      {/* Hide the main app from screen readers/tab index while loading, but keep it mounted for Lenis */}
      <div className={loading ? "pointer-events-none opacity-0 h-screen overflow-hidden" : ""}>
        <Home />
      </div>
    </>
  )
}

export default App