import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

type Props = {};

const Fumigacion = (props: Props) => {
  return (
    <div>
      <Navbar />
      <section
        style={{
          padding: "100px 20px 50px",
          maxWidth: "1200px",
          margin: "0 auto",
          minHeight: "60vh",
        }}
      >
        <Link
          to="/"
          style={{
            display: "inline-block",
            marginBottom: "20px",
            color: "#2c5f2d",
            textDecoration: "none",
            fontSize: "16px",
          }}
        >
          ← Volver al inicio
        </Link>

        <h1 style={{ color: "#2c5f2d", marginBottom: "20px" }}>Fumigación</h1>

        <div style={{ lineHeight: "1.8", fontSize: "18px" }}>
          <p>
            Protege tu jardín contra plagas y enfermedades con nuestros
            servicios de fumigación especializados.
          </p>

          <h2
            style={{
              color: "#2c5f2d",
              marginTop: "30px",
              marginBottom: "15px",
            }}
          >
            Servicios incluidos:
          </h2>
          <ul style={{ marginLeft: "20px" }}>
            <li>Control de plagas de jardín</li>
            <li>Tratamiento contra hongos y enfermedades</li>
            <li>Productos ecológicos y seguros</li>
            <li>Prevención de infestaciones</li>
            <li>Asesoramiento personalizado</li>
          </ul>

          <h2
            style={{
              color: "#2c5f2d",
              marginTop: "30px",
              marginBottom: "15px",
            }}
          >
            ¿Por qué elegirnos?
          </h2>
          <p>
            Utilizamos productos certificados y técnicas profesionales para
            garantizar la salud de tus plantas y la seguridad de tu familia.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Fumigacion;
