import SaludoUsuario from "./SaludoUsuario";

function Ejercicio6() {
  return (
    <div>
      <h2>Saludos</h2>

      <SaludoUsuario mensaje="Hola" nombre="Manuel" />
      <SaludoUsuario mensaje="Bienvenido" nombre="Ana" />
      <SaludoUsuario mensaje="Buenas tardes" nombre="Carlos" />
    </div>
  );
}

export default Ejercicio6;
