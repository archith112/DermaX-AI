import React from "react";
import { Target, User } from "lucide-react";

function AboutUs() {
  return (
    <div className="min-h-[calc(100vh-160px)] flex flex-col items-center justify-center relative text-[#e5eef7] px-6 py-12 gap-12">
      <div className="absolute inset-0 bg-[#0b0f14] -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1b3a57] opacity-25 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#2a7de1] opacity-20 blur-[140px]" />
      </div>

      <div className="w-full max-w-6xl flex flex-col gap-8">
        <h1 className="text-4xl font-bold text-[#2a7de1] text-center">
          About Us
        </h1>

        <div className="flex flex-col items-center gap-3 text-center">
          <img
            src="/logo.png"
            alt="DermaX AI"
            className="w-28 h-28 object-contain drop-shadow-xl"
          />

          <h2 className="text-3xl md:text-4xl font-extrabold bg-linear-to-r from-[#2a7de1] to-[#1b3a57] bg-clip-text text-transparent">
            DermaX-AI
          </h2>

          <p className="text-sm md:text-base text-[#a9c1d9]">
            Healthy skin, powered by intelligence
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 w-full">
          <div className="bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-center gap-2 mb-3 text-[#2a7de1]">
              <Target size={22} />
              <h3 className="text-xl md:text-2xl font-semibold">
                Our Mission
              </h3>
            </div>

            <p className="text-sm text-[#d9e2ec] leading-relaxed">
              DermaX-AI assists in early detection of skin lesions using artificial
              intelligence. Our mission is to provide quick, reliable, and accessible
              preliminary skin health insights through modern web technology and AI.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-center gap-2 mb-3 text-[#2a7de1]">
              <User size={22} />
              <h3 className="text-xl md:text-2xl font-semibold">
                Developer Details
              </h3>
            </div>

            <p className="text-sm text-[#d9e2ec] leading-relaxed">
              Developed as a medical AI web project focusing on practical healthcare
              assistance and modern UI design.
            </p>

            <ul className="mt-3 text-xs text-[#8fa3b8] space-y-1">
              <li>Technology Stack: React, Vite, Tailwind CSS, JavaScript</li>
              <li>Focus: AI-based skin lesion diagnosis interface</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;