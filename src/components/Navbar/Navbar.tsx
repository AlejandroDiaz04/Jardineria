import React, { useState, useEffect } from "react";
import "./Navbar.css";
import logo from "/img/logo.png";
import Redes from "../../ui-materials/Redes-sociales";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const sections = document.querySelectorAll("section[id], footer[id]");

    const observerOptions = {
      root: null,
      rootMargin: "-50% 0px -50% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          setActiveSection(`#${id}`);
          window.history.replaceState(null, "", `#${id}`);
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions,
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <nav className="navbar" data-aos="fade-down">
      <div className="navbar-logo">
        <img src={logo} alt="Logo" className="logo-image" />
      </div>

      <div
        className={`navbar-toggle${open ? " open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>

      <div className={`navbar-menu${open ? " active" : ""}`}>
        <ul className="navbar-links">
          <li>
            <a
              href="#home"
              className={activeSection === "#home" ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              INICIO
            </a>
          </li>
          <li>
            <a
              href="#about"
              className={activeSection === "#about" ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              NOSOTROS
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className={activeSection === "#contact" ? "active" : ""}
              onClick={() => setOpen(false)}
            >
              CONTACTO
            </a>
          </li>
        </ul>
        <div className="navbar-redes">
          <Redes />
        </div>
        <div className="navbar-button">
          {/* que el boton apunte a #services */}

          <button
            className="learn-more"
            onClick={() => {
              setOpen(false);
              const servicesSection = document.getElementById("services");
              if (servicesSection) {
                servicesSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            <span className="circle" aria-hidden="true">
              <span className="icon arrow"></span>
            </span>
            <span className="button-text">Servicios</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
