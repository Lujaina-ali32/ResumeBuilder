import React from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  const features = [
    { title: "5 Stunning Templates", desc: "Professional recruiter-approved templates.", img: "https://i.pinimg.com/736x/a9/2d/59/a92d597372e832616517500d4d1dc586.jpg" },
    { title: "Live Preview", desc: "Instantly see updates as you build.", img: "https://i.pinimg.com/1200x/8d/bd/04/8dbd048aef48048c27ff0dd3f13ffc6d.jpg" },
    { title: "PDF Download", desc: "High-quality PDF export in one click.", img: "https://i.pinimg.com/1200x/37/a1/4e/37a14ee968a6a729725ba69e5c15de22.jpg" },
    { title: "Custom Sections", desc: "Add Education, Skills, Projects, and more.", img: "https://i.pinimg.com/1200x/49/e5/6c/49e56c5199de4f6a4b98ab0ba19abef7.jpg" },
    { title: "Full Customization", desc: "Fonts, colors, layouts — make it yours.", img: "https://i.pinimg.com/736x/ab/8e/ec/ab8eec359305a22864869fbe4f1365b1.jpg" },
  ];

  const testimonials = [
    { name: "Sarah, UX Designer", photo: "https://randomuser.me/api/portraits/women/68.jpg", review: "I landed my dream job in 2 weeks using this builder!", resumeImg: "https://i.pinimg.com/1200x/33/35/7a/33357a475eca9b5fd9cf8a4da031f6f1.jpg" },
    { name: "Ahmed, Developer", photo: "https://randomuser.me/api/portraits/men/32.jpg", review: "Templates saved me hours. Live preview is amazing!", resumeImg: "https://i.pinimg.com/1200x/67/7c/ea/677ceac7d9b323a610e5e8a0264218fd.jpg" },
    { name: "Maria, Project Manager", photo: "https://randomuser.me/api/portraits/women/45.jpg", review: "Easy to use, aesthetic templates, perfect for recruiters.", resumeImg: "https://i.pinimg.com/1200x/41/38/49/41384923d70f6f69cb22ee7b07f21cee.jpg" },
  ];

  return (
    <div className="font-sans bg-gray-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-linear-to-r from-indigo-900 via-purple-700 to-indigo-800 text-white pt-20 overflow-hidden">
        <div className="absolute w-72 h-72 bg-yellow-400 rounded-full opacity-30 animate-pulse blur-3xl -top-20 -left-20"></div>
        <div className="absolute w-96 h-96 bg-pink-500 rounded-full opacity-20 animate-bounce blur-3xl -bottom-40 -right-10"></div>

        <div className="container mx-auto px-6 md:px-20 flex flex-col-reverse md:flex-row items-center gap-10">
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight bg-clip-text text-transparent bg-linear-to-r from-yellow-400 via-pink-400 to-purple-400">
              Build Your <span>Professional Resume</span> Instantly
            </h1>
            <p className="text-lg md:text-xl text-gray-100">
              Create, customize, and download stunning resumes recruiters love. Live preview, multiple templates, full control.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <button onClick={() => navigate("/signup")} className="bg-linear-to-r from-yellow-400 to-pink-400 text-indigo-900 px-8 py-4 rounded-xl shadow-lg font-semibold transform transition duration-300 hover:scale-105">
                Get Started Free
              </button>
              <button onClick={() => navigate("/login")} className="bg-white text-indigo-900 px-8 py-4 rounded-xl shadow-lg font-semibold hover:bg-pink-400 hover:text-white transform transition duration-300 hover:scale-105">
                Login
              </button>
            </div>
          </div>
          <div className="md:w-1/2">
            <img
              src="https://i.pinimg.com/736x/28/be/04/28be04b72f103d377e4180196b797e10.jpg"
              alt="Resume Builder Mockup"
              className="rounded-3xl shadow-2xl w-full transform transition duration-500 hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 md:px-20">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Why Choose Our Builder?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {features.map((f, idx) => (
              <div key={idx} className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-6 flex flex-col items-center text-center cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-xl">
                <img src={f.img} alt={f.title} className="w-20 h-20 mb-4 rounded-lg object-cover shadow-lg" />
                <h3 className="font-bold text-xl mb-2">{f.title}</h3>
                <p className="text-gray-700">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-linear-to-r from-blue-50 via-white to-blue-50">
        <div className="container mx-auto px-6 md:px-20">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">What Our Users Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white rounded-3xl shadow-2xl p-6 flex flex-col items-center cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-xl">
                <img src={t.photo} alt={t.name} className="w-16 h-16 rounded-full mb-4 shadow-lg" />
                <p className="text-gray-700 mb-4 text-center font-medium">"{t.review}"</p>
                <h4 className="font-bold text-gray-900 mb-2">{t.name}</h4>
                <img src={t.resumeImg} alt="Resume Example" className="w-full h-40 object-cover rounded-lg mt-2 shadow-lg" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-linear-to-r from-indigo-900 to-purple-700 text-white text-center">
        <h2 className="text-4xl font-bold mb-6 animate-pulse">Ready to Create Your Stunning Resume?</h2>
        <button onClick={() => navigate("/signup")} className="bg-linear-to-r from-yellow-400 to-pink-400 text-indigo-900 px-10 py-4 rounded-3xl shadow-lg hover:scale-105 transition transform duration-300 font-bold">
          Get Started Free
        </button>
        <p className="mt-4 text-lg opacity-90">No credit card required. Save your resumes & edit anytime.</p>
      </section>
    </div>
  );
}
