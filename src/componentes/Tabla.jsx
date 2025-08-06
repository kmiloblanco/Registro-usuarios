import "../estilos/Tabla.css";
import Swal from "sweetalert2";

function Tabla({ datos, onBorrar }) {
  return (
    <div className="contenedor-tabla">
      <table className="tabla-personas">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Edad</th>
            <th>Email</th>
            <th>Teléfono</th>
            <th>Profesión</th>
            <th>Dirección</th>
            <th>País</th>
            <th>Estado Civil</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((persona) => (
            <tr key={persona.id}>
              <td>{persona.nombre}</td>
              <td>{persona.edad}</td>
              <td>{persona.email}</td>
              <td>{persona.tel}</td>
              <td>{persona.profesion}</td>
              <td>{persona.direccion}</td>
              <td>{persona.pais}</td>
              <td>{persona.estado_civil}</td>
              <td>
                <button
                  className="btn-eliminar"
                  onClick={() => {
                    Swal.fire({
                      title: "¿Estás seguro?",
                      text: "¡Esta acción no se puede deshacer!",
                      icon: "warning",
                      showCancelButton: true,
                      confirmButtonColor: "#3085d6",
                      cancelButtonColor: "#d33",
                      confirmButtonText: "Sí, eliminar",
                      cancelButtonText: "Cancelar",
                    }).then((result) => {
                      if (result.isConfirmed) {
                        onBorrar(persona.id);
                        Swal.fire(
                          "¡Eliminado!",
                          "El usuario ha sido eliminado.",
                          "success"
                        );
                      }
                    });
                  }}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Tabla;
