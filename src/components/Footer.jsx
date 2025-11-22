import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6 md:px-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Fitness Shop</h2>
          <p className="text-gray-400">
            Premium fitness gear and equipment for home and professional workouts.
          </p>
        </div>

        {/* Products Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3 text-white">Products</h3>
          <ul>
            <li className="mb-2 hover:text-white cursor-pointer">Dumbbells</li>
            <li className="mb-2 hover:text-white cursor-pointer">Yoga Mats</li>
            <li className="mb-2 hover:text-white cursor-pointer">Resistance Bands</li>
            <li className="mb-2 hover:text-white cursor-pointer">Cardio Equipment</li>
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3 text-white">Company</h3>
          <ul>
            <li className="mb-2 hover:text-white cursor-pointer">About Us</li>
            <li className="mb-2 hover:text-white cursor-pointer">Blog</li>
            <li className="mb-2 hover:text-white cursor-pointer">Careers</li>
            <li className="mb-2 hover:text-white cursor-pointer">Contact Us</li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h3 className="text-xl font-semibold mb-3 text-white">Contact</h3>
          <p className="mb-2">Email: info@fitnessshop.com</p>
          <p className="mb-4">Phone: +123 456 7890</p>

            <div className="flex gap-4 text-white">
                <a href="https://facebook.com"><FaFacebookF className="w-6 h-6 hover:text-blue-500" /></a>
                <a href="https://instagram.com"><FaInstagram className="w-6 h-6 hover:text-pink-500" /></a>
                <a href="https://twitter.com"><FaTwitter className="w-6 h-6 hover:text-blue-400" /></a>
            </div>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Fitness Shop. All rights reserved.
      </div>
    </footer>
  );
}
