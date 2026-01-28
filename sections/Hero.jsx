"use client";
import Image from "next/image";

export default function Hero({ scrollY }) {
  return (
    <header className="hero">
      <div className="hero-bg" />
      <div
        className="hero-grid"
        style={{
          transform: `perspective(500px) rotateX(60deg) translateY(${scrollY * 0.4}px)`
        }}
      />

      <div className="hero-content">
        <Image
          src="/logo.png"
          alt="Sai Concept"
          width={420}
          height={200}
          priority
          className="hero-logo"
        />

        <p className="tagline">Your Partner in Procurement</p>
        <p className="subtitle">A Wholesome Distribution</p>
      </div>

      <div className="scroll-indicator">
        <span>SCROLL</span>
        <div className="scroll-line" />
      </div>
    </header>
  );
}