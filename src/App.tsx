import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import Hero from "./sections/Hero";
import Navbar from "./sections/Navbar";

gsap.registerPlugin(ScrollTrigger)

const App = () => {
  return (
    <main className="min-h-screen w-full bg-black">
        <Navbar />
        <Hero />
    </main>
  )
}

export default App