function About() {
  return (
    <section className="relative px-6 py-28 max-w-6xl mx-auto flex flex-col gap-20
                        bg-gradient-to-b from-blue-50 via-blue-100 to-blue-50">

      {/* Background blobs */}
      <div className="absolute -top-20 -left-20 h-80 w-80 bg-cyan-300/30 rounded-full blur-3xl animate-blob1 mix-blend-multiply" />
      <div className="absolute top-1/3 -right-28 h-96 w-96 bg-blue-400/25 rounded-full blur-3xl animate-blob2 mix-blend-multiply" />

      {/* Header */}
      <div className="text-center relative z-10">
        <h1 className="text-5xl md:text-6xl font-heading font-extrabold mb-3
                       bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500
                       bg-clip-text text-transparent drop-shadow-md">
          DermaX-AI
        </h1>
        <p className="text-xl md:text-2xl text-blue-900 font-semibold drop-shadow-sm">
          AI-Powered Skin Diagnosis
        </p>
      </div>

      {/* About Section */}
      <div className="relative z-10 card bg-white/60 backdrop-blur-md rounded-3xl p-8
                      shadow-lg hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]
                      transition-transform duration-300 hover:-translate-y-1">
        <h2 className="text-2xl md:text-3xl font-heading font-semibold mb-4
                       bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm">
          About the Platform
        </h2>
        <p className="text-blue-800 leading-relaxed text-lg md:text-xl">
          DermaX-AI is an AI-driven medical platform designed to assist in the
          early detection and diagnosis of skin conditions. Using advanced
          artificial intelligence, it analyzes skin images to provide accurate,
          reliable, and easy-to-understand diagnostic insights for both users
          and healthcare professionals.
        </p>
      </div>

      {/* Features */}
      <div className="relative z-10 card bg-white/60 backdrop-blur-md rounded-3xl p-8
                      shadow-lg hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]
                      transition-transform duration-300 hover:-translate-y-1">
        <h2 className="text-2xl md:text-3xl font-heading font-semibold mb-4
                       bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500
                       bg-clip-text text-transparent drop-shadow-sm">
          Features
        </h2>
        <ul className="list-disc list-inside text-blue-900 space-y-2 text-lg md:text-xl">
          <li className="hover:text-blue-600 transition-colors duration-300">
            AI-powered skin disease detection
          </li>
          <li className="hover:text-cyan-500 transition-colors duration-300">
            Heatmap-based visualization of affected areas
          </li>
          <li className="hover:text-blue-600 transition-colors duration-300">
            Medical-grade diagnostic reports
          </li>
          <li className="hover:text-cyan-500 transition-colors duration-300">
            User-friendly interface for all age groups
          </li>
        </ul>
      </div>

      {/* Who Can Use */}
      <div className="relative z-10 card bg-white/60 backdrop-blur-md rounded-3xl p-8
                      shadow-lg hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]
                      transition-transform duration-300 hover:-translate-y-1">
        <h2 className="text-2xl md:text-3xl font-heading font-semibold mb-4
                       bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm">
          Who Can Use This Platform
        </h2>
        <ul className="list-disc list-inside text-blue-900 space-y-2 text-lg md:text-xl">
          <li className="hover:text-blue-600 transition-colors duration-300">
            General users seeking skin health insights
          </li>
          <li className="hover:text-cyan-500 transition-colors duration-300">
            Doctors and healthcare professionals
          </li>
          <li className="hover:text-blue-600 transition-colors duration-300">
            Medical researchers and students
          </li>
        </ul>
      </div>

      {/* How to Use */}
      <div className="relative z-10 card bg-white/60 backdrop-blur-md rounded-3xl p-8
                      shadow-lg hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]
                      transition-transform duration-300 hover:-translate-y-1">
        <h2 className="text-2xl md:text-3xl font-heading font-semibold mb-4
                       bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500
                       bg-clip-text text-transparent drop-shadow-sm">
          How to Use
        </h2>
        <ol className="list-decimal list-inside text-blue-900 space-y-2 text-lg md:text-xl">
          <li className="hover:text-blue-600 transition-colors duration-300">
            Enter your personal details
          </li>
          <li className="hover:text-cyan-500 transition-colors duration-300">
            Upload a clear image of your skin condition
          </li>
          <li className="hover:text-blue-600 transition-colors duration-300">
            Wait for AI-based diagnosis results
          </li>
          <li className="hover:text-cyan-500 transition-colors duration-300">
            View heatmap and download the diagnostic report
          </li>
        </ol>
      </div>

    </section>
  );
}

export default About;
