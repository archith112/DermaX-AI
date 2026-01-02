function Footer() {
  return (
    <footer
      className="w-full bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50/90
                 backdrop-blur-lg py-6 px-4 md:px-8 text-blue-900 shadow-lg
                 hover:shadow-[0_4px_30px_rgba(59,130,246,0.3)] transition-all duration-300"
    >
      <div className="relative w-full flex flex-col md:flex-row items-start md:items-center justify-between">

        {/* Brand - extreme left */}
        <div className="mb-4 md:mb-0">
          <h2 className="text-2xl md:text-3xl font-heading font-extrabold tracking-wide
                         text-blue-800 drop-shadow-md">
            DermaX-AI
          </h2>
          <p className="text-sm mt-1 text-blue-700/80">
            AI-Powered Skin Diagnosis
          </p>
        </div>

        {/* Quick Links + Copyright - center */}
        <div className="mb-4 md:mb-0 md:absolute left-1/2 transform md:-translate-x-1/2 flex flex-col items-center">
          {/* Quick Links */}
          <h3 className="text-lg font-semibold mb-2 text-blue-900 drop-shadow-sm">
            Quick Links
          </h3>
          <ul className="flex gap-6 text-sm mb-2">
            <li>
              <a
                href="/about"
                className="text-blue-900/90 hover:text-blue-600 hover:drop-shadow-md
                           transition-all duration-300"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="/services"
                className="text-blue-900/90 hover:text-blue-600 hover:drop-shadow-md
                           transition-all duration-300"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="/contact"
                className="text-blue-900/90 hover:text-blue-600 hover:drop-shadow-md
                           transition-all duration-300"
              >
                Contact
              </a>
            </li>
          </ul>

          {/* Copyright */}
          <p className="text-sm text-blue-700/80">
            © {new Date().getFullYear()} DermaX-AI. All rights reserved.
          </p>
        </div>

        {/* Contact - extreme right */}
        <div className="flex flex-col items-end">
          <h3 className="text-lg font-semibold mb-2 text-blue-900 drop-shadow-sm">
            Contact
          </h3>
          <div className="text-sm text-blue-700/80 flex flex-col gap-1">
            <p>Phone: +91 XXXXXXXXXX</p>
            <p>Email: support@dermaxai.com</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
