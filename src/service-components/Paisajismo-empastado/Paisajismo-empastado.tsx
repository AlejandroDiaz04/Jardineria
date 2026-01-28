import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

type Props = {};

const PaisajismoEmpastado = (props: Props) => {
  return (
    <div>
      <Navbar />
      <section
        id="Paisajismo-empastado"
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

        <h1 style={{ color: "#2c5f2d", marginBottom: "20px" }}>
          Paisajismo y Empastado
        </h1>

        <div style={{ lineHeight: "1.8", fontSize: "18px" }}>
          <p>
            Transformamos tu espacio exterior en un jardín hermoso y funcional
            con nuestros servicios de paisajismo y empastado profesional.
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
            <li>Diseño de paisajes personalizados</li>
            <li>Instalación de césped natural</li>
            <li>Sistemas de riego eficientes</li>
            <li>Selección de plantas ornamentales</li>
            <li>Asesoramiento profesional</li>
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
            Nuestro equipo de expertos en paisajismo crea espacios verdes únicos
            que se adaptan a tus necesidades y al clima de la región.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default PaisajismoEmpastado;
