import React, { useEffect, useState } from "react";
import { ChevronLeft, MessageCircle, Smartphone } from "lucide-react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Programs from "./components/Programs.jsx";
import Features from "./components/Features.jsx";
import Mentors from "./components/Mentors.jsx";
import Footer from "./components/Footer.jsx";
import Modal from "./components/Modal.jsx";
import classroom from "./assets/classroom.jpg";

export default function App() {
  const [modal, setModal] = useState(null);
  const closeModal = () => setModal(null);

  useEffect(() => {
    const elements = document.querySelectorAll(
      ".intro, .programs, .classroom, .why-banner, .features, .mentors, .registration, .join",
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -60px 0px",
      },
    );

    elements.forEach((element) => {
      element.classList.add("reveal-section");
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar onLogin={() => setModal("login")} />

      <main>
        <Hero onJoin={() => setModal("join")} />

        <section className="intro" id="about">
          <h2>
            Core<span>BTR</span> Bootcamp
          </h2>

          <h3>Learn with Dr. Ishit Tyagi. Transform with the System.</h3>

          <p>
            This is where concepts finally make sense, revision becomes
            structured and preparation moves in the right direction. At{" "}
            <strong>CoreBTR Bootcamp</strong>, you are not just attending
            classes; you are learning through a focused system designed to keep
            you consistent, confident and exam-ready.
          </p>
        </section>

        <Programs />

        <section className="classroom">
          <img src={classroom} alt="CoreBTR classroom environment" />

          <div>
            <p className="eyebrow">LEARN WITH A SYSTEM</p>
            <h2>Concepts. Clarity. Confidence.</h2>

            <p>
              A focused offline learning experience designed to convert
              preparation into consistent progress.
            </p>

            <button onClick={() => setModal("join")}>
              Explore the Bootcamp
            </button>
          </div>
        </section>

        <section className="why-banner">
          <div>
            <span />
            <h2>Why Students Choose CoreBTR Bootcamp</h2>
          </div>

          <div>
            <p>Because they get what they need:</p>

            <strong>
              ● The right teacher &nbsp;&nbsp; ● The right system &nbsp;&nbsp; ●
              The right environment
            </strong>

            <em>And at CoreBTR Bootcamp, they get all three.</em>
          </div>
        </section>

        <Features />
        <Mentors />

        <section className="grid-bg registration" id="schedule">
          <div className="registration-alert">
            <h2>Registrations will be on First come-first serve basis</h2>

            <p>
              Registration may close anytime without prior notice
              <br />
              No refund / No transfer after registration
            </p>
          </div>

          <div className="notice">
            <h3>Important Notice</h3>

            <ul>
              <li>
                Seats cannot be cancelled or transferred to anyone, including
                friends.
              </li>
              <li>Seats cannot be shifted to online plans.</li>
              <li>
                Registrations made using someone else's account will not be
                accepted.
              </li>
              <li>
                Registration will be accepted only in your own account and name.
              </li>
            </ul>
          </div>

          <div className="schedule">
            <h2>
              Core<span>BTR</span> NEET PG T&amp;D Bootcamp Schedule
            </h2>

            <button onClick={() => setModal("schedule")}>Check Schedule</button>
          </div>
        </section>

        <section className="join" id="join">
          <div className="join-title">
            <span />
            JOIN THE BOOTCAMP
            <span />
          </div>

          <p>
            If you're ready to stop feeling lost and start seeing progress—this
            is where it begins.
          </p>

          <h3>Start Your Transformation with CoreBTR Bootcamp</h3>

          <button onClick={() => setModal("join")}>Join the Bootcamp</button>
        </section>
      </main>

      <button className="interest" onClick={() => setModal("join")}>
        Interested in CoreBTR?
      </button>

      <button className="chat" onClick={() => setModal("chat")}>
        <MessageCircle size={23} />
        Ask Me Anything
      </button>

      <button className="app-tab" onClick={() => setModal("app")}>
        <Smartphone size={18} />
        GET THE APP
        <ChevronLeft size={18} />
      </button>

      <Footer />

      <Modal
        open={modal === "join"}
        title="Join CoreBTR Bootcamp"
        onClose={closeModal}
      >
        <form
          className="modal-form"
          onSubmit={(e) => {
            e.preventDefault();

            if (!e.currentTarget.checkValidity()) {
              e.currentTarget.reportValidity();
              return;
            }

            alert("Registration enquiry submitted.");
            e.currentTarget.reset();
            closeModal();
          }}
        >
          <label>
            Full name
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              required
              minLength={5}
              pattern="[A-Za-z][A-Za-z.'-]{1,}\s+[A-Za-z][A-Za-z\s.'-]{1,}"
              title="Please enter your first and last name."
              autoComplete="name"
            />
          </label>

          <label>
            Email
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              required
              autoComplete="email"
            />
          </label>

          <label>
            Phone
            <input
              type="tel"
              name="phone"
              placeholder="Enter 10-digit phone number"
              required
              inputMode="numeric"
              pattern="[0-9]{10}"
              minLength={10}
              maxLength={10}
              title="Please enter exactly 10 digits."
              autoComplete="tel"
              onInput={(e) => {
                e.currentTarget.value = e.currentTarget.value
                  .replace(/\D/g, "")
                  .slice(0, 10);
              }}
            />
          </label>

          <button type="submit">Submit Enquiry</button>
        </form>
      </Modal>

      <Modal
        open={modal === "login"}
        title="Login / Signup"
        onClose={closeModal}
      >
        <form
          className="modal-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Demo login submitted.");
            closeModal();
          }}
        >
          <label>
            Email
            <input required type="email" />
          </label>

          <label>
            Password
            <input required type="password" />
          </label>

          <button type="submit">Continue</button>
        </form>
      </Modal>

      <Modal
        open={modal === "schedule"}
        title="Bootcamp Schedule"
        onClose={closeModal}
      >
        <div className="schedule-modal">
          <p>
            <strong>Program:</strong> NEET PG Test &amp; Discussion Bootcamp
          </p>
          <p>
            <strong>Duration:</strong> 28 May – 30 August 2026
          </p>
          <p>
            <strong>Format:</strong> Offline classes, tests, analysis and mentor
            discussions
          </p>
          <p>
            <strong>Venue:</strong> Vidya Jeevan, Greater Noida
          </p>
        </div>
      </Modal>

      <Modal
        open={modal === "chat"}
        title="Ask Me Anything"
        onClose={closeModal}
      >
        <form
          className="modal-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Your message has been received.");
            closeModal();
          }}
        >
          <label>
            Your question
            <textarea required rows="5" placeholder="Write your question..." />
          </label>

          <button type="submit">Send Message</button>
        </form>
      </Modal>

      <Modal
        open={modal === "app"}
        title="Get the CoreBTR App"
        onClose={closeModal}
      >
        <p className="modal-text">
          The app download buttons can be connected to the final Play Store and
          App Store URLs.
        </p>

        <div className="store-buttons">
          <button onClick={() => alert("Play Store link placeholder")}>
            Google Play
          </button>

          <button onClick={() => alert("App Store link placeholder")}>
            App Store
          </button>
        </div>
      </Modal>
    </>
  );
}
