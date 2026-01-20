import "./Inicio.css";
import Redes from "../../ui-materials/Redes-sociales";
import Button from "../../ui-materials/Button";
import ButtonPlants from "../../ui-materials/Button-plants";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Inicio: React.FC = () => {
  useEffect(() => {
    AOS.init({
      duration: 1500,
    });
  }, []);
  return (
    <section className="hero" id="home">
      <svg
        className="hero-bg"
        width="1350"
        height="627"
        viewBox="0 0 1350 627"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <clipPath id="heroClip">
            <path
              d="M1350 597V103C1350 86.4315 1336.57 73 1320 73H972.23C965.292 73 958.568 70.5954 953.204 66.1955L880.796 6.80452C875.432 2.40464 868.708 0 861.77 0H30C13.4315 0 0 13.4315 0 30V505.5C0 522.069 13.4315 535.5 30 535.5H347.099C354.444 535.5 361.533 538.194 367.023 543.072L452.977 619.428C458.467 624.306 465.556 627 472.901 627H1320C1336.57 627 1350 613.569 1350 597Z"
              fill="black"
              fill-opacity="0"
            />
            <path d="M0.5 20.5C0.5 9.45433 0 0 0 0" stroke="#090404" />
          </clipPath>
        </defs>

        <image
          href="/img/maceta.jpg"
          width="1350"
          height="627"
          clipPath="url(#heroClip)"
          preserveAspectRatio="xMidYMid slice"
        />

        {/* Capa oscura */}
        <rect
          width="1350"
          height="627"
          clipPath="url(#heroClip)"
          fill="rgba(0, 0, 0, 0.6)"
        />

        {/* Borde */}
        <path d="M0.5 20.5C0.5 9.45433..." stroke="#090404" fill="none" />
      </svg>

      <div className="parent">
        <div className="div1" data-aos="fade-right">
          <h1>
            EXPERIENCIAS QUE VAN <br />
            MÁS ALLÁ DE LOS <span style={{ color: "#2c5f2d" }}>DESTINOS</span>
            IMAGINADOS.
          </h1>
        </div>
        <div className="div2" data-aos="fade-left">
          <div className="card-container">
            <span>EXPERIENCIA RENOVADA</span>
            <span>Mejora la experiencia de usuario con mas innovaciones</span>
            <div className="botonPlanta">
              <ButtonPlants />
            </div>
          </div>
        </div>
      </div>
      <div className="informacion">
        <div className="clientes">
          <h4>+100</h4>
          <span>CLIENTES</span>
        </div>
        <div className="experiencias">
          <h4>+250 horas</h4>
          <span>EXPERIENCIAS</span>
        </div>
        <div className="proyectos">
          <h4>+50</h4>
          <span>PROYECTOS</span>
        </div>
      </div>
    </section>
  );
};

export default Inicio;
