// PARTE 2 — La vitrina: el estado de la lista, borrar y buscar. Las pruebas están en src/pruebas/P2-estado.test.jsx.
// Comprueben con: npm run duelo
import { useState } from "react";
import TablaProductos from "./TablaProductos.jsx";

export default function Vitrina({ productosIniciales }) {
  const [productos, setProductos] = useState(productosIniciales);
  // TODO 8. Otro estado, `texto`, para el buscador (useState("")).
  const [texto, setTexto] = useState("");

  function borrar(id) {
    // TODO 9. Quitar el producto con ese id. Reglas de React: el estado NO se modifica en su lugar
    //         (nada de splice ni push sobre `productos`); se crea un arreglo nuevo y se pasa a setProductos.
    //         Es lo mismo que hace la guía del aula con filter y setState.
    setProductos((anteriores) =>
      anteriores.filter((producto) => producto.id !== id)
    );
  } 

  // TODO 10. `visibles`: los productos cuyo nombre O descripción contienen el texto buscado,
  //          SIN distinguir mayúsculas (como el ?q= de la API de la semana 8).
  const visibles = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(texto.toLowerCase()) ||
    producto.descripcion.toLowerCase().includes(texto.toLowerCase())
  );

  return (
    <section aria-labelledby="titulo-vitrina">
      <h2 id="titulo-vitrina" className="h4">Vitrina</h2>
      {/* TODO 11. El buscador: <label htmlFor="buscar">Buscar</label> y un <input id="buscar" type="search">
                   controlado por `texto` (value y onChange). Clases de Bootstrap: form-label y form-control. */}
      <div className="mb-3">
        <label htmlFor="buscar" className="form-label">
          Buscar
        </label>
        <input
          id="buscar"
          type="search"
          className="form-control"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
      </div>
      {/* TODO 12. El contador: <p role="status">Mostrando {visibles.length} de {productos.length} productos</p> */}
      <p role="status">
        Mostrando {visibles.length} de {productos.length} productos
      </p>
      <TablaProductos productos={visibles} onBorrar={borrar} />
    </section>
  );
}
