"use client";
import { useEffect, useState } from "react";
import categories from "../data/categories";
import Hero from "../sections/Hero";
import Navigation from "../components/Navigation";
import CategorySection from "../components/CategorySection";
import Footer from "../sections/Footer";

export default function Page() {
  const [activeCategory, setActiveCategory] = useState("cheese");
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
      for (const cat of categories) {
        const el = document.getElementById(cat.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= 200 && r.bottom >= 200) {
          setActiveCategory(cat.id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="app">
      <Hero scrollY={scrollY} />
      <Navigation activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      <main className="main">
        {categories.map((cat, i) => (
          <div key={cat.id} id={cat.id}>
            <CategorySection category={cat} index={i} />
          </div>
        ))}
      </main>

      <Footer />
    </div>
  );
}