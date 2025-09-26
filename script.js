let idCliente = 1;

document.getElementById("formFactura").addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const email = document.getElementById("email").value.trim();
    const equipos = parseInt(document.getElementById("equipos").value);
    const dias = parseInt(document.getElementById("dias").value);
    const diasAdicionales = parseInt(document.getElementById("diasAdicionales").value);
    const opcion = document.getElementById("opcion").value;

    if (!/^[a-zA-Z\s]+$/.test(nombre)) {
        alert("El nombre solo debe contener letras.");
        return;
    }

    if (!/^\d+$/.test(telefono)) {
        alert("El teléfono solo debe contener números.");
        return;
    }

    const precioDia = 35000;
    let totalBase = equipos * dias * precioDia;
    let totalAdicional = equipos * diasAdicionales * precioDia;

    let descuentoAdicional = totalAdicional * (0.02 * diasAdicionales);
    let subtotal = totalBase + totalAdicional - descuentoAdicional;

    let mensajeExtra = "";
    if (opcion === "fuera") {
        subtotal *= 1.05;
        mensajeExtra = "Incremento del 5% por domicilio.";
    } else if (opcion === "establecimiento") {
        subtotal *= 0.95;
        mensajeExtra = "Descuento del 5% por alquiler en establecimiento.";
    }

    const resultado = `
        <p><b>ID Cliente:</b> ${idCliente}</p>
        <p><b>Nombre:</b> ${nombre}</p>
        <p><b>Teléfono:</b> ${telefono}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Equipos alquilados:</b> ${equipos}</p>
        <p><b>Días iniciales:</b> ${dias}</p>
        <p><b>Días adicionales:</b> ${diasAdicionales}</p>
        <p><b>Opción de alquiler:</b> ${opcion}</p>
        <p><b>${mensajeExtra}</b></p>
        <p><b>Total a pagar:</b> $${subtotal.toLocaleString("es-CO")}</p>
    `;

    document.getElementById("resultado").innerHTML = resultado;

    idCliente++;
});
