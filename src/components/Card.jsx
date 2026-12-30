import React from "react";
import { Link } from "react-router";

function Card({ data }) {
  const { image, title, price, category, rating ,id } = data;

  return (
    <div className="w-60 cursor-pointer p-3 rounded-lg shadow-md bg-white border border-gray-200">
      <div className="h-40 bg-gray-100 rounded-lg overflow-hidden">
        <img
          className="w-full h-full object-contain p-3"
          src={image}
          alt={title}
        />
      </div>

      <p className="font-semibold mt-3 line-clamp-2 h-12">{title}</p>

      <p className="text-gray-500 text-sm mt-1">{category}</p>

      <p className="text-green-600 font-bold mt-2">${price}</p>

      <p className="text-yellow-600 text-sm">
        ⭐ {rating.rate} ({rating.count})
      </p>

      <Link to={`/product/${id}`}>
        <button className="bg-black text-white w-full py-2 rounded-lg mt-3 hover:bg-gray-800 cursor-pointer">
          Buy
        </button>
      </Link>
    </div>
  );
}

export default Card;
