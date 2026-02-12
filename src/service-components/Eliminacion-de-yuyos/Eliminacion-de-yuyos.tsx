import React, { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import ButtonPlants from "../../ui-materials/Button-plants";
import ButtonSlideBar from "../../ui-materials/ButtonSlideBar";
import "aos/dist/aos.css";
import "./Eliminacion-de-yuyos.css";

type Props = {};

const EliminacionDeYuyos = (props: Props) => {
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
      titulo: "Eliminación Manual de Yuyos",
      descripcion:
        "Arrancamiento manual de malezas en jardines y espacios pequeños. Método efectivo que elimina la raíz completamente para evitar rebrotes.",
      icon: "",
    },
    {
      titulo: "Desmalezado Químico Selectivo",
      descripcion:
        "Aplicación de herbicidas selectivos para eliminar yuyos sin afectar el césped o plantas deseadas. Ideal para jardines y áreas verdes.",
      icon: "",
    },
    {
      titulo: "Eliminación Mecánica con Equipos",
      descripcion:
        "Uso de desmalezadoras y equipos especializados para áreas grandes. Eliminación rápida y eficiente de malezas profundas.",
      icon: "",
    },
    {
      titulo: "Desmalezado de Terrenos",
      descripcion:
        "Limpieza completa de terrenos baldíos, solares y propiedades. Eliminación total de yuyos y maleza con opciones de desmonte si es necesario.",
      icon: "",
    },
    {
      titulo: "Control de Malezas Acuáticas",
      descripcion:
        "Eliminación especializada de yuyos en piscinas, estanques y áreas con agua. Tratamientos seguros que no afectan la calidad del agua.",
      icon: "",
    },
    {
      titulo: "Mantenimiento Preventivo de Malezas",
      descripcion:
        "Planes de mantenimiento regular para mantener tus espacios libres de yuyos. Inspecciones periódicas y trabajos preventivos según la temporada.",
      icon: "",
    },
  ];

  const beneficios = [
    {
      titulo: "Especialistas en Desmalezado",
      descripcion:
        "Nuestro equipo tiene más de 15 años de experiencia en eliminación de yuyos y malezas. Conocimiento profundo de diferentes tipos de plantas y métodos más efectivos.",
    },
    {
      titulo: "Productos Naturales y Seguros",
      descripcion:
        "Utilizamos herbicidas amigables con el ambiente y seguros para familias y mascotas. Opciones ecológicas para quienes prefieren métodos orgánicos.",
    },
    {
      titulo: "Resultados Garantizados",
      descripcion:
        "Garantizamos la eliminación completa de yuyos. Si los malezas reaparecen dentro de 30 días, realizamos el trabajo nuevamente sin costo adicional.",
    },
    {
      titulo: "Disponibilidad Total",
      descripcion:
        "Trabajamos durante toda la semana, incluyendo fines de semana y feriados. Atendemos solicitudes de urgencia y presupuestos sin obligación de compra.",
    },
  ];

  const proceso = [
    {
      paso: "1",
      titulo: "Evaluación del Terreno",
      descripcion:
        "Realizamos una inspección sin costo para identificar los tipos de yuyos presentes, el área afectada y seleccionar el mejor método de eliminación.",
    },
    {
      paso: "2",
      titulo: "Presupuesto Personalizado",
      descripcion:
        "Elaboramos un presupuesto detallado según el tamaño del área, tipo de malezas y método seleccionado. Sin compromisos ni cargos ocultos.",
    },
    {
      paso: "3",
      titulo: "Eliminación Profesional",
      descripcion:
        "Ejecutamos el desmalezado con nuestro equipo especializado y técnicas comprobadas. Trabajamos de forma eficiente cuidando tus plantas y jardines.",
    },
    {
      paso: "4",
      titulo: "Mantenimiento y Prevención",
      descripcion:
        "Brindamos recomendaciones para mantener tu terreno limpio y ofrecemos planes de mantenimiento preventivo regular según lo requieras.",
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

      <section id="fumigacion-hero" className="fumigacion-hero">
        <div className="fumigacion-seccion-contenedor">
          <div className="fumigacion-contenedor-1" data-aos="fade-right">
            <h2>ELIMINACIÓN DE YUYOS Y DESMALEZADO</h2>
            <p>
              Mantén tus jardines, terrenos y espacios verdes libres de malezas
              no deseadas. Contamos con soluciones especializadas para eliminar
              yuyos de forma efectiva, segura y respetuosa con el medio
              ambiente.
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
                <h3>Métodos Especializados</h3>
                <p>
                  Utilizamos equipos modernos y técnicas probadas para
                  garantizar la eliminación completa de yuyos sin dañar tus
                  plantas y jardines.
                </p>
                <ButtonSlideBar
                  href="#servicios-jardines"
                  texto="Ver servicios"
                />
              </div>
              <div className="fumigacion-datos-item">
                <h3>Mantenimiento Regular</h3>
                <p>
                  Brindamos planes de mantenimiento preventivo para mantener tus
                  espacios libres de malezas y garantizar que tu jardín o
                  terreno se vea siempre impecable.
                </p>
                <ButtonSlideBar href="#proceso-section" texto="Ver proceso" />
              </div>
              <div className="fumigacion-datos-item">
                <h3>Soluciones Personalizadas</h3>
                <p>
                  Diseñamos planes de desmalezado adaptados a tu situación
                  específica, considerando el tipo de malezas, tamaño del área y
                  tus preferencias de métodos.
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
              Soluciones completas para eliminar todo tipo de yuyos y malezas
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
            <h2 data-aos="fade-right">¿Tu Terreno Está Lleno de Yuyos?</h2>
            <p data-aos="fade-left">
              Contáctanos hoy y recibe una evaluación gratuita de tu terreno.
              Nuestros especialistas en desmalezado identificarán el tipo de
              malezas y te ofrecerán la mejor solución.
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

export default EliminacionDeYuyos;
