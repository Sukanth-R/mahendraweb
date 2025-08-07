import React from "react";
import { motion } from "framer-motion";

const About = () => {
  const images = [
    "https://mahendra.org/schools/awardees/11.jpg",
    "https://mahendra.org/schools/awardees/10.jpg",
    "https://mahendra.org/schools/awardees/1.jpg",
    "https://mahendra.org/schools/karate/5.jpg",
    "https://mahendra.org/schools/karate/4.jpg",
  ];

  // Duplicate images for seamless looping
  const marqueeImages = [...images, ...images];

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 },
  };

  const staggerChildren = {
    animate: { transition: { staggerChildren: 0.2 } },
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      {/* Image Marquee Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 mb-6">
        <motion.div
          className="relative overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            className="flex animate-scroll whitespace-nowrap"
            initial={{ x: "100%" }}
            whileInView={{ x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {marqueeImages.map((src, index) => (
              <img
                key={index}
                src={src}
                alt={`Marquee Image ${index + 1}`}
                className="w-64 h-40 sm:w-80 sm:h-48 object-cover mx-2"
              />
            ))}
          </motion.div>
        </motion.div>
        <style>
          {`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-scroll {
              display: flex;
              animation: scroll 7s linear infinite;
            }
            .animate-scroll:hover {
              animation-play-state: paused;
            }
          `}
        </style>
      </section>
      {/* About Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          className="text-3xl sm:text-4xl font-bold text-blue-800 mb-6 text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          About Us
        </motion.h2>
        <div className="grid grid-cols-1 gap-0">
          {/* Image and Text Layout */}
          <motion.div
            className="flex flex-col md:flex-row items-start"
            initial="initial"
            whileInView="animate"
            variants={staggerChildren}
            viewport={{ once: true }}
          >
            <motion.div
              className="flex-1 mt-0 pl-4 sm:pl-6"
              variants={fadeInUp}
            >
              <motion.p
                className="text-base sm:text-lg text-gray-700 mb-4"
                variants={fadeInUp}
                custom={0}
              >
                Mahendra Matriculation Higher Secondary School was started at Kalipatti on 11th October 1978 under the aegis of Mr. M.G. Bharathkumar (M.A., B.Ed.), with an object of imparting high standard of education to rural children who lack proper guidance and support at home.
              </motion.p>
              <motion.p
                className="text-base sm:text-lg text-gray-700 mb-4"
                variants={fadeInUp}
                custom={1}
              >
                It is situated at Kalipatti close to the famous Kandaswamy temple at Kalipatti on the Salem-Truchengode highway—20 km from Salem and 21 km from Truchengode. It enjoys permanent recognition.
              </motion.p>
              <motion.p
                className="text-base sm:text-lg text-gray-700 mb-4"
                variants={fadeInUp}
                custom={2}
              >
                40 buses and vans are pressed into services to bring the students from the neighboring villages. Now the school has 45 classrooms, 1 big exam hall, fully equipped physics, chemistry, computer and general machinist-lab. A big library having 5000 books. It is the center for matric-exam and practical exam. Enter for both X Matric and higher secondary from March 1990.
              </motion.p>
              <motion.p
                className="text-base sm:text-lg text-gray-700 mb-4"
                variants={fadeInUp}
                custom={3}
              >
                Our school has been the winners in basket ball for the past several years in district level. In the athletic events we won the championship rolling shield for many years. Every effort is being taken to bring out the best in students in sports and games.
              </motion.p>
              <motion.p
                className="text-base sm:text-lg text-gray-700 mb-4"
                variants={fadeInUp}
                custom={4}
              >
                Our school has 5 units of bharath scouts and guides. Children are prepared for the "ALL INDIAN GENERAL KNOWLEDGE TEST" and won II prize of Rs.2000/- for the highest percentage of passes in national level.
              </motion.p>
              <motion.p
                className="text-base sm:text-lg text-gray-700 mb-4"
                variants={fadeInUp}
                custom={5}
              >
                Nearly 200 students are getting scholarship in G.K. examination. L.K.G and U.K.G students won the I and II places in national level G.K exams for the past many years.
              </motion.p>
              <motion.p
              className="text-base sm:text-lg text-gray-700 mb-4"
              variants={fadeInUp}
              custom={0}
            >
              Facilities are provided to learn Sanskrit, karnatic music, bharatha nattiyam and karate. Exams are conducted for the trained students in karate.
            </motion.p>
            <motion.p
              className="text-base sm:text-lg text-gray-700 mb-4"
              variants={fadeInUp}
              custom={1}
            >
              Separate hostels for girls and boys exit under the care of catering technology management. Students are prepared to recite bhagavat geetha from the year 2002 and won the I place in district level.
            </motion.p>
            </motion.div>
          </motion.div>
          {/* Full-Width Image Above "Facilities are provided" */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <img
              src="https://mahendra.org/schools/school/2.jpg"
              alt="Facilities Overview"
              className="w-full h-48 sm:h-64 object-cover rounded-lg mb-4"
            />
          </motion.div>
          <motion.div
            initial="initial"
            whileInView="animate"
            variants={staggerChildren}
            viewport={{ once: true }}
          >
            
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;