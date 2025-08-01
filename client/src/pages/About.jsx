// eslint-disable-next-line no-unused-vars
import React from "react";

const About = () => {
  return (
    <div className="h-auto min-h-screen bg-white text-gray-900 px-6 py-12 lg:px-16">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section 1 - About Us (Left Text, Right Image) */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10">
          {/* Left - Text Content */}
          <div className="flex-1">
            <div className="p-6 bg-gray-100 rounded-xl shadow-lg transition-all hover:scale-105">
              <h1 className="text-3xl font-bold text-blue-500 after:block after:h-1 after:w-16 after:bg-blue-500 after:mt-2">About Us</h1>
              <p className="mt-3 text-gray-700">
                Welcome to <span className="text-blue-500 font-semibold">MyNotes</span>, your go-to platform for students to easily share and access study materials. We make learning simple by providing a space where you can find and exchange notes effortlessly. Our goal is to create a supportive and collaborative learning experience for students everywhere.
              </p>
            </div>
          </div>
          {/* Right - Image */}
          <div className="flex-1 flex justify-center">
            <img src="/aboutUs.jpg" alt="About Us" className="w-[250px] sm:w-[300px] md:w-[350px] lg:w-[800px] transition-transform duration-500 hover:scale-105" />
          </div>
        </div>

        {/* Section 2 - Who We Are (Right Text, Left Image) */}
        <div className="flex flex-col lg:flex-row items-center gap-10">
          {/* Left - Image */}
          <div className="flex-1 flex justify-center">
            <img src="/aboutUs.svg" alt="Who We Are" className="w-[250px] sm:w-[300px] md:w-[350px] lg:w-[400px] transition-transform duration-500 hover:scale-105" />
          </div>
          {/* Right - Text Content */}
          <div className="flex-1">
            <div className="p-6 bg-gray-100 rounded-xl shadow-lg transition-all hover:scale-105">
              <h1 className="text-3xl font-bold text-blue-500 after:block after:h-1 after:w-16 after:bg-blue-500 after:mt-2">Who We Are</h1>
              <p className="mt-3 text-gray-700">
                <span className="text-blue-500 font-semibold">MyNotes</span>  is more than just a website—its a community built by students, for students. We believe learning should be a shared journey. Our team of tech enthusiasts, educators, and creative minds work together to make studying easier and more accessible for everyone.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3 - Our Mission (Left Text, Right Image) */}
        <div className="flex flex-col-reverse lg:flex-row items-center gap-10">
          {/* Left - Text Content */}
          <div className="flex-1">
            <div className="p-6 bg-gray-100 rounded-xl shadow-lg transition-all hover:scale-105">
              <h1 className="text-3xl font-bold text-blue-500 after:block after:h-1 after:w-16 after:bg-blue-500 after:mt-2">Our Mission</h1>
              <p className="mt-3 text-gray-700">
                At <span className="text-blue-500 font-semibold">MyNotes</span>, Our mission is simple: to support students by providing a central platform where knowledge is easily available to everyone. We believe that learning should have no limits, so we make it easy to find, share, and access study materials anytime. Whether you need notes, past papers, or important resources, MyNotes is here to help you stay organized and succeed in your studies.
              </p>
            </div>
          </div>
          {/* Right - Image */}
          <div className="flex-1 flex justify-center">
            <img src="/about.jpg" alt="Our Mission" className="w-[250px] sm:w-[300px] md:w-[350px] lg:w-[400px] transition-transform duration-500 hover:scale-105" />
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
