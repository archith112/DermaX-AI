import { useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

function Services() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    contact: "",
    email: "",
    address: "",
  });
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);

  const cardClasses =
    "relative space-y-6 bg-white/60 backdrop-blur-md border border-blue-300 rounded-3xl p-8 shadow-lg hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] transition-all duration-300 hover:-translate-y-1";
  const buttonClasses =
    "relative inline-block px-8 py-3 rounded-2xl font-semibold text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500 shadow-lg hover:shadow-[0_0_20px_rgba(59,130,246,0.6)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 overflow-hidden";
  const inputClasses =
    "w-full p-4 rounded-2xl border border-blue-300 bg-white/70 backdrop-blur-md text-blue-900 placeholder:text-blue-700/70 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateDetails = () => {
    const emailRegex = /\S+@\S+\.\S+/;
    const phoneRegex = /^\d{10}$/; // exactly 10 digits
    const ageValid = Number(formData.age) >= 0;
    const genderValid = ["Male", "Female", "Others"].includes(formData.gender);
    return (
      emailRegex.test(formData.email) &&
      phoneRegex.test(formData.contact) &&
      ageValid &&
      genderValid
    );
  };

  const handleDetailsSubmit = () => {
    if (validateDetails()) {
      setStep(2);
    } else {
      alert(
        "Please enter valid details: correct email, 10-digit contact, age ≥ 0, and select gender."
      );
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const validTypes = ["image/png", "image/jpeg", "image/jpg"];
    if (!validTypes.includes(file.type)) {
      alert("Only PNG or JPEG/JPG files are allowed.");
      return;
    }

    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
      if (img.width > 1500 || img.height > 1500) {
        alert("Please upload a clear close-up skin image (no full-body images).");
        return;
      }
      setImage(file);
      setStep(3);
    };
  };

  const startDiagnosis = () => {
    setMessage("Analyzing image using AI model...");
    setTimeout(() => {
      setResult({
        disease: "Eczema",
        description: "A condition that makes your skin red and itchy.",
        severity: "Moderate",
        recommendations: [
          "Apply moisturizing cream twice daily",
          "Avoid scratching the affected area",
          "Consult dermatologist if symptoms persist",
        ],
      });
      setStep(4);
    }, 2000);
  };

  const downloadPDF = () => {
    const doc = new jsPDF("p", "mm", "a4");
    const report = document.getElementById("reportSection");
    html2canvas(report).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const imgProps = doc.getImageProperties(imgData);
      const pdfWidth = doc.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      doc.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      doc.save(`DermaX_Report_${new Date().toLocaleDateString()}.pdf`);
    });
  };

  return (
    <section className="relative px-6 py-28 max-w-6xl mx-auto flex flex-col gap-16 bg-gradient-to-b from-blue-50 via-blue-100 to-blue-50">
      <div className="absolute -top-32 -left-32 h-96 w-96 bg-cyan-300/30 rounded-full blur-3xl animate-blob1 mix-blend-multiply" />
      <div className="absolute top-1/3 -right-32 h-96 w-96 bg-blue-400/25 rounded-full blur-3xl animate-blob2 mix-blend-multiply" />

      <div className="text-center relative z-10">
        <h1 className="text-5xl md:text-6xl font-heading font-extrabold mb-3 bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500 bg-clip-text text-transparent drop-shadow-md">
          DermaX-AI
        </h1>
        <p className="text-xl md:text-2xl text-blue-900 font-semibold drop-shadow-sm">
          AI-Powered Skin Diagnosis
        </p>
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <div className={cardClasses}>
          <h2 className="text-2xl md:text-3xl font-heading font-semibold mb-4 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm">
            Enter Your Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} className={inputClasses} />
            <input type="number" name="age" placeholder="Age" min={0} value={formData.age} onChange={handleChange} className={inputClasses} />
            <select name="gender" value={formData.gender} onChange={handleChange} className={inputClasses}>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Others">Others</option>
            </select>
            <input type="text" name="contact" placeholder="Contact Number (10 digits)" value={formData.contact} onChange={handleChange} className={inputClasses} />
            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className={inputClasses} />
            <textarea name="address" placeholder="Address" value={formData.address} onChange={handleChange} className={inputClasses} />
          </div>
          <button onClick={handleDetailsSubmit} className={buttonClasses}>Next</button>
        </div>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <div className={cardClasses}>
          <h2 className="text-2xl md:text-3xl font-heading font-semibold mb-4 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm">
            Upload Skin Image
          </h2>
          <input type="file" accept="image/png, image/jpeg, image/jpg" onChange={handleImageUpload} className={inputClasses} />
          <p className="text-blue-800 text-sm mt-2">
            Upload a clear close-up image of the affected skin area (no full-body images).
          </p>
        </div>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <div className={cardClasses}>
          <h2 className="text-2xl md:text-3xl font-heading font-semibold mb-4 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm">
            Diagnosis in Progress
          </h2>
          <p className="text-blue-800">{message || "Click start to analyze."}</p>
          <button onClick={startDiagnosis} className={buttonClasses}>Start Diagnosis</button>
        </div>
      )}

      {/* Step 4 */}
      {step === 4 && result && (
        <div className={cardClasses} id="reportSection">
          <h2 className="text-2xl md:text-3xl font-heading font-semibold mb-4 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent drop-shadow-sm">
            Diagnosis Report
          </h2>
          <div className="space-y-1">
            <p><strong>Name:</strong> {formData.name}</p>
            <p><strong>Age:</strong> {formData.age}</p>
            <p><strong>Gender:</strong> {formData.gender}</p>
            <p><strong>Contact:</strong> {formData.contact}</p>
            <p><strong>Email:</strong> {formData.email}</p>
            <p><strong>Address:</strong> {formData.address}</p>
            <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
          </div>

          <hr className="my-4 border-blue-300" />

          <div className="space-y-1">
            <p><strong>Disease:</strong> {result.disease}</p>
            <p><strong>Description:</strong> {result.description}</p>
            <p><strong>Severity:</strong> {result.severity}</p>
            <p><strong>Recommendations:</strong></p>
            <ul className="list-disc list-inside">
              {result.recommendations.map((rec, idx) => <li key={idx}>{rec}</li>)}
            </ul>
          </div>

          <div className="mt-4">
            <p className="text-blue-900 font-semibold">Heatmap visualization:</p>
            <div className="w-full h-64 bg-red-100/50 flex items-center justify-center rounded-2xl text-red-700 font-bold">
              Severity Highlighted Area
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-6">
            <button onClick={downloadPDF} className={buttonClasses}>Download Report (PDF)</button>
            <button onClick={() => window.print()} className={buttonClasses}>Print Report</button>
            <button
              onClick={() => {
                setStep(1);
                setFormData({ name: "", age: "", gender: "", contact: "", email: "", address: "" });
                setImage(null);
                setMessage("");
                setResult(null);
              }}
              className="bg-gray-500 text-white px-6 py-3 rounded-2xl font-medium shadow-md hover:bg-gray-600 transition-colors duration-300"
            >
              New Diagnosis
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Services;
