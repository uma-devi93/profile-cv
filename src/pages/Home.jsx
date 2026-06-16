export default function Home() {
  return (
    <div className="w-full min-h-screen flex items-center justify-center 
                    bg-gradient-to-br from-black via-gray-900 to-black px-6">

      <div className="relative w-full max-w-5xl text-center group">

        {/* Glow Border */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 
                        rounded-3xl blur opacity-30 group-hover:opacity-70 transition duration-700"></div>

        {/* Card */}
        <div className="relative bg-gray-900/80 backdrop-blur-xl p-12 rounded-3xl shadow-2xl 
                        border border-white/10
                        transform transition duration-700 
                        group-hover:scale-[1.02] group-hover:-translate-y-2">

          {/* Profile Image */}
          <img
            src="/profile.jpeg"
            alt="Profile"
            className="w-36 h-36 rounded-full mx-auto border-4 border-purple-500 shadow-lg
                       transform transition duration-500 hover:scale-110"
          />

          {/* Name */}
          <h1 className="text-5xl font-bold mt-6 
                         bg-gradient-to-r from-purple-400 to-pink-500 
                         text-transparent bg-clip-text">
            Hi, I'm Uma Devi.R
          </h1>

          {/* Role */}
          <p className="text-xl text-gray-300 mt-3 font-medium">
            Full Stack Developer
          </p>

          {/* Description */}
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto leading-relaxed">
            I am a self-driven Full Stack Developer with a strong passion for learning 
            and building real-world applications. I love creating modern, responsive, 
            and user-friendly web experiences.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex justify-center gap-4 flex-wrap">

            <a
              href="/RESUME%20(3).pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full text-white font-semibold
                         bg-gradient-to-r from-purple-500 to-pink-500
                         hover:from-purple-600 hover:to-pink-600
                         transition duration-300 shadow-lg hover:scale-110"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="px-8 py-3 rounded-full border border-purple-400 text-purple-400
                         hover:bg-purple-500 hover:text-white
                         transition duration-300 shadow-lg hover:scale-110"
            >
              Contact Me
            </a>

          </div>

        </div>
      </div>
    </div>
  );
}