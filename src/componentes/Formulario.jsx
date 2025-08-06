import { useState } from "react";
import "../estilos/Formulario.css";

function Formulario({ onAgregar }) {
  const [formulario, setFormulario] = useState({
    nombre: "",
    edad: "",
    email: "",
    tel: "",
    profesion: "",
    direccion: "",
    pais: "",
    estado_civil: "",
  });

  const handleChange = (e) => {
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formulario.nombre || !formulario.email) {
      alert("Porfavor completar los datos");
      return;
    }
    const personaConId = {
      ...formulario,
      id: Date.now(),
    };

    onAgregar(personaConId);
    setFormulario({
      nombre: "",
      edad: "",
      email: "",
      tel: "",
      profesion: "",
      direccion: "",
      pais: "",
      estado_civil: "",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="formulario">
      <input
        type="text"
        name="nombre"
        placeholder="Nombre"
        value={formulario.nombre}
        onChange={handleChange}
      />
      <input
        type="text"
        name="edad"
        placeholder="Edad"
        value={formulario.edad}
        onChange={handleChange}
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formulario.email}
        onChange={handleChange}
      />
      <input
        type="tel"
        name="tel"
        placeholder="Telefono"
        value={formulario.tel}
        onChange={handleChange}
      />
      <input
        type="text"
        name="profesion"
        placeholder="Profesion"
        value={formulario.profesion}
        onChange={handleChange}
      />
      <input
        type="text"
        name="direccion"
        placeholder="Direccion"
        value={formulario.direccion}
        onChange={handleChange}
      />
      <input
        type="text"
        name="pais"
        placeholder="Pais"
        value={formulario.pais}
        onChange={handleChange}
      />
      <select
        name="estado_civil"
        value={formulario.estado_civil}
        onChange={handleChange}
        className="form-input"
        required
      >
        <option value="" disabled hidden>
          Selecciona estado civil
        </option>
        <option value="soltero">Soltero</option>
        <option value="casado">Casado</option>
        <option value="divorciado">Divorciado</option>
        <option value="viudo">Viudo</option>
      </select>
      <button className="SaveButton" type="submit">
        Guardar
      </button>
    </form>
  );
}

export default Formulario;
