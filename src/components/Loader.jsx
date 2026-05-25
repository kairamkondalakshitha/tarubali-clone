import { useEffect, useState } from "react"
import gsap from "gsap"

const Loader = () => {

  const [loading, setLoading] = useState(true)

  useEffect(() => {

    const timer = setTimeout(() => {
      setLoading(false)
    }, 2500)

    return () => clearTimeout(timer)

  }, [])

  useEffect(() => {

    if (loading) {

      gsap.from(".loader-text", {
        y: 80,
        opacity: 0,
        duration: 1,
        stagger: 0.2
      })

    }

  }, [loading])

  if (!loading) return null

  return (
    <div className="fixed inset-0 bg-black z-[9999] flex items-center justify-center">

      <h1 className="loader-text text-5xl md:text-7xl font-bold tracking-[0.3em]">
        TARUBALI
      </h1>

    </div>
  )
}

export default Loader