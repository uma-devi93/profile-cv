import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    alert("Message Sent");
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center px-6 
                    bg-gradient-to-br from-black via-gray-900 to-black">

      <div className="relative w-full max-w-2xl group">

        {/* Glow Border */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 
                        rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-700"></div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="relative bg-gray-900/80 backdrop-blur-xl p-10 rounded-2xl shadow-2xl 
                     w-full border border-white/10 space-y-5"
        >
          <h2 className="text-4xl font-bold text-center 
                         bg-gradient-to-r from-purple-400 to-pink-500 
                         text-transparent bg-clip-text mb-4">
            Contact Me
          </h2>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-white/10 text-white"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-white/10 text-white"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full p-3 rounded-lg bg-white/10 text-white"
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          ></textarea>

          <button
            type="submit"
            className="w-full py-3 rounded-full 
                       bg-gradient-to-r from-pink-500 to-blue-500 
                       text-white font-semibold"
          >
            Send Message
          </button>

        </form>
      </div>
    </div>
  );
}