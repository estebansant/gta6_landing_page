import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import Hero from "./sections/Hero";
import Navbar from "./sections/Navbar";
import FirstVideo from "./sections/FirstVideo";
import ViceCityIntroduction from "./sections/ViceCityIntroduction";

gsap.registerPlugin(ScrollTrigger)

const App = () => {
  return (
    <main className="min-h-screen w-full bg-black">
        <Navbar />
        <Hero />
        <ViceCityIntroduction />
        <FirstVideo />
    </main>
  )
}

export default App