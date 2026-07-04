import { FaGithub, FaLinkedin } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <h1 className="text-3xl font-bold text-cyan-400">
          Gokila S
        </h1>

        <ul className="hidden md:flex gap-8 font-semibold">

          <li><a href="#home" className="hover:text-cyan-400">Home</a></li>

          <li><a href="#about" className="hover:text-cyan-400">About</a></li>

          <li><a href="#skills" className="hover:text-cyan-400">Skills</a></li>

          <li><a href="#projects" className="hover:text-cyan-400">Projects</a></li>

          <li><a href="#education" className="hover:text-cyan-400">Education</a></li>

          <li><a href="#contact" className="hover:text-cyan-400">Contact</a></li>

        </ul>

        <div className="flex gap-5 text-2xl">

          <a href="https://github.com" target="_blank" rel="noreferrer">
            <FaGithub className="hover:text-cyan-400 duration-300" />
          </a>

          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            <FaLinkedin className="hover:text-cyan-400 duration-300" />
          </a>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;