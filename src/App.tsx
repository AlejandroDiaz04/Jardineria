import "./App.css";
import Inicio from "./components/Inicio/Inicio";
import Nosotros from "./components/Nosotros/Nosotros";
import Navbar from "./components/Navbar/Navbar";
import Servicios from "./components/Servicio/Servicios";
import Footer from "./components/Footer/Footer";
import Pattern from "./ui-materials/Pattern";


function App() {
  return (
    <div>
      {/* <Pattern /> */}
      <Navbar />
      <Inicio />
      <Servicios />
      <Nosotros />
      <Footer />
    </div>
  );
}

export default App;
