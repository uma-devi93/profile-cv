export default function Projects() {
  const projects = [
    {
      title: "Car Rental App",
      tech: "React + Node.js + Express.js + MongoDB",
      Frontendlive:
        "https://car-9qwy-3zko7hvkl-task-managers-projects-086478e1.vercel.app",
      BackendLive: "https://car-5hw1.onrender.com",
      github: "https://github.com/uma-devi93/car",
    },
    {
      title: "Employee Management",
      tech: "CRUD App using React.js",
      Frontendlive:
        "https://employee-data-mini-project-78yh-aqqmbu6qh.vercel.app",
      github:
        "https://github.com/uma-devi93/Employee-data-mini-project",
    },
  ];

  return (
    <div
      className="w-full min-h-screen py-12 px-6
                 bg-gradient-to-br from-black via-gray-900 to-black"
    >
      {/* Title */}
      <h2
        className="text-4xl font-bold text-center mb-12
                   bg-gradient-to-r from-purple-400 to-pink-500
                   text-transparent bg-clip-text"
      >
        Projects
      </h2>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <div key={index} className="relative group">
            {/* Glow Border */}
            <div
              className="absolute -inset-0.5
                         bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500
                         rounded-2xl blur opacity-30
                         group-hover:opacity-70 transition duration-700"
            ></div>

            {/* Card */}
            <div
              className="relative bg-gray-900/80 backdrop-blur-xl
                         p-8 rounded-2xl shadow-2xl
                         border border-white/10
                         transform transition duration-700
                         group-hover:scale-105 group-hover:-translate-y-3"
            >
              {/* Title */}
              <h3 className="text-2xl font-bold text-white mb-2">
                {project.title}
              </h3>

              {/* Tech */}
              <p className="text-purple-400 mb-6">
                {project.tech}
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3">
                {project.Frontendlive && (
                  <a
                    href={project.Frontendlive}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full
                               bg-gradient-to-r from-pink-500 to-blue-500
                               text-white text-sm font-semibold
                               hover:scale-110 transition"
                  >
                    Frontend Live
                  </a>
                )}

                {project.BackendLive && (
                  <a
                    href={project.BackendLive}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full
                               bg-gradient-to-r from-green-500 to-emerald-600
                               text-white text-sm font-semibold
                               hover:scale-110 transition"
                  >
                    Backend Live
                  </a>
                )}

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full
                             border border-white/20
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