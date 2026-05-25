import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import SectionTwo from "./components/SectionTwo"
import CustomCursor from "./components/CustomCursor"
import Loader from "./components/Loader"

function App() {
  return (
    <main className="bg-[#0f0f0f] text-white overflow-hidden relative">

    <Loader />
    
     <CustomCursor />

      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-purple-500 opacity-20 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-blue-500 opacity-20 blur-[150px] rounded-full"></div>

      <Navbar />

      <Hero />

      <SectionTwo />

    </main>
  )
}

export default App