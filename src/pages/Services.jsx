import React from "react";
import { Upload, Activity, Shield, Bell } from "lucide-react";

const servicesList = [
  {
    icon: <Upload size={32} />,
    title: "Image Upload",
    description: "Upload skin lesion images for AI analysis.",
  },
  {
    icon: <Activity size={32} />,
    title: "Diagnosis Dashboard",
    description: "View disease prediction and confidence score.",
  },
  {
    icon: <Shield size={32} />,
    title: "Reports & Analytics",
    description: "Track diagnosis history and summaries.",
  },
  {
    icon: <Bell size={32} />,
    title: "Notifications",
    description: "Get result updates and alerts.",
  },
];

function Services() {
  return (
    <div className="min-h-[calc(100vh-160px)] flex flex-col items-center justify-center relative text-[#e5eef7] px-6 py-12 gap-12">

      <div className="absolute inset-0 bg-[#0b0f14] -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1b3a57] opacity-25 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#2a7de1] opacity-20 blur-[140px]" />
      </div>

      <div className="w-full max-w-6xl flex flex-col gap-8">

        <h1 className="text-4xl font-bold text-[#2a7de1] text-center">
          Our Services
        </h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {servicesList.map((service, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl shadow-black/30 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center gap-3 hover:bg-white/10"
            >
              <div className="text-[#2a7de1] group-hover:scale-105 transition">
                {service.icon}
              </div>

              <h3 className="text-lg font-semibold text-[#e5eef7] group-hover:text-[#2a7de1] transition">
                {service.title}
              </h3>

              <p className="text-xs text-[#8fa3b8] leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}

        </div>

        <section className="w-full max-w-4xl mx-auto mt-6 flex flex-col gap-3">

          <h2 className="text-2xl font-semibold text-[#2a7de1] text-center">
            How to Use DermaX-AI
          </h2>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-5 text-sm text-[#d9e2ec] flex flex-col gap-2">

            <p>• Login or create an account</p>
            <p>• Upload skin lesion image</p>
            <p>• Wait for AI diagnosis analysis</p>
            <p>• View report, confidence score and suggestions</p>

          </div>

        </section>

      </div>
    </div>
  );
}

export default Services;