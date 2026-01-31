function reservarServicio() {
    alert("📅 Reserva realizada. GabCell se comunicará contigo.");
}

function mostrarPromo() {
    alert("🔥 PROMOCIÓN 🔥\nDiagnóstico GRATIS por tiempo limitado.");
}

function irContacto() {
    document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
}

function servicio(tipo) {
    alert("Has seleccionado el servicio de: " + tipo);
}

document.getElementById("formContacto").addEventListener("submit", function(e){
    e.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let correo = document.getElementById("correo").value.trim();
    let mensaje = document.getElementById("mensaje").value.trim();
    let valido = true;

    errorNombre.textContent = "";
    errorCorreo.textContent = "";
    errorMensaje.textContent = "";

    if(nombre === ""){
        errorNombre.textContent = "Ingrese su nombre";
        valido = false;
    }
    if(correo === ""){
        errorCorreo.textContent = "Ingrese su correo";
        valido = false;
    }
    if(mensaje === ""){
        errorMensaje.textContent = "Ingrese un mensaje";
        valido = false;
    }

    if(valido){
        alert("Mensaje enviado correctamente ✅");
        this.reset();
    }
});