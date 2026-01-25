import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { useRef } from "react"

const PostCard = () => {
    const videoRef = useRef<HTMLVideoElement>(null)

    useGSAP(() => {
        const video = videoRef.current
        if (!video) return;
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "post-card",
                start: "top center",
                end: "bottom center",
                scrub: true,
            }
        })

        video.onloadedmetadata = () => {
            tl.to(videoRef.current, {
                currentTime: video.duration,
                duration: 3,
                ease: "power1.inOut"
            }, "<")
        }
    }, [])
  return (
    <section className="post-card">
        <div className="animated-gradient-bg"/>

        <div className="post-card-wrapper group hover:rotate-1 hover:scale-[1.02] transition duration-700 hover:cursor-pointer">
            <img src="/images/overlay.webp" />

            <video 
                ref={videoRef}
                muted
                playsInline
                autoPlay
                preload="auto"
                src="/videos/postcard-vd.mp4"
            />

            <button className="group-hover:bg-yellow transition duration-700">
                Explore Leonida Keys
            </button>
        </div>
    </section>
  )
}

export default PostCard