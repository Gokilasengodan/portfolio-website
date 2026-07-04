function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Bootstrap",
    "Node.js",
    "Python",
    "MySQL",
    "Git & GitHub",
    "MongoDB",
    "REST API"
  ];

  return (
    <section id="skills" className="py-20 bg-gray-100">

      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center text-blue-600 mb-12">
          My Skills
        </h2>

        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">

          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 text-center font-bold hover:bg-blue-600 hover:text-white hover:scale-105 duration-300"
            >
              {skill}
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;