import React, { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import ButtonPlants from "../../ui-materials/Button-plants";
import ButtonSlideBar from "../../ui-materials/ButtonSlideBar";
import "./Mantenimiento-de-piscinas.css";
import "aos/dist/aos.css";

type Props = {};

const MantenimientoDePiscinas = (props: Props) => {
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
      titulo: "Limpieza y Vaciado de Piscinas",
      descripcion:
        "Limpieza integral de piscinas, vaciado, desinfección profunda y reinicio del sistema. Perfecta para mantenimiento anual o recuperación de piscinas descuidadas.",
      icon: "",
    },
    {
      titulo: "Tratamiento de Agua",
      descripcion:
        "Control químico permanente del cloro, pH y alcalinidad. Mantenemos el agua cristalina y segura para la familia durante todo el año.",
      icon: "",
    },
    {
      titulo: "Limpieza de Filtros y Equipos",
      descripcion:
        "Mantenimiento y limpieza de sistemas de filtración, bombas y equipos. Garantizamos el funcionamiento óptimo de toda la instalación.",
      icon: "",
    },
    {
      titulo: "Reparación y Mantenimiento de Equipos",
      descripcion:
        "Reparación y reemplazo de bombas, filtros y accesorios. Mantenimiento preventivo para evitar averías costosas.",
      icon: "",
    },
    {
      titulo: "Limpieza de Algas y Control de Plagas",
      descripcion:
        "Eliminación especializada de algas y control de insectos acuáticos. Tratamientos seguros que protegen a familias y mascotas.",
      icon: "",
    },
    {
      titulo: "Construcción y Remodelación de Piscinas",
      descripcion:
        "Diseño, construcción y remodelación de piscinas. Ofrecemos soluciones personalizadas adaptadas a tu espacio y presupuesto.",
      icon: "",
    },
  ];

  const beneficios = [
    {
      titulo: "Expertos en Mantenimiento de Piscinas",
      descripcion:
        "Nuestro equipo tiene más de 15 años de experiencia en mantenimiento y construcción de piscinas. Especialistas certificados en tratamiento de agua y reparación de equipos.",
    },
    {
      titulo: "Químicos de Calidad Profesional",
      descripcion:
        "Utilizamos productos químicos certificados y seguros para el tratamiento del agua. Garantizamos agua cristalina libre de bacterias y algas.",
    },
    {
      titulo: "Disponibilidad de Emergencia",
      descripcion:
        "Atendemos problemas urgentes como roturas de equipos o cambios en la calidad del agua. Servicio rápido availabilidad toda la semana incluyendo fines de semana.",
    },
    {
      titulo: "Planes de Mantenimiento Adaptativos",
      descripcion:
        "Creamos planes personalizados según tu tipo de piscina y uso. Desde mantenimiento básico hasta paquetes completos con reparaciones incluidas.",
    },
  ];

  const proceso = [
    {
      paso: "1",
      titulo: "Diagnóstico de tu Piscina",
      descripcion:
        "Realizamos una inspección completa y sin costo del estado de tu piscina. Evaluamos el agua, equipos, estructura y determinamos el plan de mantenimiento ideal.",
    },
    {
      paso: "2",
      titulo: "Plan Personalizado y Presupuesto",
      descripcion:
        "Elaboramos un plan de mantenimiento adaptado a tu piscina y necesidades. Presupuesto transparente con desglose de servicios, sin sorpresas ni cargos ocultos.",
    },
    {
      paso: "3",
      titulo: "Mantenimiento Profesional Regular",
      descripcion:
        "Realizamos limpiezas semanales o quincenales según el plan. Control químico continuo, limpieza de equipos y reparaciones menores incluidas.",
    },
    {
      paso: "4",
      titulo: "Monitoreo Continuo y Soporte",
      descripcion:
        "Seguimiento constante de la calidad del agua y funcionamiento de equipos. Disponibilidad de emergencia para resolver problemas inmediatamente.",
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
                  <Link to="/servicios/fumigacion" onClick={closeMenu}>
                    Fumigacion y control de plagas
                  </Link>
                </li>
                <li>
                  <Link
                    to="/servicios/eliminacion-de-yuyos"
                    onClick={closeMenu}
                  >
                    Eliminación de yuyos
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

      <section id="fumigacion-hero" className="piscinas-hero">
        <div className="fumigacion-seccion-contenedor">
          <div className="fumigacion-contenedor-1" data-aos="fade-right">
            <h2>MANTENIMIENTO Y LIMPIEZA DE PISCINAS</h2>
            <p>
              Disfruta de tu piscina impecable durante todo el año. Nuestros
              especialistas ofrecen mantenimiento profesional, tratamiento de
              agua y reparación de equipos. Agua cristalina y segura para tu
              familia garantizada.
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
                <h3>Tratamiento Químico Experto</h3>
                <p>
                  Control profesional del cloro, pH y alcalinidad. Nosotros
                  garantizamos agua cristalina y segura en todo momento,
                  utilizando productos de calidad certificada.
                </p>
                <ButtonSlideBar
                  href="#servicios-jardines"
                  texto="Ver servicios"
                />
              </div>
              <div className="fumigacion-datos-item">
                <h3>Reparación de Equipos</h3>
                <p>
                  Mantenimiento y reparación de bombas, filtros y sistemas de
                  circulación. Disponibilidad de emergencia para solucionar
                  problemas rápidamente.
                </p>
                <ButtonSlideBar href="#proceso-section" texto="Ver proceso" />
              </div>
              <div className="fumigacion-datos-item">
                <h3>Planes Personalizados</h3>
                <p>
                  Diseñamos planes de mantenimiento adaptados a tu piscina.
                  Desde básicos hasta completos con reparaciones incluidas,
                  tenemos la opción perfecta para ti.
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
              Soluciones completas de mantenimiento y limpieza de piscinas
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
            <h2 data-aos="fade-right">¿Tu Piscina Necesita Mantenimiento?</h2>
            <p data-aos="fade-left">
              Contáctanos hoy y recibe una evaluación gratuita de tu piscina.
              Nuestros especialistas realizarán un diagnóstico profesional y te
              ofrecerán el plan de mantenimiento más adecuado para ti.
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

export default MantenimientoDePiscinas;
