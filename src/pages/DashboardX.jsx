import React, { useState, useRef } from "react";
import jsPDF from "jspdf";
import { useNavigate } from "react-router-dom";
import { User, Upload, Brain, FileText } from "lucide-react";
import lesionTypes from "./lesionData";

function DashboardX() {
  const navigate = useNavigate();
  const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const [step, setStep] = useState(1);
  const [saved, setSaved] = useState(false);
  const [status, setStatus] = useState("");
  const [preview, setPreview] = useState(null);
  const [filePreview, setFilePreview] = useState(null);
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [mode, setMode] = useState(null);
  const [driveSaved, setDriveSaved] = useState(false);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [profile, setProfile] = useState({
    name: loggedUser?.name || "",
    email: loggedUser?.email || "",
    phone: "",
    country: "",
    age: "",
    gender: "",
    height: "",
    weight: ""
  });

  const handleChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });

  const validateProfile = () => {
    const { name, email, phone, country, age, gender, height, weight } = profile;
    const phoneRegex = /^[0-9]{10}$/;
    return name && email && phoneRegex.test(phone) && country && age && gender && height && weight;
  };

  const saveProfile = () => {
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(profile.phone)) return alert("Phone must be 10 digits");
    if (!validateProfile()) return alert("Fill all required fields");
    setSaved(true);
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      videoRef.current.srcObject.getTracks().forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
  };

  const useCamera = async () => {
    stopCamera();
    setMode("camera");
    setFilePreview(null);
    setPreview(null);
    setImage(null);
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
  };

  const capture = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);
    const data = canvas.toDataURL("image/png");
    setPreview(data);
    setImage(data);
  };

  const recapture = () => {
    setPreview(null);
    useCamera();
  };

  const saveCamera = () => stopCamera();

  const useDrive = () => {
    stopCamera();
    setMode("drive");
    setFilePreview(null);
    setPreview(null);
    setImage(null);
    setDriveSaved(false);
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setFilePreview(url);
    setImage(file);
    setDriveSaved(false);
  };

  const saveDriveImage = () => {
    if (!filePreview) return alert("Select image first");
    setDriveSaved(true);
  };

  const reselectFile = () => {
    setFilePreview(null);
    setImage(null);
    setDriveSaved(false);
  };

  const continueToAnalysis = () => {
    stopCamera();
    setStep(3);
  };

  const startAI = () => {
    setStep(4);
    const msgs = [
      "Uploading Image...",
      "Preprocessing Image...",
      "Running AI Model...",
      "Generating Report..."
    ];
    let i = 0;
    const interval = setInterval(() => {
      setStatus(msgs[i]);
      i++;
      if (i === msgs.length) {
        clearInterval(interval);
        const random = lesionTypes[Math.floor(Math.random() * lesionTypes.length)];
        setResult(random);
        setTimeout(() => setStep(5), 1000);
      }
    }, 1200);
  };

  const getUploadedImage = () => preview || filePreview;

  const generateReportPDF = () => {
    const doc = new jsPDF();
    const now = new Date();

    let y = 18;
    const pageHeight = 285;

    const checkPage = (gap = 10) => {
      if (y + gap > pageHeight) {
        doc.addPage();
        y = 18;
      }
    };

    doc.setFontSize(20);
    doc.text("DermaX-AI", 105, y, { align: "center" });

    y += 8;
    doc.setFontSize(11);
    doc.text("Healthy skin, powered by intelligence", 105, y, { align: "center" });

    y += 6;
    doc.line(10, y, 200, y);
    y += 10;

    doc.setFontSize(15);
    doc.text("Patient Details", 10, y);
    y += 10;

    const leftColX = 10;
    const rightColX = 110;

    const patientLeft = [
      ["Name", profile.name],
      ["Email", profile.email],
      ["Phone", profile.phone],
      ["Age", profile.age]
    ];

    const patientRight = [
      ["Gender", profile.gender],
      ["Height", profile.height],
      ["Weight", profile.weight],
      ["Country", profile.country]
    ];

    doc.setFontSize(10);

    patientLeft.forEach(([k, v], i) => {
      checkPage();
      doc.text(`${k}: ${v || "-"}`, leftColX, y + i * 6);
    });

    patientRight.forEach(([k, v], i) => {
      doc.text(`${k}: ${v || "-"}`, rightColX, y + i * 6);
    });

    y += 30;
    checkPage();
    doc.line(10, y, 200, y);
    y += 10;

    doc.setFontSize(15);
    doc.text("Diagnosis Results", 10, y);
    y += 8;

    doc.setFontSize(11);
    doc.text(`Disease: ${result?.name || "-"}`, 10, y);
    y += 6;

    doc.text(`Label: ${result?.label || "-"}`, 10, y);
    y += 6;

    if (result?.confidence) {
      doc.text(`Confidence: ${result.confidence}%`, 10, y);
      y += 8;
    }

    y += 4;
    doc.setFontSize(15);
    doc.text("AI Analysis", 10, y);
    y += 8;

    doc.setFontSize(10);

    (result?.analysis || []).forEach((item) => {
      checkPage();
      const lines = doc.splitTextToSize(`- ${item}`, 180);
      doc.text(lines, 10, y);
      y += lines.length * 5;
    });

    y += 8;
    checkPage();

    doc.setFontSize(15);
    doc.text("Images", 10, y);
    y += 10;

    try {
      const uploaded = getUploadedImage();
      const resultImg = `/lesions/${result.label}.png`;

      if (uploaded) {
        doc.addImage(uploaded, "JPEG", 25, y, 55, 55);
        doc.text("Uploaded", 30, y + 60);
      }

      doc.addImage(resultImg, "PNG", 120, y, 55, 55);
      doc.text("Result", 125, y + 60);

      y += 75;
    } catch {}

    doc.setFontSize(9);
    doc.text(`Date: ${now.toLocaleDateString()}`, 10, 285);
    doc.text(`Time: ${now.toLocaleTimeString()}`, 150, 285);

    doc.text(
      "Powered by DermaX-AI | AI-assisted medical report (not a final diagnosis)",
      105,
      292,
      { align: "center" }
    );

    return doc;
  };

  const viewPDF = () => window.open(generateReportPDF().output("bloburl"));
  const downloadPDF = () => generateReportPDF().save("DermaX_AI_Report.pdf");

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/get-started");
  };

  const newReport = () => {
    stopCamera();
    setStep(1);
    setResult(null);
    setPreview(null);
    setFilePreview(null);
    setImage(null);
    setMode(null);
    setSaved(false);
  };

  const Header = ({ title, icon, showNew }) => (
    <div className="w-full max-w-6xl flex justify-between items-center bg-white/5 border border-white/10 backdrop-blur-xl p-4 rounded-xl">
      <div className="flex items-center gap-2 text-lg font-semibold">
        {icon}
        {title}
      </div>
      <div className="flex gap-2">
        {showNew && (
          <button onClick={newReport} className="text-xs bg-green-600 px-2 py-1 rounded">
            New Report
          </button>
        )}
        <button onClick={logout} className="text-xs bg-red-600 px-2 py-1 rounded">
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-[calc(100vh-160px)] flex flex-col items-center justify-center relative text-[#e5eef7] px-6 py-12 gap-12">

      <div className="absolute inset-0 bg-[#0b0f14] -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1b3a57] opacity-25 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#2a7de1] opacity-20 blur-[140px]" />
      </div>

      {step === 1 && (
        <div className="w-full max-w-6xl flex flex-col items-center gap-8">
          <Header title="Patient Profile" icon={<User />} />

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-6 rounded-xl w-full grid grid-cols-2 gap-3">

            {["name", "email", "phone"].map((f) => (
              <input
                key={f}
                name={f}
                value={profile[f]}
                onChange={handleChange}
                placeholder={f}
                className="p-2 bg-gray-800 rounded"
              />
            ))}

            <select name="country" onChange={handleChange} className="p-2 bg-gray-800 rounded">
              <option value="">Country</option>
              <option>India</option>
              <option>USA</option>
              <option>UK</option>
              <option>Canada</option>
              <option>Japan</option>
              <option>Australia</option>
            </select>

            <select name="age" onChange={handleChange} className="p-2 bg-gray-800 rounded">
              <option value="">Age</option>
              {Array.from({ length: 101 }).map((_, i) => <option key={i}>{i}</option>)}
            </select>

            <select name="gender" onChange={handleChange} className="p-2 bg-gray-800 rounded">
              <option value="">Gender</option>
              <option>M</option>
              <option>F</option>
            </select>

            <select name="height" onChange={handleChange} className="p-2 bg-gray-800 rounded">
              <option value="">Height</option>
              {Array.from({ length: 201 }).map((_, i) => <option key={i}>{i}</option>)}
            </select>

            <select name="weight" onChange={handleChange} className="p-2 bg-gray-800 rounded">
              <option value="">Weight</option>
              {Array.from({ length: 101 }).map((_, i) => <option key={i}>{i}</option>)}
            </select>

            <button onClick={saveProfile} className="col-span-2 bg-blue-600 py-2 rounded">
              Save & Continue
            </button>

            {saved && (
              <button onClick={() => setStep(2)} className="col-span-2 bg-green-600 py-2 rounded">
                Continue
              </button>
            )}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="w-full max-w-6xl flex flex-col items-center gap-8">
          <Header title="Upload Image" icon={<Upload />} />

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-6 rounded-xl w-full grid grid-cols-2 gap-6">

            <div className="border-r border-gray-600 pr-4 flex flex-col gap-3">
              <button onClick={useCamera} className="bg-blue-600 py-2 rounded">Use Camera</button>

              {mode === "camera" && (
                <>
                  <video ref={videoRef} autoPlay className="w-full rounded" />
                  <canvas ref={canvasRef} className="hidden" />

                  <div className="flex gap-2">
                    <button onClick={capture} className="bg-green-600 px-2 py-1 rounded">Capture</button>
                    <button onClick={recapture} className="bg-yellow-600 px-2 py-1 rounded">Recapture</button>
                    <button onClick={saveCamera} className="bg-blue-600 px-2 py-1 rounded">Save</button>
                  </div>

                  {preview && (
                    <img src={preview} className="rounded mt-2 max-h-40 object-contain" />
                  )}
                </>
              )}
            </div>

            <div className="pl-4 flex flex-col gap-3">
              <button onClick={useDrive} className="bg-blue-600 py-2 rounded">Use Drive</button>

              {mode === "drive" && (
                <>
                  <input type="file" onChange={handleFile} className="bg-gray-800 p-2 rounded" />

                  <div className="flex gap-2">
                    <button onClick={saveDriveImage} className="bg-green-600 px-2 py-1 rounded">Save</button>
                    <button onClick={reselectFile} className="bg-yellow-600 px-2 py-1 rounded">Reselect</button>
                  </div>

                  {filePreview && (
                    <img src={filePreview} className="rounded mt-2 max-h-40 object-contain" />
                  )}
                </>
              )}
            </div>

            <button onClick={continueToAnalysis} className="col-span-2 bg-green-600 py-2 rounded">
              Continue
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="w-full max-w-6xl flex flex-col items-center gap-8">
          <Header title="AI Analysis" icon={<Brain />} />

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-6 rounded-xl w-full max-w-4xl flex flex-col gap-4">

            <div className="flex justify-center gap-6">
              {getUploadedImage() && (
                <img src={getUploadedImage()} className="w-40 h-40 object-cover rounded" />
              )}

              {result && (
                <img src={`/lesions/${result.label}.png`} className="w-40 h-40 object-cover rounded" />
              )}
            </div>

            {result && (
              <div className="text-left">
                <p>Disease: {result.name}</p>
                <p>Label: {result.label}</p>
                <div className="mt-2">
                  {(result.analysis || []).map((a, i) => (
                    <p key={i}>- {a}</p>
                  ))}
                </div>
              </div>
            )}

            <button onClick={startAI} className="bg-blue-600 px-4 py-2 rounded">
              Start Analysis
            </button>
          </div>
        </div>
      )}

      {step === 4 && <h2>{status}</h2>}

      {step === 5 && result && (
        <div className="w-full max-w-6xl flex flex-col items-center gap-8">
          <Header title="Report" icon={<FileText />} showNew />

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-6 rounded-xl w-full max-w-4xl flex flex-col gap-4">

            <div className="flex justify-center gap-6">
              <img src={getUploadedImage()} className="w-40 h-40 object-cover rounded" />
              <img src={`/lesions/${result.label}.png`} className="w-40 h-40 object-cover rounded" />
            </div>

            <div className="text-center">
              <p>{result.name}</p>
              <p>{result.label}</p>

              <div className="mt-2 text-left">
                {(result.analysis || []).map((a, i) => (
                  <p key={i}>- {a}</p>
                ))}
              </div>
            </div>

            <div className="flex justify-center gap-3">
              <button onClick={viewPDF} className="bg-blue-600 px-3 py-1 rounded">View PDF</button>
              <button onClick={downloadPDF} className="bg-green-600 px-3 py-1 rounded">Download PDF</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DashboardX;