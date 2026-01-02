function Contact() {
  return (
    <section className="relative px-6 py-28 max-w-6xl mx-auto flex flex-col gap-20
                        bg-gradient-to-b from-blue-50 via-blue-100 to-blue-50">

      {/* Background blobs */}
      <div className="absolute -top-24 -left-24 h-80 w-80 bg-cyan-300/30 rounded-full blur-3xl animate-blob1 mix-blend-multiply" />
      <div className="absolute top-1/3 -right-28 h-96 w-96 bg-blue-400/25 rounded-full blur-3xl animate-blob2 mix-blend-multiply" />

      {/* Header */}
      <div className="text-center relative z-10">
        <h1 className="text-5xl md:text-6xl font-heading font-extrabold mb-2
                       bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500
                       bg-clip-text text-transparent drop-shadow-md">
          DermaX-AI
        </h1>
        <p className="text-xl md:text-2xl text-blue-900 font-semibold drop-shadow-sm">
          AI-Powered Skin Diagnosis
        </p>
      </div>

      {/* Content Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* Left: Contact Form */}
        <div className="card bg-white/60 backdrop-blur-md rounded-3xl p-8
                        shadow-lg hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]
                        transition-transform duration-300 hover:-translate-y-1">
          <h2 className="text-2xl md:text-3xl font-heading font-semibold mb-6
                         bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm">
            Send a Message
          </h2>

          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-2xl border border-blue-300 bg-white/70 backdrop-blur-md
                         text-blue-900 placeholder:text-blue-700/70 focus:ring-2 focus:ring-blue-500
                         focus:outline-none transition-all duration-300"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-2xl border border-blue-300 bg-white/70 backdrop-blur-md
                         text-blue-900 placeholder:text-blue-700/70 focus:ring-2 focus:ring-blue-500
                         focus:outline-none transition-all duration-300"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full p-4 rounded-2xl border border-blue-300 bg-white/70 backdrop-blur-md
                         text-blue-900 placeholder:text-blue-700/70 focus:ring-2 focus:ring-blue-500
                         focus:outline-none transition-all duration-300"
            />

            <button className="relative inline-block px-8 py-3 rounded-2xl font-semibold text-white
                               bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500
                               shadow-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]
                               transition-all duration-300 hover:-translate-y-1 hover:scale-105 overflow-hidden">
              Send Message
              <span className="absolute inset-0 bg-gradient-to-r from-white/30 to-white/0
                               opacity-0 hover:opacity-40 rounded-2xl transition-opacity duration-300 pointer-events-none"></span>
            </button>
          </form>
        </div>

        {/* Right: Contact Info */}
        <div className="card bg-white/60 backdrop-blur-md rounded-3xl p-8
                        shadow-lg hover:shadow-[0_0_25px_rgba(59,130,246,0.4)]
                        transition-transform duration-300 hover:-translate-y-1 flex flex-col gap-5">
          <h2 className="text-2xl md:text-3xl font-heading font-semibold mb-4
                         bg-gradient-to-r from-blue-500 via-cyan-500 to-indigo-500
                         bg-clip-text text-transparent drop-shadow-sm">
            Contact Information
          </h2>

          <p className="text-blue-800 text-lg">
            <span className="font-semibold text-blue-900">Phone:</span> +91 XXXXXXXXXX
          </p>
          <p className="text-blue-800 text-lg">
            <span className="font-semibold text-blue-900">Email:</span> support@dermaxai.com
          </p>
          <p className="text-blue-800 text-lg">
            <span className="font-semibold text-blue-900">Address:</span> 123 Medical Street, Hyderabad, India
          </p>
        </div>

      </div>
    </section>
  );
}

export default Contact;
