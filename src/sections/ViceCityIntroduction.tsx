import gsap from "gsap"
import { useGSAP } from "@gsap/react"

const ViceCityIntroduction = () => {

    useGSAP(() => {
        gsap.set(".entrance-vice-city", {
            marginTop: '-75vh',
            maskImage: "radial-gradient(circle at 50% 100vh, black 0%, transparent 0%)",
            scale: 0.5,
            opacity: 0
        });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: ".entrance-vice-city",
                start: "top top",
                scrub: true,
                end: "+=200%",
                pin: true
            }
        });
        
        tl
        .to(".entrance-vice-city", {
            duration: 1, 
            opacity: 1,
            ease: "power1.inOut", 
            scale: 1, 
            maskImage: "radial-gradient(circle at 50% 100vh, black 150%, transparent 100%)"
        })
        .to(".entrance-vice-city", {
            duration: 1,
            ease: "power1.inOut",
            scale: 0.75,
            opacity: 0.1,
            maskImage: "radial-gradient(circle at 50% 0vh, black 0%, transparent 0%)"
        }, "+=0.5");
    });

  return (
    <section className="entrance-vice-city flex flex-col items-start justify-end lg:pb-[5%] h-dvh gap-[2rem] max-w-[70vw] md:max-w-[75vw] mx-auto">
        <h2 className='gradient-title'>Vice City, USA.</h2>

        <p className="gradient-text text-left">
        Jason and Lucia have always known the deck is stacked against them. But when an easy score goes wrong, they find themselves on the darkest side of the sunniest place in America, in the middle of a criminal conspiracy stretching across the state of Leonida — forced to rely on each other more than ever if they want to make it out alive.
        </p>
    </section>
  )
}

export default ViceCityIntroduction