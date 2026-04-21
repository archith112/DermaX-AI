import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, Stethoscope } from "lucide-react";

const InputField = ({ name, type, value, onChange, instruction }) => (
  <div className="flex flex-col gap-1">
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={instruction}
      className="w-full p-2.5 rounded-lg bg-gray-800 border border-gray-600 focus:outline-none focus:border-blue-500 text-sm text-white placeholder-gray-400"
      required
    />
  </div>
);

const GetStarted = () => {
  const navigate = useNavigate();

  const [selectedUserType, setSelectedUserType] = useState(null);

  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const nameRegex = /^[A-Za-z\s]+$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^[0-9]{6}$/;

  const handleSignupChange = e =>
    setSignupData({ ...signupData, [e.target.name]: e.target.value });

  const handleLoginChange = e =>
    setLoginData({ ...loginData, [e.target.name]: e.target.value });

  const handleSignupSubmit = e => {
    e.preventDefault();

    if (!nameRegex.test(signupData.name)) {
      alert("Only alphabets allowed in name");
      return;
    }

    if (!emailRegex.test(signupData.email)) {
      alert("Enter valid email");
      return;
    }

    if (!passwordRegex.test(signupData.password)) {
      alert("Password must be 6 digit PIN");
      return;
    }

    if (users.find(u => u.email === signupData.email && u.type === selectedUserType)) {
      alert("Email exists, login.");
      return;
    }

    const newUser = {
      ...signupData,
      type: selectedUserType
    };

    const updatedUsers = [
      ...users.filter(u => u.type !== selectedUserType),
      newUser
    ];

    setUsers(updatedUsers);

    alert(`${selectedUserType} account created. Please login.`);

    setSignupData({
      name: "",
      email: "",
      password: ""
    });
  };

  const handleLoginSubmit = e => {
    e.preventDefault();

    const user = users.find(
      u =>
        u.email === loginData.email &&
        u.password === loginData.password &&
        u.type === selectedUserType
    );

    if (!user) {
      alert("Invalid credentials");
      return;
    }

    localStorage.setItem("loggedInUser", JSON.stringify(user));

    navigate("/dashboard");
  };

  const handleForgotPassword = () => {
    alert("Password reset link sent (demo)");
  };

  return (
    <div className="min-h-[calc(100vh-160px)] flex flex-col items-center justify-center relative text-[#e5eef7] px-6 py-12 gap-12">

      <div className="absolute inset-0 bg-[#0b0f14] -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#1b3a57] opacity-25 blur-[140px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#2a7de1] opacity-20 blur-[140px]" />
      </div>

      <div className="w-full max-w-6xl flex flex-col items-center gap-12">

        <h1 className="text-4xl font-bold text-blue-500 text-center">
          Get Started
        </h1>

        {!selectedUserType && (
          <div className="flex flex-col gap-6 items-center">

            <p className="text-gray-300 max-w-xl text-center">
              Select your user type below. Patient is for individuals seeking
              consultation, and Doctor is for medical professionals registering
              to provide consultation.
            </p>

            <div className="flex gap-10">

              <div
                onClick={() => setSelectedUserType("patient")}
                className="cursor-pointer bg-gray-800 p-6 rounded-2xl flex flex-col items-center gap-2 shadow-xl hover:bg-gray-700 transition"
              >
                <User className="w-12 h-12 text-blue-500" />
                <span className="text-white font-semibold">Patient</span>
              </div>

              <div
                onClick={() => setSelectedUserType("doctor")}
                className="cursor-pointer bg-gray-800 p-6 rounded-2xl flex flex-col items-center gap-2 shadow-xl hover:bg-gray-700 transition"
              >
                <Stethoscope className="w-12 h-12 text-blue-500" />
                <span className="text-white font-semibold">Doctor</span>
              </div>

            </div>

            <p className="text-gray-400 text-sm text-center">
              After selecting, you can create a new account or login with an
              existing one.
            </p>

          </div>
        )}

        {selectedUserType && (
          <div className="grid md:grid-cols-2 gap-10 w-full">

            <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-xl flex flex-col gap-4">

              <h2 className="text-xl font-semibold text-blue-500 text-center">
                {selectedUserType.charAt(0).toUpperCase() +
                  selectedUserType.slice(1)}{" "}
                Sign Up
              </h2>

              <form className="flex flex-col gap-4" onSubmit={handleSignupSubmit}>

                <InputField
                  instruction="Full Name"
                  name="name"
                  type="text"
                  value={signupData.name}
                  onChange={handleSignupChange}
                />

                <InputField
                  instruction="Email"
                  name="email"
                  type="email"
                  value={signupData.email}
                  onChange={handleSignupChange}
                />

                <InputField
                  instruction="6 digit numeric PIN only"
                  name="password"
                  type="password"
                  value={signupData.password}
                  onChange={handleSignupChange}
                />

                <button className="w-full bg-blue-500 text-white py-2.5 rounded-xl mt-1">
                  Create Account
                </button>

              </form>

            </div>

            <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 shadow-xl flex flex-col gap-4">

              <h2 className="text-xl font-semibold text-blue-500 text-center">
                {selectedUserType.charAt(0).toUpperCase() +
                  selectedUserType.slice(1)}{" "}
                Login
              </h2>

              <form className="flex flex-col gap-4" onSubmit={handleLoginSubmit}>

                <InputField
                  instruction="user@gmail.com"
                  name="email"
                  type="email"
                  value={loginData.email}
                  onChange={handleLoginChange}
                />

                <InputField
                  instruction="6 digit numeric PIN only"
                  name="password"
                  type="password"
                  value={loginData.password}
                  onChange={handleLoginChange}
                />

                <div className="flex flex-col gap-3 mt-2">

                  <button className="w-full bg-blue-500 py-2.5 rounded-xl">
                    Login
                  </button>

                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-xs text-gray-300 hover:text-blue-500 text-right"
                  >
                    Forgot Password?
                  </button>

                </div>

              </form>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default GetStarted;