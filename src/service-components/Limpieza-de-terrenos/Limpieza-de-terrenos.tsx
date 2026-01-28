import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

type Props = {};

const LimpiezaDeTerrenos = (props: Props) => {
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
          Limpieza de Terrenos
        </h1>

        <div style={{ lineHeight: "1.8", fontSize: "18px" }}>
          <p>
            Nos encargamos de limpiar y preparar terrenos para que puedas
            aprovechar al máximo tu espacio exterior.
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
            <li>Remoción de escombros y residuos</li>
            <li>Nivelación de terrenos</li>
            <li>Desmalezado completo</li>
            <li>Preparación para construcción</li>
            <li>Retiro de residuos</li>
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
            Contamos con maquinaria especializada y personal capacitado para
            dejar tu terreno listo para cualquier proyecto.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default LimpiezaDeTerrenos;
