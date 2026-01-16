import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger)

const App = () => {
  return (
    <main className="min-h-screen w-full bg-black">
        <div className="w-full">
            <h1 className="text-5xl text-red-500">
                Welcome to the world of GTA
            </h1>
        </div>
    </main>
  )
}

export default App