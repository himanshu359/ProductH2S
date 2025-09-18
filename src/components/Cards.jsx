import React from "react";

const Card = ({ cardHeading , stat } = props) => {
  return (
    <div className="w-96 h-44 bg-gray-100 m-8 p-6">
      <div className="flex flex-col justify-center items-center gap-4">
        <h2 className="text-2xl text-center break-words">{cardHeading}</h2>
        <p className="min-w-32 text-4xl text-center break-words">{cardHeading==="totalRevenue"? `₹${stat}` : stat}</p>
      </div>
    </div>
  );
};

export default Card;
