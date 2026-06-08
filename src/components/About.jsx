export default function About() {
  return (
    <div className="w-full min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-black via-gray-900 to-black">

      <div className="relative w-full group">

        {/* Gradient Border */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-700"></div>

        {/* Card */}
        <div className="relative w-full bg-gray-900/80 backdrop-blur-xl p-12 rounded-2xl shadow-2xl text-center border border-white/10
                        transform transition duration-700 group-hover:scale-[1.02] group-hover:-translate-y-2">

          {/* Title */}
          <h2 className="text-4xl font-bold text-white mb-6 tracking-wide 
                         bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            About Me
          </h2>

          {/* Divider */}
          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-6 rounded-full"></div>

          {/* Content */}
          <p className="text-gray-300 leading-relaxed text-xl max-w-4xl mx-auto">
            I started my journey as a homemaker and later discovered my passion for web development.
            Through consistent learning and practice, I became a 
            <span className="text-purple-400 font-semibold"> Full Stack Developer</span>.
          </p>

        </div>
      </div>
    </div>
  );
}