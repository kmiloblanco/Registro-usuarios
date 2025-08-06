import "../estilos/Card.css";
import Swal from "sweetalert2";

function Card({ datos, onBorrar }) {
  return (
    <div className="contenedor-grid">
      <div className="grid">
        {datos.map((persona) => (
          <div key={persona.id} className="card">
            <h3>{persona.nombre}</h3>
            <p>
              <strong>Edad:</strong> {persona.edad}
            </p>
            <p>
              <strong>Email:</strong> {persona.email}
            </p>
            <p>
              <strong>Teléfono:</strong> {persona.tel}
            </p>
            <p>
              <strong>Profesión:</strong> {persona.profesion}
            </p>
            <p>
              <strong>Dirección:</strong> {persona.direccion}
            </p>
            <p>
              <strong>País:</strong> {persona.pais}
            </p>
            <p>
              <strong>Estado Civil:</strong> {persona.estado_civil}
            </p>
            <button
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
              className="btn-eliminar"
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Card;
