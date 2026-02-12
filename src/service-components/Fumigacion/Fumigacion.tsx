import React, { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import ButtonPlants from "../../ui-materials/Button-plants";
import ButtonSlideBar from "../../ui-materials/ButtonSlideBar";
import "aos/dist/aos.css";
import "./Fumigacion.css";

type Props = {};

const Fumigacion = (props: Props) => {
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

  const servicios = [
    {
      titulo: "Fumigación de Plagas Voladoras",
      descripcion:
        "Control especializado de mosquitos, moscas, avispas, abejas y otros insectos voladores. Tratamientos seguros y efectivos para ambientes internos y externos.",
      icon: "",
    },
    {
      titulo: "Eliminación de Plagas Rastreras",
      descripcion:
        "Combate profesional contra cucarachas, hormigas, arañas y otras plagas rastreras. Soluciones comprobadas que eliminan colonias completas.",
      icon: "",
    },
    {
      titulo: "Control de Termitas y Plagas de Madera",
      descripcion:
        "Tratamiento especializado para termitas, carcomas y otros insectos xilófagos. Protección a largo plazo de estructuras y muebles con inyecciones preventivas.",
      icon: "",
    },
    {
      titulo: "Fumigación Residencial Integral",
      descripcion:
        "Servicio completo para viviendas incluyendo inspección, fumigación y seguimiento. Protección total para tu familia con productos dermatológicamente seguros.",
      icon: "",
    },
    {
      titulo: "Desinsectación Comercial e Industrial",
      descripcion:
        "Soluciones para negocios, restaurantes, almacenes y plantas. Cumplimiento de normas sanitarias y control de plagas sin interrumpir operaciones.",
      icon: "",
    },
    {
      titulo: "Tratamientos Ecológicos y Orgánicos",
      descripcion:
        "Opciones de fumigación con productos naturales y biodegradables. Alternativas seguras para alérgicos, niños y mascotas sin perder efectividad.",
      icon: "",
    },
  ];

  const beneficios = [
    {
      titulo: "Profesionales Certificados",
      descripcion:
        "Nuestro equipo posee certificaciones internacionales en control de plagas. Más de 15 años de experiencia y actualización constante en nuevas técnicas.",
    },
    {
      titulo: "Productos Seguros y Certificados",
      descripcion:
        "Utilizamos únicamente productos autorizados y aprobados sanitariamente. Seguros para familias, mascotas y completamente respetuosos con el medio ambiente.",
    },
    {
      titulo: "Garantía de Satisfacción",
      descripcion:
        "Garantizamos la eliminación total de plagas. Si el problema persiste, repetimos el servicio sin costo adicional dentro de 30 días.",
    },
    {
      titulo: "Atención Urgente 24/7",
      descripcion:
        "Disponibles los 365 días del año, incluyendo fines de semana y feriados. Respuesta rápida ante plagas o emergencias sin costo de consulta.",
    },
  ];

  const proceso = [
    {
      paso: "1",
      titulo: "Inspección Detallada",
      descripcion:
        "Realizamos una inspección completa sin costo para identificar el tipo de plaga, focos de infestación y nivel de severidad del problema.",
    },
    {
      paso: "2",
      titulo: "Diagnóstico y Cotización",
      descripcion:
        "Elaboramos un reporte específico con recomendaciones personalizadas, opciones de tratamiento y presupuesto detallado sin compromisos.",
    },
    {
      paso: "3",
      titulo: "Fumigación Profesional",
      descripcion:
        "Aplicamos tratamientos con equipo especializado y productos certificados. Nuestro personal capacitado garantiza máxima efectividad y seguridad.",
    },
    {
      paso: "4",
      titulo: "Seguimiento y Garantía",
      descripcion:
        "Realizamos inspecciones de seguimiento para confirmar resultados. Brindamos instrucciones de mantenimiento preventivo para evitar futuras plagas.",
    },
  ];
  return (
    <div id="fumigacion" className="contenedor-fumigacion">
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
              <a href="#fumigacion-hero" onClick={closeMenu}>
                Inicio
              </a>
            </li>
            <li>
              <a href="#footer-fumigacion" onClick={closeMenu}>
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
                    Mantenimiento de Jardines
                  </Link>
                </li>
                <li>
                  <Link
                    to="/servicios/paisajismo-empastado"
                    onClick={closeMenu}
                  >
                    Paisajismo Empastado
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

      <section id="fumigacion-hero" className="fumigacion-hero">
        <div className="fumigacion-seccion-contenedor">
          <div className="fumigacion-contenedor-1" data-aos="fade-right">
            <h2>FUMIGACIÓN Y CONTROL DE PLAGAS</h2>
            <p>
              Protege tu hogar, jardín y negocios con nuestros servicios
              profesionales de fumigación. Contamos con soluciones
              especializadas para eliminar todo tipo de plagas de forma segura,
              efectiva y respetuosa con el medio ambiente.
            </p>
            <a href="#servicios-jardines">
              <ButtonPlants />
            </a>
          </div>
          <div className="fumigacion-contenedor-2" data-aos="fade-up">
            <h3>Volver a la pagina principal</h3>
            <div className="boton-fumigacion">
              <Link to="/">
                <button>Volver al inicio</button>
              </Link>
            </div>
          </div>
          <div className="fumigacion-contenedor-3" data-aos="fade-left">
            <div className="fumigacion-datos">
              <div className="fumigacion-datos-item">
                <h3>Técnicas Avanzadas</h3>
                <p>
                  Utilizamos equipos de última generación y productos
                  certificados para garantizar la eliminación total de plagas en
                  cualquier espacio.
                </p>
                <ButtonSlideBar
                  href="#servicios-jardines"
                  texto="Ver servicios"
                />
              </div>
              <div className="fumigacion-datos-item">
                <h3>Prevención Continua</h3>
                <p>
                  Brindamos planes de mantenimiento preventivo para evitar
                  futuras infestaciones y proteger tu propiedad durante todo el
                  año.
                </p>
                <ButtonSlideBar href="#proceso-section" texto="Ver proceso" />
              </div>
              <div className="fumigacion-datos-item">
                <h3>Soluciones Personalizadas</h3>
                <p>
                  Diseñamos planes de fumigación adaptados a tu situación
                  específica, considerando el tipo de plaga, tamaño del área y
                  tus necesidades.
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

      <main>
        <section className="servicios-section" id="servicios-jardines">
          <div className="section-header">
            <h2 data-aos="fade-up-right">Nuestros Servicios</h2>
            <p data-aos="fade-up-left">
              Soluciones completas para eliminar todo tipo de plagas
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
            <h2 data-aos="fade-right">¿Tienes Problemas de Plagas?</h2>
            <p data-aos="fade-left">
              Contáctanos hoy y recibe una inspección gratuita de tu propiedad.
              Nuestros expertos identificarán el problema y te ofrecerán la
              mejor solución.
            </p>
            <div className="cta-buttons">
              <button className="btn-cta-primary">
                Solicitar Inspección Gratuita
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
      </main>
      <footer id="footer-fumigacion">
        <Footer />
      </footer>
    </div>
  );
};

export default Fumigacion;
