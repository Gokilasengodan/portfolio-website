function Projects() {
  const projects = [
    {
      title: "E-Commerce Website",
      description: "Shopping website built using HTML, CSS and JavaScript."
    },
    {
      title: "Student Dashboard",
      description: "React dashboard with API integration."
    },
    {
      title: "Portfolio Website",
      description: "Modern responsive portfolio built with React and Tailwind CSS."
    },
    {
      title: "Blog Website",
      description: "Responsive blogging frontend using React."
    }
  ];

  return (
    <section id="projects" className="py-20 bg-white">

      <div className="max-w-6xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center text-blue-600 mb-12">
          My Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-100 p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 duration-300"
            >
              <h3 className="text-2xl font-bold text-blue-600 mb-4">
                {project.title}
              </h3>

              <p className="text-gray-700">
                {project.description}
              </p>

              <button className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
                View Project
              </button>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;