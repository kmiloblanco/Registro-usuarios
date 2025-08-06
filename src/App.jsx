import { useState } from "react";
import Formulario from "./componentes/Formulario";
import Card from "./componentes/Card";
import Tabla from "./componentes/Tabla";
import data from "./data/data.json";
import "./App.css";

function App() {
  const [usuariosCreados, setUsuariosCreados] = useState(() => {
    const guardados = localStorage.getItem("personas");
    return guardados ? JSON.parse(guardados) : [];
  });

  const [busqueda, setBusqueda] = useState("");
  const [vista, setVista] = useState("card");
  const [orden, setOrden] = useState("nombre-asc");
  const [idsEliminadosData, setIdsEliminadosData] = useState([]);

  const dataConId = data.map((persona, index) => ({
    ...persona,
    id: persona.id ?? `data-${index}`,
  }));

  const datosTotales = [
    ...usuariosCreados,
    ...dataConId.filter((persona) => !idsEliminadosData.includes(persona.id)),
  ];

  const agregarPersona = (persona) => {
    const nuevaPersona = {
      ...persona,
      id: Date.now(),
      fechaIngreso: new Date().toISOString(),
    };
    const nuevosDatos = [...usuariosCreados, nuevaPersona];
    setUsuariosCreados(nuevosDatos);
    localStorage.setItem("personas", JSON.stringify(nuevosDatos));
  };

  const borrarPersona = (id) => {
    const existeEnCreados = usuariosCreados.some((p) => p.id === id);

    if (existeEnCreados) {
      const nuevosUsuarios = usuariosCreados.filter((p) => p.id !== id);
      setUsuariosCreados(nuevosUsuarios);
      localStorage.setItem("personas", JSON.stringify(nuevosUsuarios));
    } else {
      setIdsEliminadosData((prev) => [...prev, id]);
    }
  };

  const datosFiltrados = datosTotales.filter((persona) =>
    persona.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const datosOrdenados = [...datosFiltrados].sort((a, b) => {
    switch (orden) {
      case "nombre-asc":
        return a.nombre.localeCompare(b.nombre);
      case "nombre-desc":
        return b.nombre.localeCompare(a.nombre);
      case "edad-asc":
        return a.edad - b.edad;
      case "edad-desc":
        return b.edad - a.edad;
      case "ingreso-reciente":
        return new Date(b.fechaIngreso) - new Date(a.fechaIngreso);
      case "ingreso-antiguo":
        return new Date(b.fechaIngreso) - new Date(a.fechaIngreso);
      default:
        return 0;
    }
  });

  return (
    <div className="contenedor-app">
      <div>
        <h1 style={{ color: "white", textAlign: "center" }}>
          Registro de Personas
        </h1>
        <Formulario onAgregar={agregarPersona} />
      </div>

      <div style={{ flex: 1 }}>
        <input
          type="text"
          placeholder="Buscar nombre..."
          className="input-busqueda"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <select
          className="select-vista"
          onChange={(e) => setVista(e.target.value)}
          value={vista}
        >
          <option value="card">Vista en Tarjetas</option>
          <option value="tabla">Vista en Tabla</option>
        </select>

        <select
          className="select-orden"
          onChange={(e) => setOrden(e.target.value)}
          value={orden}
        >
          <option value="nombre-asc">Nombre (A-Z)</option>
          <option value="nombre-desc">Nombre (Z-A)</option>
          <option value="edad-asc">Edad (menor a mayor)</option>
          <option value="edad-desc">Edad (mayor a menor)</option>
          <option value="ingreso-reciente">ingreso(mas reciente)</option>
          <option value="ingreso antiguo">ingreso(mas antiguo)</option>
        </select>

        {datosOrdenados.length > 0 ? (
          vista === "card" ? (
            <Card datos={datosOrdenados} onBorrar={borrarPersona} />
          ) : (
            <Tabla datos={datosOrdenados} onBorrar={borrarPersona} />
          )
        ) : (
          <p style={{ color: "white", marginTop: "20px" }}>
            No hay personas registradas o no se encontraron coincidencias.
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
