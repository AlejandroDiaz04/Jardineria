import React from "react";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import "./Mantenimiento-de-jardines.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import ButtonJardines from "../../ui-materials/ButtonJardines";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useState } from "react";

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
  const handleClick = () => {
    setOpen(!open);
  };
  const closeMenu = () => {
    setOpen(false);
  };
  return (
    <div id="mantenimiento-de-jardines" className="contenedor-jardines">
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
              <Link to="/mantenimiento-de-jardines" onClick={closeMenu}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/" onClick={closeMenu}>
                Contact
              </Link>
            </li>
            <li>
              <Link to="/otros-servicios" onClick={closeMenu}>
                Otros Servicios
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <section className="jardines-hero">
        <div className="jardines-hero1">
          <div className="hero1-text">
            <h1>
              MANTENIMIENTO DE JARDINES, TRANSFORMAMOS TU ESPACIO EN UN OASIS
            </h1>
            <p>
              SERVICIOS PROFESIONALES PARA EL CUIDADO Y EMBELLECIMIENTO DE TUS
              ESPACIOS VERDES.
            </p>
            <Link to="/">
              <button>Volver a la pagina principal</button>
            </Link>
          </div>
          <img src="/img/fondo-jardin.png" alt="" />
        </div>
        <div className="jardines-hero2">
          <div className="hero2-content"></div>
          <div className="hero2-content2">
            <button className="btn-jardines-1">Show more </button>
            <p>
              Servicios profesionales para el cuidado y embellecimiento de tus
              espacios verdes.
            </p>
            <button className="btn-jardines-2">Show more</button>
          </div>
        </div>
        <div className="jardines-hero3">
          <div className="hero3-content">
            <div className="hero3-text-buton">
              <h3>Mantenimiento de Jardines</h3>
              <Link to="/">
                <ButtonJardines />
              </Link>
            </div>
            <p>Servicios profesionales</p>
            <div className="hero3-image">
              <img src="/img/imagen12.jpg" alt="Mantenimiento de Jardines" />
            </div>
          </div>
        </div>
        <div className="jardines-hero4"></div>
      </section>

      <section className="especialista-section">
        <div className="especialista-content">
          <div className="especialista-content-item-1">
            <h1>El especialista detrás de cada jardín</h1>
            <p>
              Más de una década transformando espacios verdes en lugares vivos,
              equilibrando técnica, experiencia y pasión por la naturaleza.
            </p>
          </div>
          <div className="especialista-content-item-2">
            <div className="especialista-image-text">
              <img src="/img/andrelino.jpeg" alt="" />
              <h1>Sr. Andrelino Recalde</h1>
              <p> Años de experiencia que garantiza lo mejor para tu hogar</p>
            </div>
          </div>
          <div className="especialista-content-item-3">
            <div className="lista-especialista">
              <h2>
                Con más de 15 años dedicados al cuidado de jardines, mi pasión
                es crear y mantener espacios verdes que mejoren la calidad de
                vida de las personas.
              </h2>
              <ul>
                <li>+10 años de experiencia profesional</li>
                <li>+300 clientes satisfechos</li>
                <li>Proyectos residenciales y empresariales</li>
                <li>Mantenimiento, diseño y recuperación de jardines</li>
                <li>Técnicas responsables y sostenibles</li>
              </ul>
            </div>
          </div>
          <div className="especialista-content-item-4">
            <div className="especialista-text">
              <h1>
                “CADA JARDIN TIENE VIDA PROPIA, MI TRABAJO ES AYUDARLO A
                CRECER.”
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="servicios-section">
        <div className="section-header">
          <h2>Nuestros Servicios</h2>
          <p>Todo lo que tu jardín necesita en un solo lugar</p>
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

      {/* Proceso Section */}
      <section className="proceso-section">
        <div className="section-header">
          <h2>Nuestro Proceso</h2>
          <p>Cómo trabajamos para garantizar los mejores resultados</p>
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

      {/* Beneficios Section */}
      <section className="beneficios-section">
        <div className="section-header">
          <h2>¿Por Qué Elegirnos?</h2>
          <p>Beneficios de confiar en nuestro servicio profesional</p>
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

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>¿Listo para Transformar tu Jardín?</h2>
          <p>
            Contáctanos hoy y recibe una evaluación gratuita de tu jardín. ¡Tu
            espacio verde perfecto te está esperando!
          </p>
          <div className="cta-buttons">
            <button className="btn-cta-primary">
              Agendar Evaluación Gratuita
            </button>
            <button className="btn-cta-secondary">
              WhatsApp: +595 XXX XXX XXX
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default MantenimientoDeJardines;
