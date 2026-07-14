import React from "react";
import mentor from "../assets/hero-mentor.png";

export default function Hero({ onJoin }) {
  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <p>CoreBTR</p>
        <h1>BOOTCAMP</h1>
        <span>AT VIDYA JEEVAN, GREATER NOIDA</span>
      </div>

      <img src={mentor} alt="CoreBTR mentor" className="hero-image" />

      <div className="hero-right">
        <em>by</em>
        <h2>Dr. Ishit Tyagi</h2>

        <button type="button" onClick={onJoin}>
          WHEN CONCEPTS CLICK
          <br />
          EVERYTHING CHANGES
        </button>
      </div>
    </section>
  );
}