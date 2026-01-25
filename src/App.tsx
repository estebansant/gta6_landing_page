import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import Hero from "./sections/Hero";
import Navbar from "./sections/Navbar";
import FirstVideo from "./sections/FirstVideo";
import ViceCityIntroduction from "./sections/ViceCityIntroduction";
import Jason from "./sections/Jason";
import SecondVideo from "./sections/SecondVideo";
import Lucia from "./sections/Lucia";
import PostCard from "./sections/PostCard";
import Final from "./sections/Final";
import Outro from "./sections/Outro";

gsap.registerPlugin(ScrollTrigger)

const App = () => {
  return (
    <main className="min-h-screen w-full bg-black">
        <Navbar />
        <Hero />
        <ViceCityIntroduction />

        <FirstVideo />
        <Jason />

        <SecondVideo />
        <Lucia />

        <PostCard />

        <Final />
        <Outro />
    </main>
  )
}

export default App