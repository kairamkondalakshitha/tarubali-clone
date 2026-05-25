import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const SectionTwo = () => {

  const titleRef = useRef()
  const paraRef = useRef()
  const imageRef = useRef()

  useEffect(() => {

    gsap.from(titleRef.current, {
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 80%"
      },
      y: 100,
      opacity: 0,
      duration: 1.2,
      ease: "power4.out"
    })

    gsap.from(paraRef.current, {
      scrollTrigger: {
        trigger: paraRef.current,
        start: "top 85%"
      },
      y: 60,
      opacity: 0,
      duration: 1,
      delay: 0.2
    })

    gsap.from(imageRef.current, {
      scrollTrigger: {
        trigger: imageRef.current,
        start: "top 85%"
      },
      scale: 0.8,
      opacity: 0,
      duration: 1.4,
      ease: "power4.out"
    })

  }, [])

  return (
    <section className="min-h-screen px-8 md:px-16 py-24 grid md:grid-cols-2 gap-20 items-center">

      <div>

        <p className="uppercase tracking-[0.3em] text-gray-500 mb-6">
          About Agency
        </p>

        <h2
          ref={titleRef}
          className="text-5xl md:text-7xl font-bold leading-tight mb-10"
        >
          Crafting
          <br />
          Next-Level
          <br />
          Interfaces
        </h2>

        <p
          ref={paraRef}
          className="text-gray-400 text-lg leading-9"
        >
          We merge strategy, creativity, and technology
          to design memorable digital experiences focused
          on interaction and modern aesthetics.
        </p>

      </div>

      <div
        ref={imageRef}
        className="overflow-hidden rounded-[40px] group"
      >

        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
          alt="workspace"
          className="w-full h-[700px] object-cover group-hover:scale-110 duration-700"
        />

      </div>

    </section>
  )
}

export default SectionTwo