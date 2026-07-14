import React from "react";
import { CheckCircle2 } from "lucide-react";

const programs = [
  {
    title: "Program 1",
    color: "orange",
    subtitle:
      "Live Classes + Personal Cubicle with Desktop for CBT / self study",
    fee: "Rs 37,000",
    registrationOpen: false,
    paymentLink: "https://example.com/program-1",
    features: [
      "Subject wise computer based test followed by live discussion",
      "Grand Tests (every 15 days) followed by live discussion",
      "Weekly doubt solving sessions",
      "Daily Mini Tests on CBT Desktop",
      "Personal Desktop access for self study",
    ],
  },
  {
    title: "Program 2",
    color: "blue",
    subtitle:
      "Relay Classes + Personal Cubicle for self study (No desktop)",
    fee: "Rs 32,000",
    registrationOpen: false,
    paymentLink: "https://example.com/program-2",
    features: [
      "Subject wise computer based test on Desktop followed by discussion through relay",
      "GT (every 15 days) followed by discussion through relay",
      "Weekly doubt solving sessions through relay",
      "Daily Mini Tests on own device",
      "Personal cubicle space for self study (No desktop)",
    ],
  },
];

export default function Programs() {
  const handleClosedRegistration = (programTitle) => {
    alert(`${programTitle} registration is currently closed.`);
  };

  return (
    <section className="grid-bg programs" id="programs">
      <div className="section-heading center">
        <h2>
          Core<span>BTR</span> NEET PG T&amp;D Bootcamp at Vidya Jeevan
        </h2>

        <h3>Starts From 28th May till 30th Aug 2026</h3>

        <p className="lead">
          3 Months Offline Test &amp; Discussion Program
        </p>

        <p>
          An intensive, high-impact offline program for serious
          <strong> NEET PG Aspirants.</strong>
        </p>

        <p>
          <strong>Designed for focused learning</strong>, disciplined
          preparation, and a completely distraction-free environment.
        </p>
      </div>

      <div className="program-cards">
        {programs.map((program) => (
          <article
            key={program.title}
            className={`program-card program-${program.color}`}
          >
            <h2>{program.title}</h2>

            <div className="program-line" />

            <p className="program-subtitle">{program.subtitle}</p>

            <div className="program-features">
              {program.features.map((feature) => (
                <div className="feature-row" key={feature}>
                  <CheckCircle2 size={24} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="fee-box">
              Fees:
              <span>{program.fee}</span>
            </div>

            {program.registrationOpen ? (
              <a
                href={program.paymentLink}
                target="_blank"
                rel="noreferrer"
                className={`register-btn ${program.color}`}
              >
                PAY &amp; REGISTER
              </a>
            ) : (
              <button
                type="button"
                className={`register-btn ${program.color}`}
                onClick={() => handleClosedRegistration(program.title)}
              >
                REGISTRATION CLOSED
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}