import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {useMaskSettings} from "../../constants"

import ComingSoon from "./ComingSoon"

const Hero = () => {
  const {initialMaskPos, initialMaskSize, maskPos, maskSize} = useMaskSettings();

  useGSAP(() => {
    gsap.set('.mask-wrapper', {
        maskPosition: initialMaskPos,
        maskSize: initialMaskSize
    });

    gsap.set(".mask-logo", {
        marginTop: '-100vh',
        opacity: 0
    })

    gsap.set(".entrance-message", {
        marginTop: '0vh'
    })

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".hero-section",
            start: "top top",
            scrub: 2.5,
            end: "+=200%",
            pin: true
        }
    })

    tl
    .to(".fade-out", { opacity: 0, ease: "power1.inOut"})
    .to('.scale-out', {scale:1, ease: "power1.inOut"})
    .to(".mask-wrapper", {maskSize: maskSize, maskPosition: maskPos, ease: "power1.inOut"}, "<") // Empiezo esta animacion a la vez que la anterior
    .to(".mask-wrapper", {opacity: 0 })
    .to(".overlay-logo", {opacity:1, onComplete: () => {
        gsap.to(".overlay-logo", {opacity:0})
    }}, "<")
    .to(".entrance-message", {duration:1.5, ease: "power1.inOut", scale: 1.25, maskImage: "radial-gradient(circle at 50% 0vh, black 50%, transparent 100%)"}, "<")
    .to(".entrance-message", {
        duration: 1.5,
        ease: "power1.inOut",
        scale: 1,
        maskImage: "radial-gradient(circle at 50% 0vh, black 10%, transparent 0%)"
    }, "+=1");
  })

  return (
    <section className='hero-section'>
        <div className="size-full mask-wrapper">
            <img src="/images/hero-bg.webp" alt="background image" className="scale-out"/>
            <img src="/images/hero-text.webp" alt="hero logo" className="title-logo fade-out"/>
            <img src="/images/watch-trailer.png" alt="trailer" className="trailer-logo fade-out"/>

            
        </div>

        <a href="https://youtu.be/VQRLujxTm3c?si=Jx96xwsQq51OybIF" target="_blank" rel="noopener noreferrer" className="play-img absolute fade-out hover:cursor-pointer z-50">
                <img src="/images/play.png" alt="play" className="w-7 ml-1 hover:cursor-pointer z-50"/>
            </a>

            <div>
                <img src="/images/big-hero-text.svg" alt="logo" className="size-full object-cover mask-logo"/>
            </div>

            <div className="fake-logo-wrapper">
                <img src="/images/big-hero-text.svg" className="overlay-logo"/>
            </div>

            <ComingSoon />
    </section>
  )
}

export default Hero