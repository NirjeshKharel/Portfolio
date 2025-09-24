import { useState } from "react";
import { BiMenu } from "react-icons/bi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="fixed top-0 w-full backdrop-blur-md bg-black/90 border-b border-gray-700 border-opacity-30 z-50">
      <nav className="max-w-7xl mx-auto py-6 px-6 lg:px-32  flex  justify-between items-center text-white">
        <a
          href="#about"
          className="text-xl md:text-2xl font-semibold bg-gradient-to-r from-gray-600 via-gray-500 to-gray-400 text-transparent bg-clip-text hover:scale-110 transition-all duration-300"
        >
          Nirjesh Kharel
        </a>
        <ul className="hidden md:flex gap-10 ">
          <li>
            <a
              href="#about"
              className="opacity-70 hover:opacity-100 transition-all duration-300"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#tech"
              className="opacity-70 hover:opacity-100 transition-all duration-300"
            >
              Tech Stack
            </a>
          </li>
          <li>
            <a
              href="#projects"
              className="opacity-70 hover:opacity-100 transition-all duration-300"
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#contacts"
              className="opacity-70 hover:opacity-100 transition-all duration-300"
            >
              Contact Me
            </a>
          </li>
        </ul>

        <button
          className="md:hidden"
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        >
          <BiMenu className="text-3xl"></BiMenu>
        </button>
      </nav>

      {isOpen && (
        <ul className="md:hidden  abosolute top-16 left-0 right-0   bg-black-90 border-b text-white border-gray-800 py-16 text-center space-y-5">
          <li className="group px-10 opacity-80 hover:opacity-100 transition opacity">
            <a href="#about" onClick={() => setIsOpen(false)}>
              <span className="text-lg">About</span>
            </a>
          </li>
          <li className="group px-10 opacity-80 hover:opacity-100 transition opacity">
            <a href="#projects" onClick={() => setIsOpen(false)}>
              <span className="text-lg">Projects</span>
            </a>
          </li>
          <li className="group px-10 opacity-80 hover:opacity-100 transition opacity">
            <a href="#contacts" onClick={() => setIsOpen(false)}>
              <span className="text-lg">Contact Me</span>
            </a>
          </li>
        </ul>
      )}
    </header>
  );
};

export default Navbar;
