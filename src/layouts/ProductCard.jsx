import React from "react";
import img1 from "../assets/img/prod1.jpg";

const ProductCard = ({ img, title }) => {
  return (
    <div className="group space-y-2 bg-gray-100 hover:shadow-[0_3px_10px_rgb(0,0,0,0.2)] p-3.5 rounded-lg text-center transition duration-300 ease-in-out hover:cursor-pointer">
      <img src={img} alt="img" className="rounded-2xl" />
      <h3 className="font-semibold text-lg">{title}</h3>

      <div className="flex justify-center items-center">
        <p className="group-hover:opacity-0 font-light text-sm transition-opacity duration-300">
          High quality spices with unique taste
        </p>

        <button className="absolute bg-orange-500 opacity-0 group-hover:opacity-100 px-4 py-2 rounded-lg font-semibold text-white transition-opacity duration-300">
         Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
