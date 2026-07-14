import React from "react";
import zainab from "../assets/mentor-zainab.png";
import ishit from "../assets/mentor-ishit.png";
import apurv from "../assets/mentor-apurv.png";

const mentors = [
  ["Dr. Zainab Vora", zainab, "Mentor who guides students with clear concepts, smart strategy and constant support."],
  ["Dr. Ishit Tyagi", ishit, "Bringing calm, discipline and mental strength to keep you grounded under pressure."],
  ["Dr. Apurv Mehra", apurv, "Guiding you with resilience, focus and a real-world perspective."],
];

export default function Mentors() {
  return (
    <section className="grid-bg mentors" id="mentors">
      <div className="section-heading center">
        <p className="eyebrow">YOUR MENTORS</p>
        <h2>Guidance That Keeps You <span>Steady</span></h2>
      </div>

      <div className="mentor-grid">
        {mentors.map(([name, image, description], index) => (
          <article className={`mentor-card ${index === 2 ? "mentor-card--accent" : ""}`} key={name}>
            <img src={image} alt={name} />
            <div>
              <span className="mentor-line" />
              <h3>{name}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
