import React from "react";
import { FaChalkboardTeacher, FaLaptopCode, FaProjectDiagram, FaLightbulb } from "react-icons/fa";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer"

function Services() {
  return (
    <><Navbar/>
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-24 px-6 md:px-20 rounded-b-3xl mt-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">Our Services</h1>
        <p className="text-lg md:text-xl max-w-3xl mb-6">
          At <span className="font-semibold">DSA Portal</span>, we provide tools and services to help beginners master Data Structures & Algorithms effectively and enjoyably.
        </p>
        <a
          href="/algorithms"
          className="inline-block bg-yellow-400 text-black font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-yellow-500 transition"
        >
          Explore Now
        </a>
      </section>

      {/* Services Section */}
      <section className="py-20 px-6 md:px-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">What We Offer</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg">
            Our platform is designed to give learners an interactive and hands-on experience with coding algorithms and data structures.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-10">
          {/* Service 1 */}
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center hover:scale-105 transform transition">
            <FaChalkboardTeacher className="text-indigo-500 text-4xl mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-2">Interactive Lessons</h3>
            <p className="text-gray-600">
              Step-by-step explanations for each algorithm and data structure.
            </p>
          </div>

          {/* Service 2 */}
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center hover:scale-105 transform transition">
            <FaLaptopCode className="text-indigo-500 text-4xl mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-2">Hands-on Coding</h3>
            <p className="text-gray-600">
              Practice coding algorithms directly on the platform.
            </p>
          </div>

          {/* Service 3 */}
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center hover:scale-105 transform transition">
            <FaProjectDiagram className="text-indigo-500 text-4xl mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-2">Algorithm Visualizer</h3>
            <p className="text-gray-600">
              Watch visual simulations of sorting, searching, and other algorithms.
            </p>
          </div>

          {/* Service 4 */}
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center hover:scale-105 transform transition">
            <FaLightbulb className="text-indigo-500 text-4xl mx-auto mb-4" />
            <h3 className="text-2xl font-semibold mb-2">Quizzes & Challenges</h3>
            <p className="text-gray-600">
              Test your understanding and improve problem-solving skills.
            </p>
          </div>
        </div>
      </section>

      {/* Call-to-Action */}
      <section className="bg-indigo-50 py-20 px-6 md:px-20 text-center rounded-t-3xl">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Get Started Today</h2>
        <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
          Join thousands of learners improving their coding skills with our interactive platform.
        </p>
        <a
          href="/"
          className="inline-block bg-indigo-600 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-indigo-700 transition"
        >
          Start Learning
        </a>
      </section>

    </div>
    <Footer/>
    </>
  );
}

export default Services;
