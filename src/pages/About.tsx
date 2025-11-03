import jarel from "../assets/jarel.jpg";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white font-sans overflow-x-hidden scroll-smooth">
      {/* Floating background gradient orbs */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-blue-500/20 blur-3xl rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full animate-pulse delay-500"></div>
      </div>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-32 px-4 animate-fadeIn">
        <h1 className="text-6xl font-bold mb-6 tracking-wide bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 text-transparent bg-clip-text drop-shadow-lg">
          About Me
        </h1>
        <p className="text-lg max-w-2xl mb-10 text-gray-300 leading-relaxed">
          Halo! Saya <span className="text-blue-400 font-semibold">Jarel Joy Hizkia Kandou</span>,
          mahasiswa Informatika yang suka bereksperimen dengan teknologi dan desain.  
          Website ini menjadi tempat saya berbagi <span className="text-blue-300">perjalanan, proyek,</span> dan <span className="text-purple-300">inspirasi</span>.
        </p>
        <a
          href="#profile"
          className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-600 hover:to-blue-600 px-10 py-3 rounded-full text-white font-semibold transition-transform transform hover:scale-110 shadow-lg hover:shadow-purple-500/40"
        >
          Learn More ↓
        </a>
      </section>

      {/* Profile Section */}
      <section
        id="profile"
        className="max-w-5xl mx-auto bg-gray-800/60 rounded-3xl shadow-2xl p-10 flex flex-col md:flex-row items-center mt-24 backdrop-blur-md hover:bg-gray-800/80 transition-all duration-500 animate-slideUp bg-gray-800/60 p-8 rounded-2xl shadow-lg hover:shadow-blue-400/30 hover:-translate-y-2 transition-all duration-300"
      >
        <div className="relative">
          <img
            src={jarel}
            alt="Profile"
            className="w-56 h-56 rounded-2xl object-cover border-4 border-blue-400 shadow-xl hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 rounded-2xl bg-blue-400/10 blur-xl animate-pulse"></div>
        </div>

        <div className="md:ml-10 mt-8 md:mt-0 text-center md:text-left ">
          <h2 className="text-4xl font-semibold mb-3 bg-gradient-to-r from-blue-400 to-cyan-300 text-transparent bg-clip-text">
            Jarel Joy Hizkia Kandou
          </h2>
          <p className="text-gray-300 mb-2">Mahasiswa Informatika — Semester 5</p>
          <p className="text-gray-400 mb-5 leading-relaxed">
            Saya antusias dalam dunia teknologi dan pengembangan perangkat lunak. 
            Suka belajar hal baru dan menciptakan solusi digital yang menarik dan berguna.
          </p>

          <div className="flex justify-center md:justify-start space-x-6">
            <a href="#" className="hover:text-blue-400 transition-transform transform hover:scale-125">🌐 Instagram</a>
            <a href="#" className="hover:text-blue-400 transition-transform transform hover:scale-125">💻 GitHub</a>
            <a href="#" className="hover:text-blue-400 transition-transform transform hover:scale-125">🔗 LinkedIn</a>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="text-center mt-32 animate-fadeIn delay-200 px-6">
        <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
          Visi & Misi ✨
        </h2>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Visi */}
          <div className="bg-gray-800/60 p-8 rounded-2xl shadow-lg hover:shadow-blue-400/30 hover:-translate-y-2 transition-all duration-300">
            <h3 className="text-2xl font-semibold mb-4 text-blue-300">Visi</h3>
            <p className="text-gray-400 leading-relaxed">
              Menjadi pribadi yang berintegritas dan berkompeten dalam bidang informatika, 
              serta mampu memberikan dampak positif melalui inovasi digital yang bermanfaat bagi masyarakat luas.
            </p>
          </div>

          {/* Misi */}
          <div className="bg-gray-800/60 p-8 rounded-2xl shadow-lg hover:shadow-purple-400/30 hover:-translate-y-2 transition-all duration-300">
            <h3 className="text-2xl font-semibold mb-4 text-purple-300">Misi</h3>
            <ul className="text-gray-400 text-left space-y-3">
              <li>⚙️ Terus belajar dan mengembangkan kemampuan di bidang pemrograman dan desain.</li>
              <li>💡 Berkontribusi dalam proyek teknologi yang berdampak positif.</li>
              <li>🤝 Membangun jejaring profesional dan kolaborasi antar developer.</li>
              <li>🌱 Mengedepankan nilai etika dan tanggung jawab sosial dalam setiap karya digital.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="text-center mt-28 px-6 animate-fadeIn delay-300">
        <p className="italic text-gray-400 text-lg max-w-xl mx-auto">
          “Opportunities don't happen, you create them.”
        </p>
      </section>

      {/* Contact Section */}
      <section className="text-center mt-24 animate-slideUp">
        <h2 className="text-3xl font-semibold text-blue-300 mb-4">
          Let’s Connect ✉️
        </h2>
        <p className="text-gray-400 mb-6">
          Punya ide atau proyek menarik? Yuk, ngobrol!
        </p>
        <a
          href="mailto:jarelkandou@gmail.com"
          className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-600 hover:to-blue-600 px-8 py-3 rounded-full text-white font-medium transition-transform transform hover:scale-110 shadow-lg hover:shadow-purple-500/40"
        >
          Send Email
        </a>
      </section>

      {/* Footer */}
      <footer className="mt-20 py-8 text-center text-gray-500 border-t border-gray-700">
        © 2025 <span className="text-blue-400">Jarel Joy Hizkia Kandou</span> — All Rights Reserved.
      </footer>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(80px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 1s ease-in-out; }
        .animate-slideUp { animation: slideUp 1.2s ease-in-out; }
      `}</style>
    </div>
  );
}
