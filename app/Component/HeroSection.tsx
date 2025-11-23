"use client";
import React from "react";
import "./Hero.css";

export default function HeroSection() {
  return (
    <section className="hero">
       {/* Background Grid */}
      <div className="grid-3d"></div>
      <div className="hero-grid">
        <h1 className="hero-title">Hi, I'm Lutfi Andika</h1>
        <p className="hero-subtitle">
          I build beautiful and performant web experiences.
        </p>
        <a href="#portfolio" className="hero-btn">
          See My Work
        </a>
      </div>
      <div className="hero-3d-element">
        <div className="cube">
          <div className="face front"></div>
          <div className="face back"></div>
          <div className="face left"></div>
          <div className="face right"></div>
          <div className="face top"></div>
          <div className="face bottom"></div>
        </div>
      </div>
    </section>
  );
}
