import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  const toggleSubmenu = (menu) => {
    setOpenSubmenu(openSubmenu === menu ? null : menu);
  };

  const facilitiesSubmenu = [
    { name: "Scholarship and Awards", path: "/facilities/library" },
    { name: "Sports and Games", path: "/facilities/labs" },
    { name: "International Studies", path: "/facilities/sports" },
    { name: "Library", path: "/facilities/transport" },
    { name: "Laboratories", path: "/facilities/transport" },
    { name: "Transport", path: "/facilities/transport" },
  ];

  const activitiesSubmenu = [
    { name: "Scouts and Guides", path: "/activities/sports" },
    { name: "Green Corps", path: "/activities/arts" },
    { name: "Language Ability", path: "/activities/clubs" },
    { name: "Higher Secondary Education", path: "/activities/events" },
  ];

  return (
    <nav className="bg-white text-black px-4 py-2 shadow-md sticky top-0 z-50">
      <div className="max-w-8xl mx-auto flex justify-between items-center">
        {/* Logo and School Name - Left Side */}
        <Link to="/" className="flex items-center space-x-3">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnnhZubess8zwXnQ2BMPFLhD028z5Tm2PqrA&s"
            alt="Mahendra Matric Logo"
            className="w-[60px] h-[60px] object-contain"
          />
          <h1 className="text-xl font-bold text-black hidden md:block">
            Mahendra Matric Higher Secondary School
          </h1>
          <h1 className="text-lg font-bold text-black block md:hidden">
            Mahendra MHSS
          </h1>
        </Link>

        {/* Right Side Container */}
        <div className="flex items-center">
          {/* Desktop Navigation - Right Side */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className="text-sm font-medium hover:text-blue-600 transition duration-300"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium hover:text-blue-600 transition duration-300"
            >
              About Us
            </Link>

            {/* Facilities Dropdown */}
            <div className="relative group">
              <button
                className="text-sm font-medium hover:text-blue-600 transition duration-300 flex items-center"
                onClick={() => toggleSubmenu("facilities")}
              >
                Facilities
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                className={`absolute left-0 mt-0 w-48 bg-white rounded-md shadow-lg py-1 z-50 transition-all duration-300 ease-in-out transform ${
                  openSubmenu === "facilities"
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                } group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto`}
              >
                {facilitiesSubmenu.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block px-4 py-2 text-sm hover:bg-blue-50 transition duration-200"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Activities Dropdown */}
            <div className="relative group">
              <button
                className="text-sm font-medium hover:text-blue-600 transition duration-300 flex items-center"
                onClick={() => toggleSubmenu("activities")}
              >
                Activities
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              <div
                className={`absolute left-0 mt-0 w-48 bg-white rounded-md shadow-lg py-1 z-50 transition-all duration-300 ease-in-out transform ${
                  openSubmenu === "activities"
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                } group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto`}
              >
                {activitiesSubmenu.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block px-4 py-2 text-sm hover:bg-blue-50 transition duration-200"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              to="/achievements"
              className="text-sm font-medium hover:text-blue-600 transition duration-300"
            >
              Achievements
            </Link>
            <Link
              to="/gallery"
              className="text-sm font-medium hover:text-blue-600 transition duration-300"
            >
              Gallery
            </Link>
            <Link
              to="/contact"
              className="text-sm font-medium hover:text-blue-600 transition duration-300"
            >
              Contact
            </Link>
            <Link
              to="/institutions"
              className="text-sm font-medium bg-yellow-400 text-blue-800 px-4 py-2 rounded-md hover:bg-yellow-500 transition duration-300"
            >
              Mahendra Institutions
            </Link>
          </div>

          {/* Mobile menu button - Right Side */}
          <button
            className="md:hidden text-blue-800 focus:outline-none ml-4"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden bg-white px-2 shadow-lg transition-all duration-300 ease-in-out ${
          isMenuOpen ? "opacity-100 max-h-[600px]" : "opacity-0 max-h-0 overflow-hidden"
        }`}
      >
        <ul className="flex flex-col space-y-2">
          <li>
            <Link
              to="/"
              className="block px-4 py-2 rounded hover:bg-blue-50 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="block px-4 py-2 rounded hover:bg-blue-50 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>
          </li>

          {/* Mobile Facilities Submenu */}
          <li>
            <button
              className="w-full text-left px-4 py-2 rounded hover:bg-blue-50 font-medium flex justify-between items-center"
              onClick={() => toggleSubmenu("facilitiesMobile")}
            >
              Facilities
              <svg
                className={`w-4 h-4 transform transition-transform duration-300 ${
                  openSubmenu === "facilitiesMobile" ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div
              className={`pl-6 py-1 space-y-1 transition-all duration-300 ease-in-out ${
                openSubmenu === "facilitiesMobile"
                  ? "opacity-100 max-h-96"
                  : "opacity-0 max-h-0 overflow-hidden"
              }`}
            >
              {facilitiesSubmenu.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block px-4 py-2 text-sm rounded hover:bg-blue-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </li>

          {/* Mobile Activities Submenu */}
          <li>
            <button
              className="w-full text-left px-4 py-2 rounded hover:bg-blue-50 font-medium flex justify-between items-center"
              onClick={() => toggleSubmenu("activitiesMobile")}
            >
              Activities
              <svg
                className={`w-4 h-4 transform transition-transform duration-300 ${
                  openSubmenu === "activitiesMobile" ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <div
              className={`pl-6 py-1 space-y-1 transition-all duration-300 ease-in-out ${
                openSubmenu === "activitiesMobile"
                  ? "opacity-100 max-h-96"
                  : "opacity-0 max-h-0 overflow-hidden"
              }`}
            >
              {activitiesSubmenu.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block px-4 py-2 text-sm rounded hover:bg-blue-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </li>

          <li>
            <Link
              to="/achievements"
              className="block px-4 py-2 rounded hover:bg-blue-50 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Achievements
            </Link>
          </li>
          <li>
            <Link
              to="/gallery"
              className="block px-4 py-2 rounded hover:bg-blue-50 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Gallery
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="block px-4 py-2 rounded hover:bg-blue-50 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
          </li>
          <li>
            <Link
              to="/institutions"
              className="block px-4 py-2 rounded bg-yellow-400 text-blue-800 font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Mahendra Institutions
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;