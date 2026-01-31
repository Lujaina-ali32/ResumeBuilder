import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import Swal from "sweetalert2";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signup = async () => {
    if (!email || !password) {
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text: "All fields are required",
      });
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Swal.fire({
        icon: "success",
        title: "Account Created 🎉",
        text: "Welcome to Resume Builder",
        confirmButtonColor: "#4F46E5",
      }).then(() => navigate("/builder"));
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
        confirmButtonColor: "#EF4444",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-purple-500 to-pink-400 overflow-hidden">

      {/* Animated Background Blobs */}
      <div className="absolute w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob -top-16 -left-16"></div>
      <div className="absolute w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-2000 -bottom-16 -right-16"></div>

      {/* Card */}
      <div className="relative flex flex-col md:flex-row bg-white/30 backdrop-blur-lg rounded-3xl shadow-xl overflow-hidden max-w-5xl w-full">

        {/* Image Side */}
        <div className="hidden md:flex md:w-1/2">
          <img
            src="https://i.pinimg.com/736x/c1/76/47/c17647a3266f4f8b685b9bf042d60e8e.jpg"
            alt="Resume Builder"
            className="object-cover w-full h-full"
          />
        </div>

        {/* Form Side */}
        <div className="w-full md:w-1/2 p-10 space-y-6">
          <h2 className="text-3xl font-bold text-white drop-shadow-lg text-center md:text-left">
            Sign Up
          </h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 rounded-xl border-2 border-white/30 bg-white/20 text-white placeholder-white/70 focus:border-white focus:ring-2 focus:ring-indigo-500 transition"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 rounded-xl border-2 border-white/30 bg-white/20 text-white placeholder-white/70 focus:border-white focus:ring-2 focus:ring-indigo-500 transition"
          />

          <button
            onClick={signup}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-lg transition transform hover:scale-105"
          >
            Create Account
          </button>

          <p className="text-center text-white/80">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-white font-bold underline hover:text-yellow-300"
            >
              Log In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
