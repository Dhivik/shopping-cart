import React, { useEffect, useState } from "react";
import Card from "./Card";

export default function Home({ data }) {
  console.log(data);
  return (
    <div className="container">
      {data.map((product) => {
        return (
          <Card
            key={product.id}
            img={product.images.length > 0 ? product.images[0] : product.images}
            altText={product.title}
            title={product.title}
            description={product.description}
            price={product.price}
          />
        );
      })}
    </div>
  );
}
