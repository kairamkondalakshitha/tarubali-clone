import { useState } from "react"
import { Menu, X } from "lucide-react"

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 md:px-16 py-6 backdrop-blur-md">

        <h1 className="text-2xl font-bold tracking-[0.3em]">
          TARUBALI
        </h1>

        <ul className="hidden md:flex gap-10 text-sm uppercase tracking-widest">

          <li className="cursor-pointer hover:text-pink-400 duration-300">
            Home
          </li>

          <li className="cursor-pointer hover:text-pink-400 duration-300">
            Work
          </li>

          <li className="cursor-pointer hover:text-pink-400 duration-300">
            About
          </li>

          <li className="cursor-pointer hover:text-pink-400 duration-300">
            Contact
          </li>

        </ul>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden z-[100]"
        >
          {
            menuOpen
              ? <X size={32} />
              : <Menu size={32} />
          }
        </button>

      </nav>

      <div className={`
        fixed inset-0 bg-black z-40 flex flex-col items-center justify-center gap-10
        transition-all duration-500
        ${menuOpen ? "translate-y-0" : "-translate-y-full"}
      `}>

        <a className="text-4xl font-bold">Home</a>

        <a className="text-4xl font-bold">Work</a>

        <a className="text-4xl font-bold">About</a>

        <a className="text-4xl font-bold">Contact</a>

      </div>
    </>
  )
}

export default Navbar 