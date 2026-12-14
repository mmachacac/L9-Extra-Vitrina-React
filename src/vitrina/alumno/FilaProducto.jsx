// PARTE 1 — Una fila de la tabla. Las pruebas de src/pruebas/P1-tabla.test.jsx dicen exactamente qué se espera.
// Comprueben con: npm run duelo
import { useState } from "react";
import Descripcion from "./Descripcion.jsx";

export default function FilaProducto({ producto, onBorrar }) {
  // TODO 1. Un estado propio de la fila, `revisado` (useState(false)), para la casilla «Revisado».
  //         Si está marcado, la fila lleva la clase "table-success" de Bootstrap.

  const [revisado, setRevisado] = useState(false);

  return (
    <tr className={revisado ? "table-success" : ""}>
      <td>
        <strong>{producto.nombre}</strong>
        <Descripcion texto={producto.descripcion} />
      </td>
      <td>{producto.categoria_nombre}</td>
      {/* TODO 2. El precio en soles y con dos decimales: «S/ 1.50». Ojo: por la API llega como TEXTO ("1.5"). */}
      <td className="text-end">S/ {Number(producto.precio).toFixed(2)}</td>
      {/* TODO 3. Si el stock es 0, un <span className="badge text-bg-danger">Agotado</span> en lugar del 0. */}
      <td className="text-end">
        {producto.stock === 0 ? (
          <span className="badge text-bg-danger">Agotado</span>
        ) : (
          producto.stock
        )}
      </td>
      <td className="text-center">
        {/* TODO 4. Una casilla (input type="checkbox") controlada por `revisado`, con
                    aria-label={`Revisado: ${producto.nombre}`}, para que se pueda encontrar por su nombre. */}
        <input
          type="checkbox"
          className="form-check-input"
          checked={revisado}
          onChange={(e) => setRevisado(e.target.checked)}
          aria-label={`Revisado: ${producto.nombre}`}
        />            
      </td>
      <td className="text-center">
        {/* TODO 5. Que el botón llame a onBorrar con el id del producto, y que tenga
                    aria-label={`Borrar ${producto.nombre}`}: hay un «Borrar» por fila y cada uno debe distinguirse. */}
        <button
          type="button"
          className="btn btn-outline-danger btn-sm"
          onClick={() => onBorrar(producto.id)}
          aria-label={`Borrar ${producto.nombre}`}
        >
          Borrar
        </button>
      </td>
    </tr>
  );
}
