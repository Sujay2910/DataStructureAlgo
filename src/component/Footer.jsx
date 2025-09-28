import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-600 text-gray-300 px-10 py-12 mt-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Branding */}
        <div>
          <h2 className="text-3xl font-bold text-white">🚀 DSA Portal</h2>
          <p className="mt-3 text-sm leading-relaxed">
            Created by <span className="font-semibold text-yellow-400">Sujay Bote</span> <br />
            Learn Data Structures & Algorithms with clear explanations,
            interactive visualizations, and coding examples.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/about" className="hover:text-white transition">About</a></li>
            <li><a href="/array" className="hover:text-white transition">Array</a></li>
            <li><a href="" className="hover:text-white transition">Data Structures</a></li>
            <li><a href="" className="hover:text-white transition">Visualizer</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-3">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="" className="hover:text-white transition">Documentation</a></li>
            <li><a href="" className="hover:text-white transition">Blog</a></li>
            <li><a href="" className="hover:text-white transition">FAQs</a></li>
            <li><a href="/contact" className="hover:text-white transition">Support</a></li>
          </ul>
        </div>

        {/* Follow Me */}
        <div>
          <h3 className="text-lg font-semibold text-yellow-400 mb-3">Follow Me</h3>
          <div className="flex space-x-4">
            <a href="https://facebook.com" target="_blank" rel="noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-600 hover:bg-blue-700 transition">
              <FaFacebookF className="text-white" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-sky-400 hover:bg-sky-500 transition">
              <FaTwitter className="text-white" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-500 hover:bg-pink-600 transition">
              <FaInstagram className="text-white" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-500 hover:bg-blue-600 transition">
              <FaLinkedinIn className="text-white" />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-700 hover:bg-gray-800 transition">
              <FaGithub className="text-white" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} <span className="text-yellow-400 font-semibold">Sujay Bote</span> | All Rights Reserved
      </div>
    </footer>
  );
}

export default Footer;
