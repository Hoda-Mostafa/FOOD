import React from "react";
import video from "../assets/video/Hero.mp4";
import img from "../assets/img/Hero2.png";
import Navbar from "./Navbar";

const Home = () => {
  return (
    <div className="relative min-h-screen">
      <video
        className="top-0 left-0 absolute w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="z-20 relative">
        <Navbar />
      </div>

      <div className="z-10 relative flex flex-row justify-between items-center bg-black/50 px-5 md:px-14 min-h-screen text-white">
        <div className="flex flex-col gap-5">
          <h3 className="font-semibold text-3xl">
           Taste the Difference in Every Bite
          </h3>
          <h1 className="font-bold text-5xl">The Secret Ingredient is Always Love</h1>
          <p className="w-full md:w-3/4">
            Experience flavors the way they were meant to be—rich, bold, and
            absolutely real.
          </p>
          <p className="w-full lg:w-3/4">
            Crafted with passion, made with authenticity—every spice tells a
            story of purity and tradition. Elevate your cooking with ingredients
            that matter.
          </p>
          <button className="bg-orange-500 hover:bg-white py-1 rounded-lg w-3/4 md:w-1/4 hover:text-black text-lg transition duration-300 ease-in-out cursor-pointer">
            Explore Now
          </button>
        </div>
        <div className="hidden lg:flex rounded-full w-3/4">
          <img src={img} alt="img" />
        </div>
      </div>
    </div>
  );
};

export default Home;
