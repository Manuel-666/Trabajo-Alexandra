function Ejercicio9() {
  let notificaciones = ["Mensaje nuevo", "Tienes una alerta"];
  let mostrarNotificaciones = true;

  return (
    <div>
      <h2>Notificaciones</h2>

      {mostrarNotificaciones && notificaciones.length > 0 ? (
        notificaciones.map((noti, index) => (
          <p key={index}>{noti}</p>
        ))
      ) : (
        <p>No hay notificaciones</p>
      )}
    </div>
  );
}

export default Ejercicio9;
