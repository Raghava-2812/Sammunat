import React, { useEffect, useState } from "react";
import "./styles.css";

export default function App() {
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");
  const [submitted, setSubmitted] = useState(false);

  // Save theme in localStorage
  useEffect(() => {
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  // Scroll reveal animation
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");

    const revealOnScroll = () => {
      revealElements.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    return () => window.removeEventListener("scroll", revealOnScroll);
  }, []);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={dark ? "app dark" : "app"}>
      {/* NAVBAR */}
      <header className="navbar">
        <h1 className="logo">Sammunat</h1>
        <nav>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <button className="theme-btn" onClick={() => setDark(!dark)}>
            {dark ? "☀️ Light" : "🌙 Dark"}
          </button>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero reveal">
        <h2>
          Building <span>Elegant Digital Products</span>
        </h2>
        <p>
          We craft modern, scalable, and high-performance web solutions for
          startups and growing businesses.
        </p>
        <a href="#contact" className="primary-btn">
          Start a Project
        </a>
      </section>

      {/* METRICS / COUNTERS */}
      <section className="section soft reveal">
        <div className="cards">
          <div className="card">
            <h2 className="counter" data-target="50">
              300+
            </h2>
            <p>Projects Delivered</p>
          </div>
          <div className="card">
            <h2 className="counter" data-target="30">
              900+
            </h2>
            <p>Happy Clients</p>
          </div>
          <div className="card">
            <h2 className="counter" data-target="5">
              50+
            </h2>
            <p>Countries Served</p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section reveal">
        <h3 className="section-title">Our Expertise</h3>
        <div className="cards">
          <div className="card">
            <h4>Web Development</h4>
            <p>Modern, responsive, and scalable web applications.</p>
          </div>
          <div className="card">
            <h4>UI / UX Design</h4>
            <p>Clean interfaces focused on user experience.</p>
          </div>
          <div className="card">
            <h4>Backend & APIs</h4>
            <p>Secure and reliable server-side solutions.</p>
          </div>
          <div className="card">
            <h4>Cloud Deployment</h4>
            <p>Fast, scalable deployments using modern cloud tools.</p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section soft reveal">
        <h3 className="section-title">Who We Are</h3>
        <p className="about-text">
          Sammunat LLC is a technology-driven company delivering high-quality
          digital products. We focus on clean architecture, performance, and
          long-term scalability to help businesses grow with confidence.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section reveal">
        <h3 className="section-title">Let’s Work Together</h3>
        {!submitted ? (
          <form className="form" onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Email Address" required />
            <textarea placeholder="Tell us about your idea"></textarea>
            <button type="submit" className="primary-btn">
              Send Message
            </button>
          </form>
        ) : (
          <p className="success">✅ Thank you! We'll contact you soon.</p>
        )}
      </section>

      {/* FOOTER */}
      <footer className="footer">
        © 2025 Sammunat LLC • Crafted with React
      </footer>

      {/* COUNTER SCRIPT */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
          const counters = document.querySelectorAll('.counter');
          counters.forEach(counter => {
            const updateCounter = () => {
              const target = +counter.getAttribute('data-target');
              const count = +counter.innerText.replace('+','');
              const increment = target / 60;
              if(count < target){
                counter.innerText = Math.ceil(count + increment) + '+';
                requestAnimationFrame(updateCounter);
              } else {
                counter.innerText = target + '+';
              }
            }
            updateCounter();
          });
        `,
        }}
      ></script>
    </div>
  );
}
