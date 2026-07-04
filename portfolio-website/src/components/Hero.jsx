import { FaDownload } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      className="bg-gradient-to-r from-slate-900 to-blue-700 text-white min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-10 items-center">

        <div>

          <h3 className="text-2xl mb-3">
            Hello, I'm
          </h3>

          <h1 className="text-6xl font-bold text-cyan-400">
            Gokila S
          </h1>

          <h2 className="text-3xl mt-4 font-semibold">
            Full Stack Developer
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-300">
            Passionate Full Stack Developer with knowledge of
            HTML, CSS, JavaScript, React, Node.js, Python,
            MySQL and MongoDB.
          </p>

          <div className="mt-8 flex gap-5">

            <a
              href="#projects"
              className="bg-cyan-400 text-black px-6 py-3 rounded-lg font-bold hover:bg-cyan-300"
            >
              View Projects
            </a>

            <a
              href="#"
              className="border border-cyan-400 px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-cyan-400 hover:text-black"
            >
              <FaDownload />
              Resume
            </a>

          </div>

        </div>

        <div className="flex justify-center">

          <img
            src="https://i.pravatar.cc/350"
            alt="Profile"
            className="rounded-full w-80 h-80 border-8 border-cyan-400 shadow-2xl"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;