function Ejercicio2(){
    function calcularEdad(añoNacimiento){
        let añoActual = 2026
        return añoActual - añoNacimiento
    }

    return(
        <div>
            <h2>Edades</h2>
            <p>Persona 1: {calcularEdad(2006)} años</p>
            <p>Persona 2: {calcularEdad(2000)} años</p>
            <p>Persona 3: {calcularEdad(2010)} años</p>
        </div>
    )
}


export default Ejercicio2