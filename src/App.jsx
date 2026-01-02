import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";

function App() {
  return (
    <div className="min-h-screen flex flex-col font-body text-textdark bg-gradient-to-br from-[#eef6ff] via-white to-[#e6f0ff] transition-colors duration-500">
      
      {/* Navbar */}
      <Navbar />

      {/* Main content with smooth fade-in animation */}
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8 animate-fadeIn">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
