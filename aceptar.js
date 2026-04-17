let puestoSeleccionado =null;


function puesto(event){
    event.preventdefault();
    puestoSeleccionado = event.submitter.value;
    console.log("selecionaste el puesto:",puestoSeleccionado);
}

function Aceptar(){
    let nombre =document.getElementById("nom").value;
    if(!puestoseleccionado){
        alert("selecciona un asiento primero");
        return;
    }
}

   let boton = document.getElementById("asiento"+ puestoseleccionado);
   boton.style.backgroundColor = "red",
   boton.innerText = nombre;

   let usuario ={
    
   }