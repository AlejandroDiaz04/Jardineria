import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

type Props = {};

const MantenimientoDePiscinas = (props: Props) => {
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

        <h1 style={{ color: "#2c5f2d", marginBottom: "20px" }}>
          Mantenimiento de Piscinas y Construcción
        </h1>

        <div style={{ lineHeight: "1.8", fontSize: "18px" }}>
          <p>
            Nos encargamos del mantenimiento y construcción de piscinas para que
            puedas disfrutar de un espacio acuático en perfectas condiciones.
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
            <li>Limpieza y mantenimiento regular</li>
            <li>Control de químicos y pH</li>
            <li>Reparaciones y renovaciones</li>
            <li>Construcción de piscinas nuevas</li>
            <li>Sistemas de filtración</li>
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
            Con años de experiencia en el sector, garantizamos piscinas
            cristalinas y en perfecto estado durante todo el año.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default MantenimientoDePiscinas;
