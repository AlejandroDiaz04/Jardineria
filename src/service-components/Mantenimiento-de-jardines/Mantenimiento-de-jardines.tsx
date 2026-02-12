import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import "./Mantenimiento-de-jardines.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import ButtonJardines from "../../ui-materials/ButtonJardines";
import { useState } from "react";
import "aos/dist/aos.css";

type Props = {};

const MantenimientoDeJardines = (props: Props) => {
  const servicios = [
    {
      titulo: "Poda Profesional",
      descripcion:
        "Poda técnica de árboles, arbustos y setos ornamentales. Incluye poda de formación, mantenimiento y sanitaria para garantizar la salud y estética de sus plantas.",
      icon: "",
    },
    {
      titulo: "Sistema de Riego",
      descripcion:
        "Instalación, mantenimiento y optimización de sistemas de riego automático. Programación inteligente según las necesidades hídricas de cada zona del jardín.",
      icon: "",
    },
    {
      titulo: "Control de Plagas",
      descripcion:
        "Tratamientos preventivos y correctivos contra plagas y enfermedades. Utilizamos productos ecológicos y seguros para mantener su jardín saludable.",
      icon: "",
    },
    {
      titulo: "Fertilización Premium",
      descripcion:
        "Programa de fertilización personalizado según análisis del suelo. Nutrición balanceada con productos orgánicos y minerales de alta calidad.",
      icon: "",
    },
    {
      titulo: "Limpieza y Desmalezado",
      descripcion:
        "Limpieza profunda del jardín, remoción de malezas, hojas secas y residuos. Mantenimiento de senderos y áreas de circulación.",
      icon: "",
    },
    {
      titulo: "Aireación del Césped",
      descripcion:
        "Aireación mecánica del suelo para mejorar la oxigenación de las raíces. Escarificado y resembrado de áreas desgastadas del césped.",
      icon: "",
    },
  ];

  const beneficios = [
    {
      titulo: "Ahorro de Tiempo",
      descripcion:
        "Dedica tu tiempo a lo que realmente importa mientras nosotros cuidamos de tu jardín.",
    },
    {
      titulo: "Expertos Calificados",
      descripcion:
        "Más de 15 años de experiencia en jardinería profesional y paisajismo.",
    },
    {
      titulo: "Resultados Garantizados",
      descripcion:
        "Satisfacción 100% garantizada o devolvemos tu dinero sin preguntas.",
    },
    {
      titulo: "Planes Flexibles",
      descripcion:
        "Servicios mensuales, bimensuales o personalizados según tus necesidades.",
    },
  ];

  const proceso = [
    {
      paso: "1",
      titulo: "Evaluación Inicial",
      descripcion:
        "Visitamos tu jardín para evaluar su estado actual y necesidades específicas.",
    },
    {
      paso: "2",
      titulo: "Plan Personalizado",
      descripcion:
        "Diseñamos un plan de mantenimiento adaptado a tu jardín y presupuesto.",
    },
    {
      paso: "3",
      titulo: "Ejecución Profesional",
      descripcion:
        "Nuestro equipo ejecuta los trabajos con la máxima calidad y dedicación.",
    },
    {
      paso: "4",
      titulo: "Seguimiento Continuo",
      descripcion:
        "Monitoreamos constantemente el progreso y ajustamos según sea necesario.",
    },
  ];

  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleClick = () => {
    setOpen(!open);
  };

  const closeMenu = () => {
    setOpen(false);
    setDropdownOpen(false);
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  return (
    <div id="mantenimiento-de-jardines" className="contenedor-jardines">
      {/* FIX: Eliminado data-aos="fade-left" del contenedor del burger.
          AOS animaba el wrapper y causaba desplazamiento horizontal al animarse.
          El burger ya es position:fixed, no necesita animación de entrada. */}
      <div className="hero1-buttons-contenedor">
        <label className="burger-jardines">
          <input checked={open} onChange={handleClick} type="checkbox" />
          <svg viewBox="0 0 32 32">
            <path
              className="line line-top-bottom"
              d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
            />
            <path className="line" d="M7 16 27 16" />
          </svg>
        </label>
        <nav className={`navbar-jardines-contenedor ${open ? "open" : ""}`}>
          <ul>
            <li>
              <a href="#jardines-hero" onClick={closeMenu}>
                Inicio
              </a>
            </li>
            <li>
              <a href="#footer-jardines" onClick={closeMenu}>
                Contacto
              </a>
            </li>
            <li className="dropdown-item">
              <button
                className="dropdown-toggle"
                onClick={toggleDropdown}
                aria-expanded={dropdownOpen}
              >
                Otros Servicios
                <span
                  className={`dropdown-arrow ${dropdownOpen ? "open" : ""}`}
                >
                  ▼
                </span>
              </button>
              <ul className={`dropdown-menu ${dropdownOpen ? "show" : ""}`}>
                <li>
                  <Link
                    to="/servicios/paisajismo-empastado"
                    onClick={closeMenu}
                  >
                    Paisajismo Empastado
                  </Link>
                </li>
                <li>
                  <Link to="/servicios/fumigacion" onClick={closeMenu}>
                    Fumigación
                  </Link>
                </li>
                <li>
                  <Link
                    to="/servicios/eliminacion-de-yuyos"
                    onClick={closeMenu}
                  >
                    Eliminación de yuyos con productos garantizados
                  </Link>
                </li>
                <li>
                  <Link
                    to="/servicios/limpieza-de-terrenos"
                    onClick={closeMenu}
                  >
                    Limpieza de terrenos
                  </Link>
                </li>
                <li>
                  <Link
                    to="/servicios/mantenimiento-de-piscinas"
                    onClick={closeMenu}
                  >
                    Mantenimiento de piscinas y construcción
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
        </nav>
      </div>

      <section id="jardines-hero" className="jardines-hero">
        <div className="jardines-hero1">
          <div className="hero1-text">
            <h1 data-aos="fade-right">
              MANTENIMIENTO DE JARDINES, TRANSFORMAMOS TU ESPACIO EN UN OASIS
            </h1>
            <p data-aos="fade-left">
              SERVICIOS PROFESIONALES PARA EL CUIDADO Y EMBELLECIMIENTO DE TUS
              ESPACIOS VERDES.
            </p>
            <Link to="/">
              <button data-aos="fade-up">Volver a la pagina principal</button>
            </Link>
          </div>
          <img src="/img/fondo-jardin.png" alt="" />
        </div>
        <div className="jardines-hero2">
          <div className="hero2-content"></div>
          <div className="hero2-content2">
            <button className="btn-jardines-1" data-aos="fade-right">
              Ver más
            </button>
            <p data-aos="fade-left">
              Servicios profesionales para el cuidado y embellecimiento de tus
              espacios verdes.
            </p>
            <button className="btn-jardines-2" data-aos="fade-right">
              Ver más
            </button>
          </div>
        </div>
        <div className="jardines-hero3">
          <div className="hero3-content">
            <div className="hero3-text-buton" data-aos="fade-left">
              <h3>Mantenimiento de Jardines</h3>
              <a href="#servicios-jardines">
                <ButtonJardines />
              </a>
            </div>
            <p data-aos="fade-right">Servicios profesionales</p>
            <div className="hero3-image">
              <img src="/img/jardin2.jpeg" alt="Mantenimiento de Jardines" />
            </div>
          </div>
        </div>
        <div className="jardines-hero4"></div>
      </section>

      <section className="servicios-section" id="servicios-jardines">
        <div className="section-header">
          <h2 data-aos="fade-up-right">Nuestros Servicios</h2>
          <p data-aos="fade-up-left">
            Todo lo que tu jardín necesita en un solo lugar
          </p>
        </div>
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={30}
          slidesPerView={2}
          navigation
          pagination={{ clickable: true }}
          loop
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
          className="servicios-swiper"
        >
          {servicios.map((servicio, index) => (
            <SwiperSlide key={index}>
              <div className="servicio-card">
                <div className="servicio-icon">{servicio.icon}</div>
                <h3>{servicio.titulo}</h3>
                <p>{servicio.descripcion}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      <section className="proceso-section">
        <div className="section-header">
          <h2 data-aos="fade-up-right">Nuestro Proceso</h2>
          <p data-aos="fade-up-left">
            Cómo trabajamos para garantizar los mejores resultados
          </p>
        </div>
        <div className="proceso-timeline">
          {proceso.map((item, index) => (
            <div key={index} className="proceso-step">
              <div className="paso-numero">{item.paso}</div>
              <div className="paso-content">
                <h3>{item.titulo}</h3>
                <p>{item.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="beneficios-section">
        <div className="section-header">
          <h2 data-aos="fade-up-right">¿Por Qué Elegirnos?</h2>
          <p data-aos="fade-up-left">
            Beneficios de confiar en nuestro servicio profesional
          </p>
        </div>
        <div className="beneficios-grid">
          {beneficios.map((beneficio, index) => (
            <div key={index} className="beneficio-card">
              <div className="beneficio-number">{index + 1}</div>
              <h3>{beneficio.titulo}</h3>
              <p>{beneficio.descripcion}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2 data-aos="fade-right">¿Listo para Transformar tu Jardín?</h2>
          <p data-aos="fade-left">
            Contáctanos hoy y recibe una evaluación gratuita de tu jardín. ¡Tu
            espacio verde perfecto te está esperando!
          </p>
          <div className="cta-buttons">
            <button className="btn-cta-primary">
              Agendar Evaluación Gratuita
            </button>
            <button
              onClick={() =>
                window.open("https://wa.me/595983576484", "_blank")
              }
              className="btn-cta-secondary"
            >
              WhatsApp: +595 983 576484
            </button>
          </div>
        </div>
      </section>

      <div id="footer-jardines">
        <Footer />
      </div>
    </div>
  );
};

export default MantenimientoDeJardines;
