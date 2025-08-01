// eslint-disable-next-line no-unused-vars
import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

// Slider Images
const sliderImages = [
    "/img/bgImg.jpg",
    "/img/myimg2.jpg",
    "/img/myimg3.jpg",
  ];
  


const Hero = () => {
  const isAuthenticated = useSelector((state) => state.user.isAuthenticated);

  return (
    <div className="relative flex h-screen items-center justify-center">
      {/* Swiper Image Slider */}
      <Swiper
  modules={[Autoplay, Pagination, EffectFade]}
  autoplay={{ delay: 3000, disableOnInteraction: false }}
  pagination={{ clickable: true }}
  effect="fade"
  className="absolute inset-0 h-full w-full"
>
  {sliderImages.map((image, index) => (
    <SwiperSlide key={index} className="relative">
      <img src={image} alt={`Slide ${index + 1}`} className="h-full w-full object-cover brightness-75" />
    </SwiperSlide>
  ))}
</Swiper>


      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[860px] text-center text-white">
        <h1 className="text-4xl font-black md:text-5xl">MY NOTES</h1>
        <p className="mt-5 text-sm font-light md:text-xl md:font-normal">
          Welcome to My Notes – your go-to platform for organizing, accessing, and sharing PDF notes effortlessly. No more searching through messy notebooks or scattered papers! Keep all your study materials in one place and stay organized. Make learning easier, save time, and focus on what truly matters—your success. Start your journey today and take your studies to the next level! 📚🚀
        </p>

        {/* Buttons */}
        <div className="mt-5 flex items-center justify-center gap-5">
          {isAuthenticated ? (
            <Link to="/search" className="rounded-xl bg-white px-6 py-3 text-lg font-bold text-blue-500 hover:bg-gray-100">
              Get Started
            </Link>
          ) : (
            <>
              <Link to="/login">
                <button className="rounded-xl bg-white px-7 py-4 font-black text-blue-500">Login</button>
              </Link>
              <Link to="/signup">
                <button className="rounded-xl bg-white px-7 py-4 font-black text-blue-500">Signup</button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Hero;
