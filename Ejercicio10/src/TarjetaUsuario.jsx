function TarjetaUsuario({ id, nombre, edad, activo, puedeVer }) {
  return (
    <div>
      <p>ID: {id}</p>
      <p>Nombre: {nombre ? nombre : "Sin nombre"}</p>
      <p>Edad: {edad}</p>
      <p>Activo: {activo ? "Sí" : "No"}</p>

      {puedeVer && <button>Ver detalle</button>}
    </div>
  );
}
    
export default TarjetaUsuario;
