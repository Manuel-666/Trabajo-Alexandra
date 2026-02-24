function Ejercicio8() {
  let logueado = true;
  let rol = "admin"; // "admin" o "user"

  return (
    <div>
      <h2>Panel</h2>
      <p>
        {
          !logueado
            ? "Inicie sesión"
            : rol == "admin"
              ? "Panel Admin"
              : "Panel Usuario"
        }
      </p>
    </div>
  );
}

export default Ejercicio8;
