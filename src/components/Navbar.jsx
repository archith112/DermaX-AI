import { NavLink } from "react-router-dom";

function Navbar() {
  const linkClasses = ({ isActive }) =>
    `relative text-sm md:text-base tracking-wide font-medium transition-all duration-300 ${
      isActive
        ? "text-blue-700 after:absolute after:left-0 after:-bottom-1 after:h-[3px] after:w-full after:bg-blue-700"
        : "text-blue-900/90 hover:text-blue-600 hover:drop-shadow-md"
    }`;

  return (
    <nav
      className="sticky top-0 z-50 flex items-center justify-between px-8 py-4
                 bg-gradient-to-r from-blue-50 via-blue-100 to-blue-50/90
                 backdrop-blur-lg shadow-lg hover:shadow-[0_4px_30px_rgba(59,130,246,0.3)]
                 transition-all duration-300"
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <img
          src="/logo.png"
          alt="DermaX-AI Logo"
          className="h-12 w-12 drop-shadow-xl"
        />
        <span className="text-2xl md:text-3xl font-heading font-extrabold tracking-wide
                         text-blue-800 drop-shadow-sm">
          DermaX-AI
        </span>
      </div>

      {/* Navigation Links */}
      <div className="flex items-center gap-10">
        <NavLink to="/" className={linkClasses}>
          Home
        </NavLink>
        <NavLink to="/about" className={linkClasses}>
          About
        </NavLink>
        <NavLink to="/services" className={linkClasses}>
          Services
        </NavLink>
        <NavLink to="/contact" className={linkClasses}>
          Contact
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
