import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router";

function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  function handleInputChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleUserRegister(event) {
    event.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      return alert("Fill all fields.");
    }

    try {
      const response = await fetch("https://api-inverziaa.onrender.com/register", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!data) throw new Error("Failed to register!");

      console.log(data);
    } catch (error) {
      alert(error.message || "An error occurred while registering.");
    }
  }

  return (
    <section className="flex justify-center items-center h-screen bg-gray-50">
      <div className="bg-white shadow-lg p-8 rounded-2xl w-[380px] border border-gray-200">
        <h1 className="text-center text-3xl font-bold text-gray-800">
          Create Account
        </h1>
        <p className="text-center text-gray-500 mt-1 mb-6">
          Join us and start your journey
        </p>

        <form className="flex flex-col space-y-5" onSubmit={handleUserRegister}>
          {/* Username */}
          <div className="flex flex-col space-y-2">
            <label className="font-medium text-gray-700">Username</label>
            <input
              type="text"
              name="name"
              placeholder="John Doe"
              onChange={handleInputChange}
              className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:outline-none"
            />
          </div>

          {/* Email */}
          <div className="flex flex-col space-y-2">
            <label className="font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              placeholder="johndoe@gmail.com"
              onChange={handleInputChange}
              className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-400 focus:outline-none"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col space-y-2">
            <label className="font-medium text-gray-700">Password</label>

            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-3 focus-within:ring-2 focus-within:ring-emerald-400">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                onChange={handleInputChange}
                className="grow border-none outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <Eye className="text-gray-500" />
                ) : (
                  <EyeOff className="text-gray-500" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="bg-emerald-500 hover:bg-emerald-600 transition text-white py-3 rounded-full text-lg font-semibold"
          >
            Register
          </button>

          <p className="text-center text-gray-600">
            Already have an account?
            <Link to={"/"} className="text-emerald-600 font-medium ml-1">
              Login here
            </Link>
          </p>
        </form>
      </div>
    </section>
  );
}

export default RegisterPage;
