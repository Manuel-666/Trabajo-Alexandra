import TarjetaUsuario from "./TarjetaUsuario";

function Ejercicio10() {
  let usuarios = [
    { id: 1, nombre: "Manuel", edad: 20, activo: true },
    { id: 2, nombre: "", edad: 17, activo: true },
    { id: 3, nombre: "Ana", edad: 25, activo: false }
  ];

  function puedeVerDetalle(usuario) {
    if (usuario.activo == true && usuario.edad >= 18) {
      return true;
    } else {
      return false;
    }
  }

  return (
    <div>
      <h2>Usuarios</h2>

      {usuarios.map((usuario) => (
        <TarjetaUsuario
          key={usuario.id}
          id={usuario.id}
          nombre={usuario.nombre}
          edad={usuario.edad}
          activo={usuario.activo}
          puedeVer={puedeVerDetalle(usuario)}
        />
      ))}
    </div>
  );
}

export default Ejercicio10;
