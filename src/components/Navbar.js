import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi"; // Hamburger & Close icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-poc-red-bg">
        <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24"><path fill="currentColor" d="m15.707 4.293l3 3a1 1 0 0 1 0 1.414l-1.553 1.555a7 7 0 0 1-.256 9.74L19 20a1 1 0 0 1 0 2H5a1 1 0 0 1 0-2h1v-1a1 1 0 0 1 0-2h2a1 1 0 0 1 0 2v1h4a5 5 0 0 0 3.737-8.323l-3.03 3.03a1 1 0 0 1-1.414 0l-.793-.792l-.793.792a1 1 0 1 1-1.414-1.414l.792-.793l-.792-.793a1 1 0 0 1 0-1.414l6-6a1 1 0 0 1 1.414 0m2-2l3 3a1 1 0 1 1-1.414 1.414l-3-3a1 1 0 1 1 1.414-1.414"/></svg>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-poc-red">
            Home
          </Link>
          <Link to="/about" className="hover:text-poc-red">
            About
          </Link>
          <Link to="/services" className="hover:text-poc-red">
            Services
          </Link>
          {/* <Link to="/blog" className="hover:text-poc-red">
            Blog
          </Link> */}
          <Link to="/contact" className="hover:text-poc-red">
            Contact
          </Link>
          <Link
            to="/book"
            className="bg-poc-red-bg text-white px-4 py-2 rounded hover:bg-poc-red"
          >
            Book
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} aria-label="Toggle Menu">
            {isOpen ? (
              <HiX className="w-6 h-6 text-poc-red-bg" />
            ) : (
              <HiMenu className="w-6 h-6 text-poc-red-bg" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden bg-white shadow-md px-4 pb-4 space-y-3">
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="block text-gray-700 hover:text-poc-red"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="block text-gray-700 hover:text-poc-red"
          >
            About
          </Link>
          <Link
            to="/services"
            onClick={() => setIsOpen(false)}
            className="block text-gray-700 hover:text-poc-red"
          >
            Services
          </Link>
          {/* <Link
            to="/blog"
            onClick={() => setIsOpen(false)}
            className="block text-gray-700 hover:text-poc-red"
          >
            Blog
          </Link> */}
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="block text-gray-700 hover:text-poc-red"
          >
            Contact
          </Link>
          <Link
            to="/book"
            onClick={() => setIsOpen(false)}
            className="block bg-poc-red-bg text-white px-4 py-2 rounded hover:bg-poc-red"
          >
            Book
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
