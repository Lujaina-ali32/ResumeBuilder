import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase"; 
import Swal from "sweetalert2";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const user = auth.currentUser;

const handleLogout = () => {
  auth.signOut()
    .then(() => {
      Swal.fire({
        title: '🎉 Logged Out!',
        text: 'You have been logged out successfully.',
        icon: 'success',
        confirmButtonText: 'OK',
        timer: 1800,
        timerProgressBar: true,
        background: '#4f46e5', 
        color: '#fff',
        showClass: {
          popup: 'animate__animated animate__fadeInDown'
        },
        hideClass: {
          popup: 'animate__animated animate__fadeOutUp'
        }
      });
      navigate("/login");
    })
    .catch((error) => {
      Swal.fire({
        title: '❌ Oops...',
        text: error.message,
        icon: 'error',
        confirmButtonText: 'OK',
        background: '#dc2626', 
        color: '#fff'
      });
    });
};


  return (
    <nav className="bg-linear-to-r from-indigo-900 via-purple-700 to-indigo-800 text-white shadow-lg fixed w-full z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-extrabold cursor-pointer bg-clip-text text-transparent bg-linear-to-r from-yellow-400 via-pink-400 to-purple-400">
          ResumeBuilder
        </div>

        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="hover:text-yellow-400 transition duration-300 font-medium">Home</Link>
          <Link to="/dashboard" className="hover:text-yellow-400 transition duration-300 font-medium">Dashboard</Link>

          {!user ? (
            <>
              <button onClick={() => navigate("/signup")} className="bg-yellow-400 text-indigo-900 px-4 py-2 rounded-xl font-semibold hover:scale-105 transform transition duration-300">
                Signup
              </button>
              <button onClick={() => navigate("/login")} className="bg-white text-indigo-900 px-4 py-2 rounded-xl font-semibold hover:bg-pink-400 hover:text-white transition duration-300">
                Login
              </button>
            </>
          ) : (
            <>
              <Link to="/builder" className="hover:text-yellow-400 transition duration-300 font-medium">Builder</Link>
              <button onClick={handleLogout} className="bg-red-500 px-4 py-2 rounded-xl font-semibold hover:bg-red-600 transition duration-300">
                Logout
              </button>
            </>
          )}
        </div>

        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-indigo-800 text-white px-6 py-4 space-y-4 animate-slide-down">
          <Link to="/" className="block hover:text-yellow-400 transition duration-300 font-medium" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/dashboard" className="block hover:text-yellow-400 transition duration-300 font-medium" onClick={() => setIsOpen(false)}>Dashboard</Link>

          {!user ? (
            <>
              <button onClick={() => { navigate("/signup"); setIsOpen(false); }} className="w-full bg-yellow-400 text-indigo-900 px-4 py-2 rounded-xl font-semibold hover:scale-105 transform transition duration-300">
                Signup
              </button>
              <button onClick={() => { navigate("/login"); setIsOpen(false); }} className="w-full bg-white text-indigo-900 px-4 py-2 rounded-xl font-semibold hover:bg-pink-400 hover:text-white transition duration-300">
                Login
              </button>
            </>
          ) : (
            <>
              <Link to="/builder" onClick={() => setIsOpen(false)} className="block hover:text-yellow-400 transition duration-300 font-medium">Builder</Link>
              <button onClick={() => { handleLogout(); setIsOpen(false); }} className="w-full bg-red-500 px-4 py-2 rounded-xl font-semibold hover:bg-red-600 transition duration-300">
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
