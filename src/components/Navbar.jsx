import React, { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "./Logo.jsx";

const links = [
  { label: "Home", id: "home" },
  { label: "About Dr. Ishit", id: "about" },
  { label: "CoreBTR Offline", id: "programs" },
  { label: "CoreBTR Bootcamp", id: "features" },
  { label: "CoreBTR Books", id: "features", dropdown: true },
  { label: "Buy New Plans", id: "programs", dropdown: true },
  { label: "Schedules", id: "schedule", dropdown: true },
  { label: "Results", id: "mentors", dropdown: true },
  { label: "Blogs", id: "footer" },
];

export default function Navbar({ onLogin }) {
  const [open, setOpen] = useState(false);

  const navigateTo = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setOpen(false);
  };

  const goHome = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setOpen(false);
  };

  return (
    <header className="navbar">
      <button
        type="button"
        className="logo-button"
        onClick={goHome}
        aria-label="Go to homepage"
      >
        <Logo />
      </button>

      <button
        type="button"
        className="mobile-menu"
        aria-label="Toggle navigation menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={`nav-links ${open ? "nav-links--open" : ""}`}>
        {links.map((link) => (
          <button
            type="button"
            key={link.label}
            onClick={() =>
              link.id === "home" ? goHome() : navigateTo(link.id)
            }
          >
            {link.label}
            {link.dropdown && <ChevronDown size={14} />}
          </button>
        ))}

        <button
          type="button"
          className="login-btn"
          onClick={onLogin}
        >
          Login | Signup
        </button>
      </nav>
    </header>
  );
}