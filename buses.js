let puestoSeleccionado = null;


function Puestos(event){
    event.preventDefault();
    puestoSeleccionado = event.submitter.value;
    console.log("Seleccionaste el puesto:", puestoSeleccionado);
}


function Aceptar(){
    let nombre = document.getElementById("nom").value;
    if(!puestoSeleccionado){
        alert("Selecciona un asiento primero");
        return;
    }


    let boton = document.getElementById("asiento" + puestoSeleccionado);
    boton.style.backgroundColor = "red";
    boton.innerText = nombre;

    let usuario = {
        nombre: nombre,
        puesto: puestoSeleccionado
    };

    let datos = JSON.parse(localStorage.getItem("usuarios")) || [];
    datos.push(usuario);
    localStorage.setItem("usuarios", JSON.stringify(datos));
    console.log("Guardado:", usuario);
}


window.onload = function(){
    let datos = JSON.parse(localStorage.getItem("usuarios")) || [];
    datos.forEach((usuario) => {
        let boton = document.getElementById("asiento" + usuario.puesto);
        boton.style.backgroundColor = "red";
        boton.innerText = usuario.nombre;

    });

}