import React from "react";
import { Link } from "react-router-dom";
import { Shield, Upload, Activity, Bell } from "lucide-react";

const services = [
  { icon: <Upload size={28} />, title: "Image Upload", description: "Upload skin images" },
  { icon: <Activity size={28} />, title: "Diagnosis Dashboard", description: "Instant AI insights" },
  { icon: <Shield size={28} />, title: "Reports & Analytics", description: "Health reports" },
  { icon: <Bell size={28} />, title: "Notifications", description: "Real-time alerts" },
];

function Home() {
  return (
    <div className="min-h-[calc(100vh-160px)] flex flex-col items-center justify-center relative text-[#e5eef7] px-6 py-12 gap-12">

      <div className="absolute inset-0 bg-[#0b0f14] -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1b3a57] opacity-25 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#2a7de1] opacity-20 blur-[140px]" />
      </div>

      <div className="flex flex-col items-center w-full max-w-6xl gap-12">

        <section className="flex flex-col md:flex-row items-center justify-between w-full gap-10">

          <div className="flex justify-center md:w-1/2">
            <img
              src="/logo.png"
              alt="DermaX AI Logo"
              className="w-40 h-40 md:w-48 md:h-48 object-contain drop-shadow-xl"
            />
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-5 md:w-1/2">

            <h1 className="text-5xl md:text-6xl font-extrabold bg-linear-to-r from-[#2a7de1] to-[#1b3a57] bg-clip-text text-transparent">
              DermaX-AI
            </h1>

            <p className="text-lg font-medium text-[#a9c1d9]">
              Healthy skin, powered by intelligence
            </p>

            <p className="text-sm md:text-base leading-relaxed text-[#d9e2ec] opacity-95 max-w-md">
              Early skin lesion detection using AI. Upload images and get instant diagnostic insights.
            </p>

            <Link
              to="/get-started"
              className="mt-2 px-8 py-3 rounded-xl text-white font-semibold text-sm
              bg-linear-to-r from-[#2a7de1] to-[#1b3a57]
              hover:opacity-90 transition-all duration-300 shadow-lg"
            >
              Get Started
            </Link>

          </div>
        </section>

        <section className="w-full max-w-6xl">

          <h2 className="text-3xl font-semibold mb-8 text-center text-[#2a7de1]">
            Our Services
          </h2>

          <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">

            {services.map((service, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl shadow-black/30 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center gap-2 text-center hover:bg-white/10"
              >

                <div className="text-[#2a7de1] group-hover:scale-105 transition duration-300">
                  {service.icon}
                </div>

                <p className="font-medium text-lg text-[#e5eef7] group-hover:text-[#2a7de1] transition">
                  {service.title}
                </p>

                <p className="text-xs md:text-sm text-[#8fa3b8]">
                  {service.description}
                </p>

              </div>
            ))}

          </div>
        </section>

      </div>

    </div>
  );
}

export default Home;