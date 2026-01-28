import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import MantenimientoDeJardines from "./service-components/Mantenimiento-de-jardines/Mantenimiento-de-jardines";
import PaisajismoEmpastado from "./service-components/Paisajismo-empastado/Paisajismo-empastado";
import Fumigacion from "./service-components/Fumigacion/Fumigacion";
import EliminacionDeYuyos from "./service-components/Eliminacion-de-yuyos/Eliminacion-de-yuyos";
import LimpiezaDeTerrenos from "./service-components/Limpieza-de-terrenos/Limpieza-de-terrenos";
import MantenimientoDePiscinas from "./service-components/Mantenimiento-de-piscinas/Mantenimiento-de-piscinas";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/servicios/mantenimiento-de-jardines",
    element: <MantenimientoDeJardines />,
  },
  {
    path: "/servicios/paisajismo-empastado",
    element: <PaisajismoEmpastado />,
  },
  {
    path: "/servicios/fumigacion",
    element: <Fumigacion />,
  },
  {
    path: "/servicios/eliminacion-de-yuyos",
    element: <EliminacionDeYuyos />,
  },
  {
    path: "/servicios/limpieza-de-terrenos",
    element: <LimpiezaDeTerrenos />,
  },
  {
    path: "/servicios/mantenimiento-de-piscinas",
    element: <MantenimientoDePiscinas />,
  },
]);
