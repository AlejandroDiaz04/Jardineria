import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import "./Mantenimiento-de-jardines.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import ContactButton from "../../ui-materials/Button-contact";
import ButtonJardines from "../../ui-materials/ButtonJardines";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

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

  return (
    <div id="mantenimiento-de-jardines" className="contenedor-jardines">
      <div className="hero1-buttons-contenedor">
        <ul>
          <li>
            <Link to="/mantenimiento-de-jardines">Home</Link>
          </li>
          <li>
            <Link to="/">Contact</Link>
          </li>
          <li>
            <Link to="/otros-servicios">Otros Servicios</Link>
          </li>
        </ul>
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
              <ButtonJardines />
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
        <div className="especialista-card">
          <img
            src="/img/imagen2.jpg"
            alt="Sr. Adelino Recalde"
            className="especialista-foto"
          />
          <div className="especialista-info">
            <h3>Sr. Adelino Recalde</h3>
            <p className="especialista-cargo">
              Especialista en Mantenimiento de Jardines
            </p>
            <p className="especialista-descripcion">
              "Con más de 15 años dedicados al cuidado de jardines, mi pasión es
              crear y mantener espacios verdes que mejoren la calidad de vida de
              las personas."
            </p>
            <div className="especialista-stats">
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Jardines Atendidos</span>
              </div>
              <div className="stat">
                <span className="stat-number">98%</span>
                <span className="stat-label">Clientes Satisfechos</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios Section */}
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
