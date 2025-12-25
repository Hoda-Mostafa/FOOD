import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black mt-8 md:mt-0 rounded-t-3xl text-white">
      <div className="flex md:flex-row flex-col justify-between p-8 px-5 md:px-32">
        <div className="w-full md:w-1/4">
          <h1 className="pb-4 font-semibold text-xl">SpiceSaga</h1>
          <p className="text-sm">
            Bringing you the finest and purest Indian spices!Our handcrafted
            masalas add authentic flavors to every dish.
          </p>
        </div>
        <div>
          <h1 className="pt-5 md:pt-0 pb-4 font-medium text-xl">Links</h1>
          <nav className="flex flex-col gap-2">
            <a
              className="hover:text-orange-400 transition-all cursor-pointer"
              href="/"
            >
              Home
            </a>
            <a
              className="hover:text-orange-400 transition-all cursor-pointer"
              href="/"
            >
              About Us
            </a>
            <a
              className="hover:text-orange-400 transition-all cursor-pointer"
              href="/"
            >
              Products
            </a>
            <a
              className="hover:text-orange-400 transition-all cursor-pointer"
              href="/"
            >
              Contact Us
            </a>
          </nav>
        </div>
        <div>
          <h1 className="pt-5 md:pt-0 pb-4 font-medium text-xl">
            Our Specialties
          </h1>
          <nav className="flex flex-col gap-2">
            <a
              className="hover:text-orange-400 transition-all cursor-pointer"
              href="/"
            >
              Premium Quality
            </a>
            <a
              className="hover:text-orange-400 transition-all cursor-pointer"
              href="/"
            >
              Exotic Flavors
            </a>
          </nav>
        </div>
        <div>
          <h1 className="pt-5 md:pt-0 pb-4 font-medium text-xl">Contact Us</h1>
          <nav className="flex flex-col gap-2">
            <a
              className="hover:text-orange-400 transition-all cursor-pointer"
              href="/"
            >
              SpiceSaga@email.com
            </a>
            <a
              className="hover:text-orange-400 transition-all cursor-pointer"
              href="/"
            >
              01145882471
            </a>
            <a
              className="hover:text-orange-400 transition-all cursor-pointer"
              href="/"
            >
              Social media
            </a>
          </nav>
        </div>
      </div>
      <div>
        <p className="py-4 text-center">
          @copyright developed by
          <span className="text-orange-600"> champion programmers </span> | All
          rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;
