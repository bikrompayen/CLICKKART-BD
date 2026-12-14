"use client";

import { useState, useEffect, useRef } from "react";

const products = [
  { id: 1, name: "Haze Square Frame", price: "$189.00", image: "https://placehold.co/400x600?text=Haze+Square+Frame" },
  { id: 2, name: "Tinted Lens Upgrade", price: "$59.00", image: "https://placehold.co/400x600?text=Tinted+Lens+Upgrade" },
  { id: 3, name: "Leather Frame Case", price: "$45.00", image: "https://placehold.co/400x600?text=Leather+Frame+Case" },
];

export default function Carousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % products.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel-container" ref={carouselRef}>
      <div className="carousel-track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
        {products.map((product) => (
          <div key={product.id} className="carousel-slide">
            <img src={product.image} alt={product.name} />
            <div className="carousel-info">
              <h3>{product.name}</h3>
              <p>{product.price}</p>
              <button>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
      <div className="carousel-controls">
        {products.map((_, index) => (
          <button key={index} className={activeIndex === index ? "active" : ""} onClick={() => setActiveIndex(index)} />
        ))}
      </div>
    </div>
  );
}
