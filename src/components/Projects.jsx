export default function Projects() {
  const projects = [
    {
      title: "Car Rental App",
      tech: "React + Node + MongoDB",
      live: "#",
      github: "#",
    },
    {
      title: "Employee Management",
      tech: "CRUD App using MERN",
      live: "#",
      github: "#",
    },
  ];

  return (
    <div className="w-full min-h-screen py-12 px-6 
                    bg-gradient-to-br from-black via-gray-900 to-black">

      {/* Title */}
      <h2 className="text-4xl font-bold text-center mb-12
                     bg-gradient-to-r from-purple-400 to-pink-500 
                     text-transparent bg-clip-text">
        Projects
      </h2>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

        {projects.map((project, index) => (
          <div key={index} className="relative group">

            {/* Glow Border */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 
                            rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-700"></div>

            {/* Card */}
            <div className="relative bg-gray-900/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl 
                            border border-white/10
                            transform transition duration-700 
                            group-hover:scale-105 group-hover:-translate-y-3">

              {/* Title */}
              <h3 className="text-2xl font-bold text-white mb-2">
                {project.title}
              </h3>

              {/* Tech */}
              <p className="text-purple-400 mb-4">
                {project.tech}
              </p>

              {/* Buttons */}
              <div className="flex gap-4">

                <a
                  href={project.live}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-blue-500
                             text-white text-sm font-semibold
                             hover:scale-110 transition"
                >
                  Live Demo
                </a>

                <a
                  href={project.github}
                  className="px-4 py-2 rounded-full border border-white/20
                             text-white text-sm font-semibold
                             hover:bg-white/10 transition"
                >
                  GitHub
                </a>

              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}