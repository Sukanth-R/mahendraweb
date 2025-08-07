import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div
        className="relative h-auto bg-cover bg-center bg-no-repeat sm:h-[500px] sm:bg-cover"
        style={{
          backgroundImage: `url('https://mahendra.org/schools/images/6.jpg')`,
        }}
      >
        {/* Transparent Black Blur Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-70"></div>

        {/* Centered Logo and Quote */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 py-8 sm:py-0">
          <img
            src="https://mahendra.org/wp-content/uploads/2025/03/Mahendra-1.png"
            alt="Mahendra Matric Logo"
            className="w-[300px] h-[200px] sm:w-[700px] sm:h-[600px] object-contain mb-4 sm:mb-1"
          />
          <p
            className="text-lg sm:text-2xl font-vibes text-white max-w-xl"
            style={{ wordSpacing: "1rem" }}
          >
            "Education That Lasts Beyond A Lifetime"
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;