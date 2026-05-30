const USER_VALIDO = "admin";
const PIN_VALIDO = "1234";

let usuarioIngresado;
let pinIngresado;
let intentos = 0;
let accesoPermitido = false;

do {
    usuarioIngresado = prompt("Ingrese su nombre de usuario:");
    pinIngresado = prompt("Ingrese su PIN:");

    intentos++;

    if (usuarioIngresado == USER_VALIDO && pinIngresado == PIN_VALIDO) {
        alert("Bienvenido al Mini Sistema de Gestión");
        console.log("Usuario autenticado correctamente.");
        accesoPermitido = true;
        break;
    } else {
        alert("Usuario o PIN incorrecto. Intento " + intentos + " de 3");
        console.log("Intento de acceso fallido N° " + intentos);
    }

} while (intentos < 3);

if (accesoPermitido == false) {
    alert("Acceso denegado. Superó los 3 intentos permitidos.");
    console.log("El sistema fue bloqueado por intentos fallidos.");
}
if (accesoPermitido == true) {

    let opcion = "";

    while (opcion != "3" && opcion != "ESC") {

        opcion = prompt(
            "MENÚ PRINCIPAL\n\n" +
            "1 - Asignar turnos / inscripciones\n" +
            "2 - Calculadora de cuotas\n" +
            "3 - Salir\n\n" +
            "Ingrese una opción:"
        );

        switch (opcion) {

            case "1":

              let cantidadTurnos = parseInt(prompt("¿Cuántos turnos desea registrar?"));

                for (let i = 1; i <= cantidadTurnos; i++) {

               let nombrePersona = prompt("Ingrese el nombre de la persona para el turno N° " + i);

        if (nombrePersona == "") {
            alert("No se registró el turno porque el nombre está vacío.");
            console.log("Turno N° " + i + " omitido por nombre vacío.");
            continue;
        }

        alert("Turno N° " + i + " asignado a " + nombrePersona);
        console.log("Turno N° " + i + " asignado a " + nombrePersona);

    }

    break;

            case "2":

    let montoBase = parseFloat(prompt("Ingrese el monto base a abonar:"));
    let edad = parseInt(prompt("Ingrese la edad de la persona:"));
    let metodoPago = prompt("Ingrese el método de pago (efectivo o tarjeta):");

    let montoFinal;

    if (edad < 18 || edad > 65) {

        montoFinal = montoBase - (montoBase * 0.20);

        alert("Se aplicó un descuento del 20% por edad.\nMonto final: $" + montoFinal);

        console.log("Descuento del 20% por edad. Monto final: $" + montoFinal);

    } else if (metodoPago == "efectivo" && edad >= 18 && edad <= 65) {

        montoFinal = montoBase - (montoBase * 0.10);

        alert("Se aplicó un descuento del 10% por pago en efectivo.\nMonto final: $" + montoFinal);

        console.log("Descuento del 10% por efectivo. Monto final: $" + montoFinal);

    } else if (metodoPago == "tarjeta") {

        montoFinal = montoBase + (montoBase * 0.05);

        alert("Se aplicó un recargo del 5% por pago con tarjeta.\nMonto final: $" + montoFinal);

        console.log("Recargo del 5% por tarjeta. Monto final: $" + montoFinal);

    }

    break;

            case "3":
                alert("Saliendo del sistema...");
                console.log("El usuario salió del sistema.");
                break;

            case "ESC":
                alert("Saliendo del sistema...");
                console.log("El usuario salió escribiendo ESC.");
                break;

            default:
                alert("Opción no válida.");
                console.log("El usuario ingresó una opción no válida.");
                break;
        }
    }
}