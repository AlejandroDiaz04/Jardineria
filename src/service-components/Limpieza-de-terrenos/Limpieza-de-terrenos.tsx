import React, { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import ButtonPlants from "../../ui-materials/Button-plants";
import ButtonSlideBar from "../../ui-materials/ButtonSlideBar";
import "./Limpieza-de-terrenos.css";
import "aos/dist/aos.css";

type Props = {};

const LimpiezaDeTerrenos = (props: Props) => {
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
      titulo: "Limpieza de Terrenos Baldíos",
      descripcion:
        "Limpieza integral de terrenos baldíos y solares. Eliminamos malezas, escombros y residuos para dejar tu terreno listo para construir o cultivar.",
      icon: "",
    },
    {
      titulo: "Desmonte y Desbroce",
      descripcion:
        "Remoción de arbustos, árboles secos y vegetación densa. Utilizamos equipos especializados para un desmonte rápido y seguro de áreas grandes.",
      icon: "",
    },
    {
      titulo: "Nivelación y Preparación del Terreno",
      descripcion:
        "Preparación profesional del suelo tras la limpieza. Nivelamos y acondicionamos tu terreno para optimizar su uso futuro.",
      icon: "",
    },
    {
      titulo: "Limpieza de Solares Abandonados",
      descripcion:
        "Limpieza especializada de propiedades abandonadas con depósitos de basura y escombros. Dejamos el terreno completamente limpio y seguro.",
      icon: "",
    },
    {
      titulo: "Remoción de Escombros y Restos",
      descripcion:
        "Retiro y disposición adecuada de escombros, madera podrida y debris. Cumplimos con normativas ambientales en el manejo de residuos.",
      icon: "",
    },
    {
      titulo: "Mantenimiento Periódico de Terrenos",
      descripcion:
        "Planes de limpieza regular para mantener tu terreno en condiciones óptimas. Inspecciones periódicas y trabajos preventivos según lo requieras.",
      icon: "",
    },
  ];

  const beneficios = [
    {
      titulo: "Experiencia en Limpieza de Terrenos",
      descripcion:
        "Nuestro equipo tiene más de 15 años limpiando y preparando terrenos en la región. Somos expertos en terrenos baldíos, solares abandonados y propiedades complejas.",
    },
    {
      titulo: "Equipamiento Profesional Completo",
      descripcion:
        "Contamos con maquinaria moderna y herramientas especializadas para trabajos de cualquier tamaño. Desde limpieza manual hasta desmontes con equipos pesados.",
    },
    {
      titulo: "Gestión Responsable de Residuos",
      descripcion:
        "Nos encargamos del retiro, transporte y disposición responsable de escombros y residuos. Cumplimos con todas las normativas ambientales vigentes.",
    },
    {
      titulo: "Disponibilidad Inmediata",
      descripcion:
        "Trabajamos durante toda la semana, incluyendo fines de semana y feriados. Atendemos solicitudes de urgencia con presupuestos sin costo previo.",
    },
  ];

  const proceso = [
    {
      paso: "1",
      titulo: "Diagnóstico Integral del Terreno",
      descripcion:
        "Realizamos una inspección detallada y sin costo para evaluar el estado del terreno, volumen de escombros, vegetación presente y metodología requerida.",
    },
    {
      paso: "2",
      titulo: "Presupuesto Transparente y Detallado",
      descripcion:
        "Elaboramos un presupuesto completo con desglose de servicios, disposición de residuos y cronograma de trabajo. Sin sorpresas ni cargos ocultos.",
    },
    {
      paso: "3",
      titulo: "Ejecución Profesional y Segura",
      descripcion:
        "Realizamos la limpieza con nuestro equipo especializado y máximas medidas de seguridad. Cumplimos cronograma y cuidamos zonas adyacentes.",
    },
    {
      paso: "4",
      titulo: "Inspección Final y Mantenimiento",
      descripcion:
        "Verificamos que el terreno quede completamente limpio y listo. Ofrecemos planes de mantenimiento periódico para mantenerlo en óptimas condiciones.",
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

      <section id="fumigacion-hero" className="limpieza-de-terrenos-hero">
        <div className="fumigacion-seccion-contenedor">
          <div className="fumigacion-contenedor-1" data-aos="fade-right">
            <h2>LIMPIEZA Y PREPARACIÓN DE TERRENOS</h2>
            <p>
              Especialistas en limpieza integral de terrenos baldíos, solares y
              propiedades abandonadas. Ofrecemos soluciones completas de
              desbroce, limpieza y nivelación para dejar tu terreno listo para
              cualquier proyecto.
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
                <h3>Equipamiento Profesional</h3>
                <p>
                  Disponemos de maquinaria moderna y equipos especializados para
                  trabajos de cualquier magnitud. Desde limpieza manual hasta
                  desmontes con equipos pesados de última generación.
                </p>
                <ButtonSlideBar
                  href="#servicios-jardines"
                  texto="Ver servicios"
                />
              </div>
              <div className="fumigacion-datos-item">
                <h3>Gestión de Residuos</h3>
                <p>
                  Nos encargamos del retiro, transporte y disposición
                  responsable de todo tipo de escombros y residuos. Cumplimos
                  con normativas ambientales en cada proyecto.
                </p>
                <ButtonSlideBar href="#proceso-section" texto="Ver proceso" />
              </div>
              <div className="fumigacion-datos-item">
                <h3>Trabajos a Medida</h3>
                <p>
                  Adaptamos nuestros servicios a tus necesidades específicas.
                  Desde terrenos pequeños hasta grandes extensiones, tenemos la
                  solución ideal para tu proyecto.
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
              Soluciones integrales para limpieza y preparación de terrenos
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
            <h2 data-aos="fade-right">¿Tu Terreno Necesita Limpieza?</h2>
            <p data-aos="fade-left">
              Contáctanos hoy y recibe una evaluación gratuita de tu propiedad.
              Nuestros especialistas realizarán un diagnóstico profesional y te
              ofrecerán la solución más adecuada para tu terreno.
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

export default LimpiezaDeTerrenos;
