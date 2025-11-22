import { useState } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";
import { MdAccountCircle } from "react-icons/md";

export default function Navbar() {
  const [open, setOpen] = useState(false);





  return (
    <nav className="w-full h-[100px] bg-white shadow-md fixed top-0 left-0 z-50 pt-5">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-3xl sm:text-lg md:text-2xl font-bold text-blue-600">
          Fitness Accessorie
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-15 text-gray-700 font-medium">
          <li><a href="#" className="hover:text-blue-600 text-2xl">Home</a></li>
          <li><a href="#" className="hover:text-blue-600 text-2xl">Products</a></li>
          <li><a href="#" className="hover:text-blue-600 text-2xl">About</a></li>
          <li><a href="#" className="hover:text-blue-600 text-2xl">Contact</a></li>
        </ul>

        {/* Right Icons */}
        <div className="flex items-center gap-6">
          {/* Search */}
          <input
            type="text"
            placeholder="Search products..."
            className="hidden md:block border rounded-lg px-3 py-1 text-sm w-56 focus:outline-blue-500"
          />

          {/* Cart */}
          <button className="relative">
            <ShoppingCart size={35} />
            <span className="cardshop absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              1
            </span>
          </button>
          <button className="relative">
            <MdAccountCircle size={35} />
          
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden bg-white w-full px-6 pb-4 space-y-3 border-t">
          <li><a href="#" className="block py-2 text-gray-700">Home</a></li>
          <li><a href="#" className="block py-2 text-gray-700">Products</a></li>
          <li><a href="#" className="block py-2 text-gray-700">About</a></li>
          <li><a href="#" className="block py-2 text-gray-700">Contact</a></li>

          <input
            type="text"
            placeholder="Search products..."
            className="border w-full rounded-lg px-3 py-2 text-sm focus:outline-blue-500"
          />
        </ul>
      )}
    </nav>
  );
}
