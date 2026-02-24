function Ejercicio5() {
  let productos = [
    { id: 1, nombre: "Laptop", precio: 130000, stock: 5 },
    { id: 2, nombre: "Mouse", precio: 50000, stock: 0 },
    { id: 3, nombre: "Teclado", precio: 100000, stock: 2 }
  ];

  return (
    <div>
      <h2>Productos</h2>

      {productos.map((producto) => (
        <div key={producto.id}>
          <p>Nombre: {producto.nombre}</p>
          <p>Precio: ${producto.precio}</p>
          <p>
            Estado: {producto.stock > 0 ? "Disponible" : "Agotado"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Ejercicio5;
