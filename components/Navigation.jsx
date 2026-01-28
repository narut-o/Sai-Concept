"use client";
import categories from "../data/categories";

export default function Navigation({ activeCategory, setActiveCategory }) {
  return (
    <nav className="nav">
      <div className="nav-inner">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`nav-item ${activeCategory === cat.id ? "active" : ""}`}
            onClick={() => {
              setActiveCategory(cat.id);
              document.getElementById(cat.id)?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </nav>
  );
}