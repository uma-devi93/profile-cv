export default function Footer() {
  return (
    <footer className="w-full min-h-screen flex items-center justify-center px-6
                       bg-gradient-to-br from-black via-gray-900 to-black">

      <div className="relative w-full max-w-3xl group text-center">

        {/* Glow Border */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 
                        rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-700"></div>

        {/* Content Card */}
        <div className="relative bg-gray-900/80 backdrop-blur-xl p-10 rounded-2xl shadow-2xl 
                        border border-white/10
                        transform transition duration-700 
                        group-hover:scale-[1.02] group-hover:-translate-y-2">

          {/* Text */}
          <p className="mb-4 text-lg text-gray-300">
            © 2026 Uma — All Rights Reserved
          </p>

          {/* Links */}
          <div className="flex justify-center gap-6">

            <a
              href="https://github.com/uma-devi93
"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2 rounded-full border border-white/20 text-white
                         hover:bg-gradient-to-r hover:from-pink-500 hover:to-blue-500
                         hover:scale-110 transition duration-300"
            >
              GitHub
            </a>

            <a href="https://www.linkedin.com/in/umadevi-r-devi-67321536b"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2 rounded-full border border-white/20 text-white
                         hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500
                         hover:scale-110 transition duration-300"
            >
              LinkedIn
            </a>

          </div>

        </div>
      </div>
    </footer>
  );
}