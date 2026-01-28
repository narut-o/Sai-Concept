"use client";
import { useState } from "react";
import categories from "../data/categories";
export default function ProductCard({ category }) {
  const [loaded, setLoaded] = useState(false);

  // 🔒 HARD GUARD (prevents crashes forever)
  if (!category) return null;

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={category.image}
          alt={category.title}
          className={`product-image ${loaded ? "loaded" : ""}`}
          onLoad={() => setLoaded(true)}
        />
      </div>

      <h3 className="product-title">{category.title}</h3>

      <div className="product-list">
        {category.items?.map((item, i) => (
          <div key={i} className="product-item">
            <span className="item-name">{item.name}</span>
            <span className="item-size">{item.size}</span>
          </div>
        ))}
      </div>
    </div>
  );
}