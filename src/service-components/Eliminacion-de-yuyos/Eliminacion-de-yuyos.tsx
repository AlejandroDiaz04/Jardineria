import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

type Props = {};

const EliminacionDeYuyos = (props: Props) => {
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
          Eliminación de Yuyos con Productos Garantizados
        </h1>

        <div style={{ lineHeight: "1.8", fontSize: "18px" }}>
          <p>
            Nos encargamos de eliminar los yuyos de tu jardín utilizando
            productos seguros y efectivos con garantía de resultados.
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
            <li>Eliminación completa de malezas</li>
            <li>Productos de alta calidad garantizados</li>
            <li>Tratamiento preventivo</li>
            <li>Métodos seguros para el ambiente</li>
            <li>Mantenimiento post-tratamiento</li>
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
            Usamos productos de última generación con garantía de efectividad,
            manteniendo tu jardín libre de yuyos por más tiempo.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default EliminacionDeYuyos;
