function Ejercicio3(){
    function mensajeEstado(activo){
        if (activo == true){
            return <span>"activo"</span>
        } else{
            return <span> "inactivo" </span>
        }
    }
 return(
        <div>
            <h2>Estado</h2>
            <p>Usuario 1: {mensajeEstado(true)}</p>
            <p>Usuario 2: {mensajeEstado(false)}</p>
        </div>
    )
}


export default Ejercicio3