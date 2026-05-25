import MagneticButton from "./MagneticButton"

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden before:absolute before:inset-0 before:bg-[url('https://grainy-gradients.vercel.app/noise.svg')] before:opacity-20 before:pointer-events-none">

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-blue-900"></div>

      {/* Glow Effects */}
      <div className="absolute w-[500px] h-[500px] bg-pink-500 rounded-full blur-[150px] opacity-20 top-[-100px] left-[-100px]"></div>

      <div className="absolute w-[400px] h-[400px] bg-blue-500 rounded-full blur-[150px] opacity-20 bottom-[-100px] right-[-100px]"></div>

      {/* Floating Elements */}

    <div className="absolute top-[20%] left-[10%] w-24 h-24 border border-white/20 rounded-full animate-pulse"></div>

    <div className="absolute bottom-[20%] right-[10%] w-32 h-32 border border-white/10 rounded-full animate-bounce"></div>

    <div className="absolute top-[60%] left-[20%] w-6 h-6 bg-white rounded-full opacity-40"></div>

    <div className="absolute top-[30%] right-[25%] w-4 h-4 bg-pink-400 rounded-full opacity-60"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">

        <p className="uppercase tracking-[0.4em] text-gray-400 mb-6">
          Creative Digital Studio
        </p>

        <h1 className="text-6xl md:text-8xl font-extrabold leading-none mb-8">

          DIGITAL
          <br />
          EXPERIENCE

        </h1>

        <p className="max-w-2xl mx-auto text-gray-300 text-lg leading-8 mb-10">

          We create immersive websites with smooth interactions,
          modern animations, and premium user experiences.

        </p>

        <div className="flex justify-center gap-6">

          <MagneticButton>
            Explore Work
          </MagneticButton>

          <button className="px-8 py-4 border border-white rounded-full hover:bg-white hover:text-black duration-300">
            Contact Us
          </button>

        </div>

      </div>

    </section>
  )
}

export default Hero