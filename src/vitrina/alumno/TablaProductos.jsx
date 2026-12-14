// PARTE 1 — La tabla de productos (con las clases de Bootstrap). Comprueben con: npm run duelo
import FilaProducto from "./FilaProducto.jsx";

export default function TablaProductos({ productos, onBorrar }) {
  // TODO 6. Si no hay productos, devolver <p className="alert alert-secondary">No hay productos para mostrar.</p>
  //         en lugar de la tabla.
  if (productos.length === 0) {
    return (
      <p className="alert alert-secondary">
        No hay productos para mostrar.
      </p>
    );
  }

  return (
    <table className="table table-striped table-hover align-middle">
      <thead className="table-dark">
        <tr>
          <th scope="col">Producto</th>
          <th scope="col">Categoría</th>
          <th scope="col" className="text-end">Precio</th>
          <th scope="col" className="text-end">Stock</th>
          <th scope="col" className="text-center">Revisado</th>
          <th scope="col" className="text-center">Acción</th>
        </tr>
      </thead>
      <tbody>
        {/* TODO 7. Cada FilaProducto necesita una key. ¿Cuál? Piensen qué pasa con la casilla «Revisado»
                    de una fila cuando se borra la fila de ARRIBA. (Pista: la guía del aula usa el código del artículo.) */}
        {productos.map((producto) => (
          <FilaProducto
            key={producto.id}
            producto={producto}
            onBorrar={onBorrar}
          />
        ))}
      </tbody>
    </table>
  );
}
