"use client";
import { useEffect, useRef, useState } from "react";
import productData from "../data/productData";
import ProductCard from "./ProductCard";

export default function CategorySection({ category, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className={`category-section ${visible ? "visible" : ""}`}
      style={{ "--delay": `${index * 0.1}s` }}
    >
      <div className="section-header">
        <span className="section-number">0{index + 1}</span>
        <h2 className="section-title">{category.name}</h2>
        <div className="section-line" />
      </div>

      <div className="products-grid">
        {category.keys.map((key) => (
          <ProductCard key={key} category={productData[key]} />
        ))}
      </div>
    </section>
  );
}