import React from "react";
import "./Servicios.css";
import VerMasButtom from "../../ui-materials/StyleWraperButtom";

function Servicios() {
  return (
    <section className="servicios" id="services">
      <div className="servicios-contenedor">
        <h2>SERVICIOS</h2>
        <div className="servicios-lista">
          <div className="servicio-item">
            <div className="servicio-contenido">
              <h3>Mantenimiento de Jardines</h3>
              <p>
                Ofrecemos servicios de mantenimiento regular para mantener tu
                jardín siempre en óptimas condiciones.
              </p>
              <VerMasButtom href="/servicios/mantenimiento-de-jardines" />
            </div>
            <div className="servicio-imagen">
              <img
                src="img/mantenimineto.jpg"
                alt="Mantenimiento de Jardines"
              />
            </div>
          </div>
          <div className="servicio-item">
            <div className="servicio-contenido">
              <h3>Paisajismo Empastado</h3>
              <p>
                Instalamos sistemas de riego eficientes para asegurar que tus
                plantas reciban la cantidad adecuada de agua.
              </p>
              <VerMasButtom href="/servicios/paisajismo-empastado" />
            </div>
            <div className="servicio-imagen">
              <img src="/img/paisajismo.jpg" alt="Paisajismo Empastado" />
            </div>
          </div>
          <div className="servicio-item">
            <div className="servicio-contenido">
              <h3>Fumigación</h3>
              <p>
                Protege tu jardín contra plagas y enfermedades con nuestros
                servicios de fumigación especializados.
              </p>
              <VerMasButtom href="/servicios/fumigacion" />
            </div>
            <div className="servicio-imagen">
              <img src="/img/fumigacion.jpg" alt="Fumigación" />
            </div>
          </div>
          <div className="servicio-item">
            <div className="servicio-contenido">
              <h3>Eliminacion de yuyos con productos garantizados</h3>
              <p>
                Nos encargamos de eliminar los yuyos de tu jardín utilizando
                productos seguros y efectivos.
              </p>
              <VerMasButtom href="/servicios/eliminacion-de-yuyos" />
            </div>
            <div className="servicio-imagen">
              <img src="/img/yuyos.jpeg" alt="Eliminación de yuyos" />
            </div>
          </div>
          <div className="servicio-item">
            <div className="servicio-contenido">
              <h3>Limpieza de terrenos</h3>
              <p>
                Nos encargamos de limpiar y preparar terrenos para que puedas
                aprovechar al máximo tu espacio exterior.
              </p>
              <VerMasButtom href="/servicios/limpieza-de-terrenos" />
            </div>
            <div className="servicio-imagen">
              <img src="/img/limpieza.jpeg" alt="Limpieza de terrenos" />
            </div>
          </div>
          <div className="servicio-item">
            <div className="servicio-contenido">
              <h3>Mantenimiento de piscinas y construcción</h3>
              <p>
                Nos encargamos del mantenimiento y construcción de piscinas para
                que puedas disfrutar de un espacio acuático en perfectas
                condiciones.
              </p>
              <VerMasButtom href="/servicios/mantenimiento-de-piscinas" />
            </div>
            <div className="servicio-imagen">
              <img src="/img/piletas.jpg" alt="Mantenimiento de piscinas" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Servicios;
