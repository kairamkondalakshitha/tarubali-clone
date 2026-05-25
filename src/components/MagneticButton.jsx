import { useRef } from "react"
import gsap from "gsap"

const MagneticButton = ({ children }) => {

  const btnRef = useRef()

  const handleMouseMove = (e) => {

    const { left, top, width, height } =
      btnRef.current.getBoundingClientRect()

    const x = e.clientX - (left + width / 2)
    const y = e.clientY - (top + height / 2)

    gsap.to(btnRef.current, {
      x: x * 0.2,
      y: y * 0.2,
      duration: 0.3
    })
  }

  const handleMouseLeave = () => {

    gsap.to(btnRef.current, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1,0.3)"
    })

  }

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="px-8 py-4 bg-white text-black rounded-full font-semibold"
    >
      {children}
    </button>
  )
}

export default MagneticButton