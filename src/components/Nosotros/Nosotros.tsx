import React, { useState } from "react";
import "./Nosotros.css";
import ContactButton from "../../ui-materials/Button-contact";
import TestimonialCard from "../../ui-materials/Reviews";
import ShinyText from "../../ui-materials/ShinyText";
import TextType from "../../ui-materials/BlurText";
import { Link } from "react-router-dom";

const Nosotros: React.FC = () => {
  const allTestimonials = [
    {
      name: "Ana Martínez",
      stars: 5,
      photo: "/img/imagen1.jpg",
      text: "Excelente servicio y atención al detalle. Mi jardín nunca se vio mejor.",
    },
    {
      name: "Carlos Gómez",
      stars: 4,
      photo: "/img/imagen2.jpg",
      text: "Profesionales y creativos. Transformaron mi patio en un oasis.",
    },
    {
      name: "Lucía Fernández",
      stars: 5,
      photo: "/img/imagen3.jpg",
      text: "Muy satisfecho con el diseño y mantenimiento. Recomendados al 100%.",
    },
    {
      name: "Pedro Rodríguez",
      stars: 5,
      photo: "/img/imagen4.jpg",
      text: "Increíble transformación de mi jardín. Superaron mis expectativas.",
    },
    {
      name: "María López",
      stars: 4,
      photo: "/img/imagen5.jpg",
      text: "Trabajo impecable y puntual. Mi espacio verde es hermoso ahora.",
    },
    {
      name: "José Sánchez",
      stars: 5,
      photo: "/img/imagen6.jpg",
      text: "Equipo profesional y creativo. Totalmente recomendados.",
    },
    {
      name: "Elena Ruiz",
      stars: 4,
      photo: "/img/imagen7.jpg",
      text: "Transformaron mi jardín en un espacio encantador. Muy contenta con el resultado.",
    },
  ];

  const itemsVisibles = 3;
  const [indiceActual, setIndiceActual] = useState(0);

  const currentTestimonials = allTestimonials.slice(
    indiceActual,
    indiceActual + itemsVisibles,
  );

  const maxIndice = allTestimonials.length - itemsVisibles;

  const handleNext = () => {
    if (indiceActual < maxIndice) {
      setIndiceActual(indiceActual + 1);
    }
  };

  const handlePrev = () => {
    if (indiceActual > 0) {
      setIndiceActual(indiceActual - 1);
    }
  };

  const progress = maxIndice > 0 ? (indiceActual / maxIndice) * 100 : 0;

  return (
    <section className="hero nosotros" id="about">
      <div className="sobre-nosotros">
        <div className="sobre-nosotros-text valores" data-aos="fade-up">
          <h2>Sobre Nosotros</h2>
          <p>
            En nuestra empresa de jardinería y paisajismo, nos apasiona
            transformar espacios exteriores en oasis verdes llenos de vida y
            belleza. Con un equipo de expertos dedicados, ofrecemos soluciones
            personalizadas que combinan creatividad, sostenibilidad y
            funcionalidad. Desde el diseño hasta el mantenimiento, nos
            comprometemos a superar las expectativas de nuestros clientes,
            creando entornos que fomentan la conexión con la naturaleza y
            mejoran la calidad de vida.
          </p>
        </div>
        <div className="mision valores" data-aos="fade-right">
          <h1>Misión</h1>
          <p>
            Nuestra misión es crear y mantener espacios verdes excepcionales que
            inspiren y conecten a las personas con la naturaleza. Nos esforzamos
            por ofrecer servicios de alta calidad que promuevan la
            sostenibilidad y el bienestar ambiental.
          </p>
        </div>
        <div className="vision valores" data-aos="fade-left">
          <h1>Visión</h1>
          <p>
            Ser reconocidos como líderes en el sector de la jardinería y
            paisajismo, destacándonos por nuestra innovación, compromiso con la
            sostenibilidad y excelencia en el servicio al cliente.
          </p>
        </div>
      </div>

      <hr />
      <div className="contenedor-nosotros">
        <div className="nosotros1"></div>
        <div className="nosotros2"></div>
        <div className="nosotros3"></div>
        <div className="nosotros4">
          <img src="img/prueba2.png" alt="" />
          <div className="contact-btn-container">
              <a href="#contact">
              <ContactButton />
              </a>
          </div>
        </div>
        <div className="nosotros5">
          <h1 data-aos="fade-right">
            COMPROMETIDOS CON LA <br />
            CREACION DE ESPACIOS <br /> VERDES Y NATURALES
          </h1>
          <p data-aos="fade-left">
            Somos un equipo dedicado a la jardinería y el paisajismo, enfocado
            en crear espacios verdes armónicos y funcionales. Diseñamos y
            cuidamos jardines que conectan a las personas con la naturaleza.
          </p>
        </div>
      </div>
      <div className="reviews">
        <div className="reviews-items">
          <div className="reviews-text" data-aos="fade-right">
            <h1>REVIEWS</h1>
            <span>
              opiniones y reseñas <br />
              de nuestros <br />
              clientes
            </span>
          </div>

          <div className="reviews-reseñas" data-aos="fade-left">
            {currentTestimonials.map((testimonial, index) => (
              <div
                key={`${indiceActual}-${index}`}
                className="testimonial-wrapper"
              >
                <TestimonialCard
                  name={testimonial.name}
                  stars={testimonial.stars}
                  photo={testimonial.photo}
                  text={testimonial.text}
                />
              </div>
            ))}
          </div>
          <div className="reviews-controls">
            <button
              className="nav-button prev-button"
              onClick={handlePrev}
              disabled={indiceActual === 0}
            >
              ←
            </button>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <button
              className="nav-button next-button"
              onClick={handleNext}
              disabled={indiceActual >= maxIndice}
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div className="Nosotros-grid">
        <div className="nosotros-imagen"></div>
        <div className="nosotros-text">
          <h2 data-aos="fade-down">
            PREGUNTAS <br />
            <span style={{ color: "#a70b0b" }}>FRECUENTES</span>
          </h2>
          <div className="faq-item" data-aos="fade-left">
            <details>
              <summary>¿Qué servicios ofrecen?</summary>
              <p>
                Ofrecemos diseño de jardines, instalación de sistemas de riego,
                mantenimiento de áreas verdes, poda de árboles y asesoramiento
                en paisajismo.
              </p>
            </details>
          </div>
          <div className="faq-item" data-aos="fade-left">
            <details>
              <summary>
                ¿Trabajan con proyectos residenciales y comerciales?
              </summary>
              <p>
                Sí, tenemos experiencia en ambos tipos de proyectos y adaptamos
                nuestros servicios a las necesidades específicas de cada
                cliente.
              </p>
            </details>
          </div>
          <div className="faq-item" data-aos="fade-left">
            <details>
              <summary>¿Utilizan plantas nativas en sus diseños?</summary>
              <p>
                Sí, siempre que es posible, incorporamos plantas nativas para
                promover la biodiversidad y asegurar la sostenibilidad de los
                jardines.
              </p>
            </details>
          </div>
          <div className="faq-item" data-aos="fade-left">
            <details>
              <summary>¿Cómo puedo solicitar un presupuesto?</summary>
              <p>
                Puede contactarnos a través de nuestro formulario en línea o
                llamarnos directamente para programar una consulta y obtener un
                presupuesto personalizado.
              </p>
            </details>
          </div>
          <div className="faq-item" data-aos="fade-left">
            <details>
              <summary>¿Ofrecen servicios de mantenimiento regular?</summary>
              <p>
                Sí, ofrecemos planes de mantenimiento adaptados a las
                necesidades de cada jardín para asegurar su salud y belleza a
                largo plazo.
              </p>
            </details>
          </div>
        </div>
      </div>
      <div className="nosotros-logo">
        <div className="shinyText">
          <ShinyText
            text="🍂 Mburujuya poTy"
            speed={2}
            delay={0}
            color="#b5b5b5"
            shineColor="#ffffff"
            spread={120}
            direction="left"
            yoyo={false}
            pauseOnHover={false}
          />
        </div>
        <div className="typeText">
          <TextType
            text={["Jardineria y paisajismo", "Transformamos tu espacio"]}
            typingSpeed={75}
            pauseDuration={1500}
            showCursor={true}
            cursorCharacter="|"
          />
        </div>
      </div>
    </section>
  );
};

export default Nosotros;
