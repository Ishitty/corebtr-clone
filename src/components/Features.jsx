import React from "react";

const features = [
  ["01", "NOT JUST LECTURES", "A Complete System", "Daily testing, analysis, feedback and revision inside one focused routine."],
  ["02", "SPECIFIC FOCUS", "Exam-Specific Focus", "Designed for NEET PG, INI-CET and FMGE—not a generic crash course."],
  ["03", "STRUCTURED DAY-BY-DAY SCHEDULE", "Accountability & Discipline", "A planned schedule that keeps procrastination away and supports completion."],
  ["04", "UNLIKE TRADITIONAL CLASSES", "Mentorship Driven", "Teachers actively guide progress instead of only delivering lectures."],
  ["05", "FROM CONCEPTS TO PRACTICE", "Daily Question Solving", "Convert conceptual learning into reliable exam-ready application."],
  ["06", "COMPLETE REVISION LOOP", "Track Every Improvement", "Identify weak areas, revise intelligently and measure progress."],
];

export default function Features() {
  return (
    <section className="grid-bg features" id="features">
      <p className="eyebrow">WHAT'S INSIDE</p>
      <h2>What Makes It <span>Different</span><br />From Other Offline Classes</h2>
      <div className="feature-grid">
        {features.map(([number, label, title, text]) => (
          <article className="feature-card" key={number}>
            <span className="feature-number">{number}</span>
            <div>
              <small>{label}</small>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
