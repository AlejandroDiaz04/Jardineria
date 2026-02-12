import React from "react";
import { Link } from "react-router-dom";
import ButtonPlants from "../../ui-materials/Button-plants";
import "./Paisajismo-empastado.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Footer from "../../components/Footer/Footer";
import ButtonSlideBar from "../../ui-materials/ButtonSlideBar";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

type Props = {};

const PaisajismoEmpastado = (props: Props) => {
  const servicios = [
    {
      titulo: "Instalación de Césped Artificial",
      descripcion:
        "Instalación profesional de césped artificial de alta calidad. Diseño personalizado según las necesidades del espacio y el estilo deseado.",
      icon: "",
    },
    {
      titulo: "Mantenimiento de Césped Natural",
      descripcion:
        "Servicios completos de mantenimiento para césped natural, incluyendo corte, riego, fertilización y control de plagas.",
      icon: "",
    },
    {
      titulo: "Diseño de Jardines",
      descripcion:
        "Diseño y planificación de jardines que integran césped artificial y natural, creando espacios estéticamente agradables y funcionales.",
      icon: "",
    },
    {
      titulo: "Reparación de Césped",
      descripcion:
        "Reparación y restauración de áreas dañadas de césped, tanto artificial como natural, para devolverles su belleza y funcionalidad.",
      icon: "",
    },
    {
      titulo: "Asesoramiento en Paisajismo",
      descripcion:
        "Consultoría experta en paisajismo para optimizar el uso de césped artificial y natural en proyectos residenciales y comerciales.",
      icon: "",
    },
    {
      titulo: "Suministro de Materiales",
      descripcion:
        "Provisión de césped artificial y natural de alta calidad, junto con accesorios y productos necesarios para su instalación y mantenimiento.",
      icon: "",
    },
  ];

  const beneficios = [
    {
      titulo: "Césped Duradero y Resistente",
      descripcion:
        "Instalación de césped de alta calidad que resiste el clima extremo, plagas y enfermedades, manteniéndose verde durante años.",
    },
    {
      titulo: "Aumenta el Valor Inmobiliario",
      descripcion:
        "Un jardín bien paisajístico y empastado mejora significativamente el valor de tu propiedad y su atractivo visual.",
    },
    {
      titulo: "Bajo Mantenimiento",
      descripcion:
        "Nuestros diseños de paisajismo requieren mínimo mantenimiento, ahorrándote tiempo y dinero a largo plazo.",
    },
    {
      titulo: "Ambientes Frescos y Saludables",
      descripcion:
        "El césped natural purifica el aire, reduce la temperatura ambiente y crea espacios más saludables para tu familia.",
    },
  ];

  const proceso = [
    {
      paso: "1",
      titulo: "Preparación del Terreno",
      descripcion:
        "Realizamos limpieza profunda, nivelación y acondicionamiento del suelo para asegurar una base sólida.",
    },
    {
      paso: "2",
      titulo: "Diseño Paisajístico",
      descripcion:
        "Creamos un diseño personalizado que integra el empastado con elementos decorativos y funcionales.",
    },
    {
      paso: "3",
      titulo: "Instalación de Césped",
      descripcion:
        "Colocación profesional de césped artificial o natural según tu preferencia y clima de la zona.",
    },
    {
      paso: "4",
      titulo: "Sistemas de Riego y Acabados",
      descripcion:
        "Instalación de sistemas de riego automático y últimos detalles para garantizar el éxito del proyecto.",
    },
  ];

  const [open, setOpen] = React.useState(false);
  const [dropdownOpen, setDropdownOpen] = React.useState(false);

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
    <div className="paisajismo-empastado-contenedor">
      <div className="hero1-buttons-contenedor-paisajismo">
        <label className="burger-paisajismo">
          <input checked={open} onChange={handleClick} type="checkbox" />
          <svg viewBox="0 0 32 32">
            <path
              className="line line-top-bottom"
              d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22"
            />
            <path className="line" d="M7 16 27 16" />
          </svg>
        </label>
        <nav className={`navbar-paisajismo-contenedor ${open ? "open" : ""}`}>
          <ul>
            <li>
              <a href="#servicios-jardines" onClick={closeMenu}>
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
                    to="/servicios/mantenimiento-de-jardines"
                    onClick={closeMenu}
                  >
                    Mantenimiento de jardines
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

      <section
        className="paisajismo-empastado-seccion-inicio"
        id="servicios-jardines"
      >
        <div className="paisajismo-empastado-seccion-contenedor">
          <div
            className="paisajismo-empastado-contenedor-1"
            data-aos="fade-right"
          >
            <h2>PAISAJISMO EMPASTADO</h2>
            <p>
              Transformamos tus espacios exteriores en oasis verdes y vibrantes.
              Nos especializamos en la instalación y mantenimiento de césped
              artificial y natural, creando áreas de esparcimiento que combinan
              belleza y funcionalidad.
            </p>
            <a href="#servicios-jardines">
              <ButtonPlants />
            </a>
          </div>
          <div className="paisajismo-empastado-contenedor-2" data-aos="fade-up">
            <h3>Volver a la pagina principal</h3>
            <div className="boton-paisajismo-empastado">
              <Link to="/">
                <button>Volver al inicio</button>
              </Link>
            </div>
          </div>
          <div
            className="paisajismo-empastado-contenedor-3"
            data-aos="fade-left"
          >
            <div className="paisajismo-empastado-datos">
              <div className="paisajismo-empastado-datos-item">
                <h3>Instalación Profesional</h3>
                <p>
                  Nuestro equipo experto asegura una instalación impecable de
                  césped artificial y natural, adaptándose a las necesidades de
                  tu espacio.
                </p>
                <ButtonSlideBar
                  href="#servicios-jardines-servicios"
                  texto="Ver servicios"
                />
              </div>
              <div className="paisajismo-empastado-datos-item">
                <h3>Mantenimiento Integral</h3>
                <p>
                  Ofrecemos servicios de mantenimiento para mantener tu césped
                  siempre verde y saludable, garantizando su durabilidad y
                  belleza a lo largo del tiempo.
                </p>
                <ButtonSlideBar href="#proceso-section" texto="Ver proceso" />
              </div>
              <div className="paisajismo-empastado-datos-item">
                <h3>Diseño Personalizado</h3>
                <p>
                  Trabajamos contigo para diseñar espacios que reflejen tu
                  estilo y necesidades, creando ambientes únicos y acogedores.
                </p>
                <ButtonSlideBar
                  href="#beneficios-section"
                  texto="Ver beneficios"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="servicios-section" id="servicios-jardines-servicios">
        <div className="section-header">
          <h2 data-aos="fade-right">Nuestros Servicios</h2>
          <p data-aos="fade-left">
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
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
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

      <section className="proceso-section" id="proceso-section">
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

      <section className="beneficios-section" id="beneficios-section">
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

export default PaisajismoEmpastado;
