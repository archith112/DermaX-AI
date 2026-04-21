import React, { useState } from "react";
import { Mail, Phone, Globe, ChevronDown } from "lucide-react";

function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [activeFAQ, setActiveFAQ] = useState(null);

  const nameRegex = /^[A-Za-z]+(?:\s[A-Za-z]+)*$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!nameRegex.test(name)) {
      alert("Name should contain only alphabets");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Enter a valid email format");
      return;
    }

    if (message.length < 5) {
      alert("Message should contain at least 5 characters");
      return;
    }

    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  const faqs = [
    {
      q: "How does DermaX-AI work?",
      a: "Upload a skin lesion image and AI provides preliminary diagnosis.",
    },
    {
      q: "Is diagnosis 100% accurate?",
      a: "No AI is perfect. This is only a screening tool.",
    },
    {
      q: "Is my data stored?",
      a: "User data is handled securely and not shared publicly.",
    },
    {
      q: "Can I use it on mobile?",
      a: "Yes, the website is responsive across devices.",
    },
  ];

  return (
    <div className="min-h-[calc(100vh-160px)] flex flex-col items-center justify-center relative text-[#e5eef7] px-6 py-12 gap-12">

      <div className="absolute inset-0 bg-[#0b0f14] -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1b3a57] opacity-25 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#2a7de1] opacity-20 blur-[140px]" />
      </div>

      <div className="w-full max-w-6xl flex flex-col gap-8">

        <h1 className="text-4xl font-bold text-[#2a7de1] text-center">
          Contact Us
        </h1>

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl rounded-2xl p-6 flex flex-col gap-4">

            <h2 className="text-xl font-semibold text-[#2a7de1] text-center">
              Send a Message
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3 text-sm">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="p-2.5 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-[#2a7de1]"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                className="p-2.5 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-[#2a7de1]"
                required
              />

              <textarea
                name="message"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                className="p-2.5 rounded-lg bg-white/5 border border-white/10 focus:outline-none focus:border-[#2a7de1] h-24 resize-none"
                required
              />

              <button
                type="submit"
                className="bg-linear-to-r from-[#2a7de1] to-[#1b3a57] text-white py-2.5 rounded-xl hover:opacity-90 transition"
              >
                Send Message
              </button>

            </form>
          </div>

          <div className="flex flex-col gap-6">

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl rounded-2xl p-6 text-sm flex flex-col gap-3">

              <h2 className="text-xl font-semibold text-[#2a7de1] text-center">
                Contact Details
              </h2>

              <p className="flex items-center gap-2">
                <Phone size={16}/> +91 98765 43210
              </p>

              <p className="flex items-center gap-2">
                <Mail size={16}/> dermaxai@gmail.com
              </p>

              <p className="flex items-center gap-2">
                <Globe size={16}/> www.dermaxai.com
              </p>

            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl rounded-2xl p-6 text-sm flex flex-col gap-3">

              <h2 className="text-xl font-semibold text-[#2a7de1] text-center">
                FAQs
              </h2>

              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    onClick={() =>
                      setActiveFAQ(activeFAQ === index ? null : index)
                    }
                    className="cursor-pointer bg-white/5 border border-white/10 rounded-xl p-4 transition"
                  >
                    <div className="flex justify-between items-center">
                      <p className="font-medium">{faq.q}</p>
                      <ChevronDown
                        size={18}
                        className={`transition-transform ${
                          activeFAQ === index ? "rotate-180" : ""
                        }`}
                      />
                    </div>

                    <div
                      className={`grid transition-all duration-300 ${
                        activeFAQ === index
                          ? "grid-rows-[1fr] opacity-100 mt-2"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <p className="overflow-hidden text-[#8fa3b8]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default ContactUs;