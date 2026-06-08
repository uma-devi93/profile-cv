export default function Skills() {
  const skills = [
    { name: "React", level: 80 },
    { name: "Node.js", level: 85 },
    { name: "MongoDB", level: 80 },
    { name: "JavaScript", level: 92 },
    { name: "HTML", level: 95 },
    { name: "CSS", level: 88 },
  ];

  return (
    <div className="w-full py-8 bg-gradient-to-br from-black via-gray-900 to-black">

      {/* Title */}
      <h2 className="text-3xl font-bold text-center mb-10 
                     bg-gradient-to-r from-purple-400 to-pink-500 
                     text-transparent bg-clip-text">
        Skills
      </h2>

      {/* MEDIUM WIDTH CONTAINER */}
      <div className="w-full flex justify-center px-4">

        <div className="w-full max-w-5xl bg-gray-900/70 backdrop-blur-xl 
                        p-10 rounded-2xl shadow-2xl border border-white/10">

          <div className="space-y-8">

            {skills.map((skill, index) => (
              <div key={index} className="group">

                {/* Skill Name */}
                <div className="flex justify-between mb-2 text-white text-lg">
                  <span>{skill.name}</span>
                  <span className="text-purple-400 font-semibold">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-5 bg-gray-700/60 rounded-full overflow-hidden">

                  <div
                    className="h-5 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500
                               transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}