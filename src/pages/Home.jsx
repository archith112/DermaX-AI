import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-blue-100 to-blue-50">

      {/* Background glowing blobs */}
      <div className="absolute -top-32 -left-32 h-96 w-96 bg-sky-300/30 rounded-full blur-3xl animate-blob1 mix-blend-multiply" />
      <div className="absolute top-1/3 -right-28 h-96 w-96 bg-blue-300/25 rounded-full blur-3xl animate-blob2 mix-blend-multiply" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-80 w-80 bg-indigo-300/25 rounded-full blur-2xl animate-blob3 mix-blend-multiply" />

      <div className="relative container flex flex-col items-center justify-center text-center py-32 px-4 md:px-0 z-10">

        {/* Logo */}
        <img
          src="/logo.png"
          alt="DermaX-AI Logo"
          className="h-32 w-32 mb-6 drop-shadow-2xl"
        />

        {/* Website Name with cool gradient (no yellow) */}
        <h1 className="text-5xl md:text-6xl font-heading font-extrabold mb-4 tracking-tight
                       bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-600
                       bg-clip-text text-transparent drop-shadow-md">
          DermaX-AI
        </h1>

        {/* Tagline */}
        <p className="text-xl md:text-2xl font-semibold mb-6 text-blue-900 drop-shadow-sm">
          AI-Powered Skin Diagnosis
        </p>

        {/* Description */}
        <p className="max-w-3xl text-blue-800 mb-12 leading-relaxed text-lg md:text-xl">
          DermaX-AI leverages advanced Convolutional Neural Networks (CNN) and Vision Transformers (ViT) to accurately detect and classify skin lesions. Our AI-powered platform provides fast, reliable, and easy-to-understand analysis, helping individuals and healthcare professionals identify potential skin conditions early for better treatment outcomes.
        </p>

        {/* CTA Button with fully cool gradient */}
        <Link
          to="/services"
          className="relative inline-flex items-center justify-center px-14 py-4 rounded-3xl font-semibold text-white
                     bg-gradient-to-r from-blue-600 via-sky-400 to-indigo-600
                     shadow-lg hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]
                     transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 overflow-hidden"
        >
          Explore Our Services
          <span className="absolute inset-0 bg-gradient-to-r from-white/25 via-white/10 to-white/0
                           opacity-0 hover:opacity-40 rounded-3xl transition-opacity duration-300 pointer-events-none"></span>
        </Link>

      </div>
    </section>
  );
}

export default Home;
