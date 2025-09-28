import React from "react";
import { Link } from "react-router-dom";

function Body() {
  return (
    <div className="bg-[url('/Bg.jpg')] bg-cover bg-center relative">
      {/* Overlay to make background lighter */}
      <div className="absolute inset-0 bg-white/70"></div>

      {/* Content wrapper */}
      <div className="relative z-10 max-w-screen-xl mx-auto p-6">
        
        {/* Hero Section */}
        <div className="text-center py-16">
          <h1 className="text-4xl font-bold text-pink-700 mb-4 drop-shadow-lg">
            Mastering Data Structures
          </h1>
          <p className="text-lg  text-gray-700 max-w-2xl mx-auto">
            A complete guide to understanding data structures, their types, 
            advantages, and real-world applications.
          </p>
        </div>

        {/* Intro Card */}
        <div className="bg-white shadow-lg rounded-2xl p-6 mb-10 border border-gray-200">
          <h2 className="text-2xl font-bold text-pink-400 mb-4">
            📘 What is Data Structure?
          </h2>
          <p className="text-gray-700 mb-4">
            A <span className="font-semibold">Data Structure</span> is a way of
            organizing, storing, and managing data so it can be used efficiently.
            It plays a crucial role in computer science by optimizing data
            processing and storage.
          </p>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">🔑 Key Points</h3>
          <ul className="list-disc list-inside text-gray-600 space-y-1 mb-4">
            <li>Defines how data is arranged in memory.</li>
            <li>Helps in fast access, insertion, deletion, and modification.</li>
            <li>Different problems need different data structures for efficiency.</li>
          </ul>
        </div>

        {/* Types of Data Structures */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <section className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-blue-700 mb-2">Linear</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Array → fixed-size, stored in contiguous memory.</li>
              <li>Linked List → nodes connected with pointers.</li>
              <li>Stack → LIFO (Last In First Out).</li>
              <li>Queue → FIFO (First In First Out).</li>
            </ul>
          </section>

          <section className="bg-green-50 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-green-700 mb-2">Non-Linear</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Tree → hierarchical (e.g., Binary Tree, BST).</li>
              <li>Graph → nodes (vertices) connected by edges.</li>
            </ul>
          </section>

          <section className="bg-yellow-50 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-yellow-700 mb-2">Hash-based</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Hash Table / Hash Map → key-value pair storage, fast lookup.</li>
            </ul>
          </section>
        </div>

        {/* Comparison Table */}
        <div className="bg-white shadow-lg rounded-2xl p-6 mb-10">
          <h2 className="text-2xl font-bold text-purple-700 mb-4">📊 Linear vs Non-Linear</h2>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-gray-700">
                <th className="border p-2">Feature</th>
                <th className="border p-2">Linear</th>
                <th className="border p-2">Non-Linear</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">Memory</td>
                <td className="border p-2">Sequential</td>
                <td className="border p-2">Non-sequential</td>
              </tr>
              <tr>
                <td className="border p-2">Traversal</td>
                <td className="border p-2">Single path</td>
                <td className="border p-2">Multiple paths</td>
              </tr>
              <tr>
                <td className="border p-2">Examples</td>
                <td className="border p-2">Array, Stack, Queue</td>
                <td className="border p-2">Tree, Graph</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Real-world Applications */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <section className="bg-indigo-50 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-indigo-700 mb-2">📱 Applications of Stack</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Undo/Redo in text editors</li>
              <li>Backtracking algorithms</li>
              <li>Expression evaluation</li>
            </ul>
          </section>

          <section className="bg-pink-50 p-6 rounded-xl shadow hover:shadow-lg transition">
            <h2 className="text-xl font-semibold text-pink-700 mb-2">🌍 Applications of Graphs</h2>
            <ul className="list-disc list-inside text-gray-600 space-y-1">
              <li>Social networks (Facebook, LinkedIn)</li>
              <li>Navigation systems (Google Maps)</li>
              <li>Computer networks routing</li>
            </ul>
          </section>
        </div>

        {/* Conclusion */}
        <div className="bg-white shadow-lg rounded-2xl p-6 mb-10 text-center">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">💡 Conclusion</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            Data Structures form the backbone of programming. Choosing the right
            structure is essential for building efficient algorithms and solving
            complex problems effectively.
          </p>
        </div>

        {/* Footer / Call to Action */}
        <div className="text-center py-6">
          <Link to="/algorithms">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-lg">
            Explore Algorithms →
          </button>
        </Link>
        </div>
      </div>
    </div>
  );
}

export default Body;
