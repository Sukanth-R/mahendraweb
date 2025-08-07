import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Footer = () => {
  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 },
  };

  const staggerChildren = {
    animate: { transition: { staggerChildren: 0.3 } },
  };

  return (
    <motion.footer
      className="bg-[#01013f] text-gray-200 border-t border-gray-800 px-4 py-8 shadow-md mt-10"
      initial="initial"
      whileInView="animate"
      variants={staggerChildren}
      viewport={{ once: true }}
    >
      <div className="max-w-9xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Logo and School Name Section */}
        <motion.div
          className="p-4 flex items-center space-x-4"
          variants={fadeInUp}
        >
          <img
            src="https://mahendra.org/wp-content/uploads/2025/03/Mahendra-1.png"
            alt="Mahendra Matric Logo"
            className="w-[400px] h-[300px] object-contain"
          />

        </motion.div>

        {/* Navigation Links Section */}
        <motion.div
          className="p-4"
          variants={fadeInUp}
        >
          <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-4 text-blue-200">
            Quick Links
          </h3>
          <div className="space-y-2">
            <Link
              to="/"
              className="text-sm sm:text-base md:text-lg text-gray-400 hover:text-blue-300 transition duration-300 block"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-sm sm:text-base md:text-lg text-gray-400 hover:text-blue-300 transition duration-300 block"
            >
              About Us
            </Link>
            <Link
              to="/facilities/library"
              className="text-sm sm:text-base md:text-lg text-gray-400 hover:text-blue-300 transition duration-300 block"
            >
              Facilities
            </Link>
            <Link
              to="/activities/sports"
              className="text-sm sm:text-base md:text-lg text-gray-400 hover:text-blue-300 transition duration-300 block"
            >
              Activities
            </Link>
            <Link
              to="/achievements"
              className="text-sm sm:text-base md:text-lg text-gray-400 hover:text-blue-300 transition duration-300 block"
            >
              Achievements
            </Link>
            <Link
              to="/gallery"
              className="text-sm sm:text-base md:text-lg text-gray-400 hover:text-blue-300 transition duration-300 block"
            >
              Gallery
            </Link>
            <Link
              to="/contact"
              className="text-sm sm:text-base md:text-lg text-gray-400 hover:text-blue-300 transition duration-300 block"
            >
              Contact
            </Link>
            <Link
              to="/institutions"
              className="text-sm sm:text-base md:text-lg text-gray-400 hover:text-blue-300 transition duration-300 block"
            >
              Mahendra Institutions
            </Link>
          </div>
        </motion.div>

        {/* Location Section */}
        <motion.div
          className="p-4"
          variants={fadeInUp}
        >
          <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-4 text-blue-200">
            Our Location
          </h3>
          <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-4 leading-tight">
            Mahendra Matric Higher Secondary School, Near Kandaswamy Temple,
            Kalipatti, Salem District, Tamil Nadu - 637501, India
          </p>
          <div className="w-full overflow-hidden border border-gray-700 rounded-md">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.123456!2d78.123456!3d11.654321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDM5JzE1LjYiTiA3OMKwMDcnMjMuNyJF!5e0!3m2!1sen!2sin!4v1691356789!5m2!1sen!2sin"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="transition duration-300"
              title="School Location Map"
            ></iframe>
          </div>
        </motion.div>
      </div>
      <motion.div
        className="mt-6 text-center text-xs sm:text-sm md:text-base text-gray-400"
        variants={fadeInUp}
      >
        <p>&copy; {new Date().getFullYear()} Mahendra Matric Higher Secondary School. All rights reserved.</p>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;