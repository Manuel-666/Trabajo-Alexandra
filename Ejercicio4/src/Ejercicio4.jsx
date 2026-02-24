function Ejercicio4(){
    
    let productos = [
        {id: 1, nombre: "Laptop", precio: 1300000},
        {id: 1, nombre: "Mouse", precio: 50000},
        {id: 1, nombre: "Teclado", precio: 100000},
    ];

    return (
        <div>
            <h2>Producto</h2>

            {productos.map((producto)=>(
                <div key={producto.id}>
                    <p>Nombre: {producto.nombre}</p>
                    <p>precio: {producto.precio}</p>
                </div>
            ))}
        </div>
    )
}


export default Ejercicio4