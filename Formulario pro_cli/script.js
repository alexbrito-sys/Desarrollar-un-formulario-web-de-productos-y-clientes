const form = document.getElementById('mainForm');
const tableBody = document.getElementById('tableBody');
const responseBox = document.getElementById('responseMessage');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Captura de datos estructurada
    const registro = {
        nombre: document.getElementById('clientName').value,
        telefono: document.getElementById('clientPhone').value,
        email: document.getElementById('clientEmail').value,
        producto: document.getElementById('productName').value,
        categoria: document.getElementById('productCategory').value,
        cantidad: document.getElementById('productQty').value
    };

    // Crear fila dinámica
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>
            <strong>${registro.nombre}</strong><br>
            <small style="color:#777">${registro.email} | ${registro.telefono}</small>
        </td>
        <td>${registro.producto}</td>
        <td><span style="color:var(--primary-red)">[</span> ${registro.categoria} <span style="color:var(--primary-red)">]</span></td>
        <td>${registro.cantidad}</td>
        <td><button class="btn-delete" onclick="eliminarFila(this)">Borrar</button></td>
    `;

    // Agregar a la vista
    tableBody.appendChild(row);

    // Notificación Alex Tech
    responseBox.textContent = "¡Registro procesado con éxito!";
    responseBox.className = "success";
    
    form.reset();

    setTimeout(() => {
        responseBox.className = "hidden";
    }, 3000);
});

// Función de eliminación
function eliminarFila(boton) {
    if(confirm("¿Seguro que deseas eliminar este registro del sistema?")) {
        boton.closest('tr').remove();
    }
}