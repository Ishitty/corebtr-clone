import React from "react";
import Logo from "./Logo.jsx";

const footerColumns = [
  {
    heading: "Explore",
    links: [
      { label: "Home", target: "home" },
      { label: "Blogs", target: "footer" },
      { label: "Reviews", target: "mentors" },
      { label: "Gallery", target: "classroom" },
    ],
  },
  {
    heading: "Study Resources",
    links: [
      { label: "Workbooks & Notes", target: "features" },
      { label: "PYQs Book", target: "features" },
      { label: "CoreBTR Offline", target: "programs" },
      { label: "CoreBTR Bootcamp", target: "programs" },
    ],
  },
  {
    heading: "Plans & Purchases",
    links: [
      { label: "Solo Plans", target: "programs" },
      { label: "Group Plans", target: "programs" },
      { label: "Shipping & Delivery", disabled: true },
      { label: "Cancellation & Refund", disabled: true },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Contact Us", target: "join" },
      { label: "FAQs", target: "schedule" },
      { label: "Device Policy", disabled: true },
    ],
  },
  {
    heading: "Legal & Updates",
    links: [
      { label: "Privacy Policy", disabled: true },
      { label: "Terms & Conditions", disabled: true },
      { label: "Fair Usage Policy", disabled: true },
      { label: "Newsletter", target: "join" },
    ],
  },
];

export default function Footer() {
  const scrollToSection = (target) => {
    const section = document.getElementById(target);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <footer className="footer" id="footer">
      <div className="footer-brand">
        <button
          type="button"
          className="footer-logo"
          onClick={() => scrollToSection("home")}
          aria-label="Go to home"
        >
          <Logo />
        </button>

        <div className="socials">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            ◎
          </a>

          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
          >
            ▶
          </a>
        </div>
      </div>

      {footerColumns.map((column) => (
        <div className="footer-column" key={column.heading}>
          <h3>{column.heading}</h3>

          {column.links.map((link) => (
            <button
              type="button"
              key={link.label}
              disabled={link.disabled}
              aria-disabled={link.disabled}
              onClick={() => {
                if (!link.disabled && link.target) {
                  scrollToSection(link.target);
                }
              }}
            >
              {link.label}
            </button>
          ))}
        </div>
      ))}

      <p className="copyright">
        © 2026 CoreBTR. All rights reserved. | Designed &amp; Managed by
        Believers Destination Pvt. Ltd.
      </p>
    </footer>
  );
}