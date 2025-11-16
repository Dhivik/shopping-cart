import React from "react";

export default function Card({ img, altText, title, description, price }) {
  console.log(img);
  return (
    <div className="card-container">
      <img className="image" src={img} alt={altText} />
      <div className="details">
        <h3>{title}</h3>
        <div className="description">{description}</div>
        <div className="price">{`$ ${price}`}</div>
      </div>
    </div>
  );
}
