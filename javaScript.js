// Declarar variables globales
const d = document;
let clienteInput = d.querySelector(".cliente");
let productoInput = d.querySelector(".producto"); 
let precioInput = d.querySelector(".precio");
let imagenInput = d.querySelector(".imagen");
let descripcionInput = d.querySelector(".descripcion");
let btnGuardar = d.querySelector(".btn-guardar");
let btnActualizar = d.querySelector(".btn-actualizar");
let tabla = d.querySelector(".table > tbody");
let searchInput = d.querySelector("#searchInput");

const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
      confirmButton: "btn btn-success",
      cancelButton: "btn btn-danger"
    },
    buttonsStyling: false
  });

// Agregar evento click al botón guardar
btnGuardar.addEventListener("click", () => {
    let datos = validarDatos(); 
    if (datos) {
        if (!validarFormulario()) {
            guardarDatos(datos); 
            Swal.fire({
                title: "¡Pedido Exitoso!",
                text: "Los datos han sido registrados correctamente.",
                icon: "success"
            });
            borrarTabla();
            mostrarDatos();
        }
    } else {
        Swal.fire({
            title: "Error",
            text: "Por favor verifica los datos ingresados.",
            icon: "error"
        });
    }
});

// Función para validar los campos del formulario
function validarDatos() {
    if (clienteInput.value === "" || productoInput.value === "" || precioInput.value === "" || imagenInput.value === "" || descripcionInput.value === "") {
        return false; 
    } else {
        let datosForm = {
            cliente: clienteInput.value,
            producto: productoInput.value,
            precio: precioInput.value,
            imagen: imagenInput.value,
            descripcion: descripcionInput.value
        };
        
        clienteInput.value = "";
        productoInput.value = "";
        precioInput.value = "";
        imagenInput.value = "";
        descripcionInput.value = "";
        
        return datosForm;
    }
}

// Función para guardar datos en localStorage
const listadoPedidos = "pedidos";
function guardarDatos(datos) {
    let pedidos = JSON.parse(localStorage.getItem(listadoPedidos)) || [];
    pedidos.push(datos);
    localStorage.setItem(listadoPedidos, JSON.stringify(pedidos));
}

// Función para extraer los datos guardados del localStorage
function mostrarDatos(pedidos = []) {
    pedidos = pedidos.length > 0 ? pedidos : JSON.parse(localStorage.getItem(listadoPedidos)) || [];

    pedidos.forEach((p, i) => {
        let fila = d.createElement("tr");
        fila.innerHTML = `
            <td> ${i+1} </td>
            <td> ${p.cliente} </td>
            <td> ${p.producto} </td>
            <td> ${p.precio} </td>
            <td> <img src="${p.imagen}" width="40%"> </td>
            <td> ${p.descripcion} </td>
            <td>
                <span onclick="actualizarPedido(${i})" class="btn-editar btn btn-warning"> 📑 </span>
                <span onclick="eliminarPedido(${i})" class="btn-eliminar btn btn-danger"> ⨉ </span>
            </td>
        `;
        tabla.appendChild(fila);
    });
}

// Función para borrar los datos de la tabla
function borrarTabla() {
    let filas = d.querySelectorAll(".table tbody tr");
    filas.forEach(f => f.remove());
}

// Función para eliminar un pedido
function eliminarPedido(pos) {
    let pedidos = JSON.parse(localStorage.getItem(listadoPedidos)) || [];
    if (confirm("¿Deseas eliminar el pedido seleccionado?")) {
        pedidos.splice(pos, 1);
        Swal.fire({
            title: "Datos eliminados con éxito",
            text: "Se ha eliminado el pedido",
            icon: "success"
        });
        localStorage.setItem(listadoPedidos, JSON.stringify(pedidos));
        borrarTabla();
        mostrarDatos(pedidos);
    }
}

// Función para actualizar un pedido
function actualizarPedido(pos) {
    let pedidos = JSON.parse(localStorage.getItem(listadoPedidos)) || [];
    clienteInput.value = pedidos[pos].cliente;
    productoInput.value = pedidos[pos].producto;
    precioInput.value = pedidos[pos].precio;
    descripcionInput.value = pedidos[pos].descripcion;

    // Mostrar el botón de actualizar y ocultar el de guardar
    btnActualizar.classList.remove("d-none");
    btnGuardar.classList.add("d-none");

    // Agregar evento para actualizar
    btnActualizar.addEventListener("click", function() {
        pedidos[pos].cliente = clienteInput.value;
        pedidos[pos].producto = productoInput.value;
        pedidos[pos].precio = precioInput.value;
        pedidos[pos].descripcion = descripcionInput.value;
        
        localStorage.setItem(listadoPedidos, JSON.stringify(pedidos));
        swalWithBootstrapButtons.fire({
            title: "Actualizado!",
            text: "Tus datos han sido actualizados.",
            icon: "success"
        });

        clienteInput.value = "";
        productoInput.value = "";
        precioInput.value = "";
        imagenInput.value = "";
        descripcionInput.value = "";

        btnActualizar.classList.add("d-none");
        btnGuardar.classList.remove("d-none");
        borrarTabla();
        mostrarDatos(pedidos);
    });
}

// Mostrar los datos del localStorage al recargar
d.addEventListener("DOMContentLoaded", function () {
    borrarTabla();
    mostrarDatos();
});


searchInput.addEventListener("keyup", () => {
    filtrar(searchInput.value);
});

function filtrar(filtro) {
    let pedidos = JSON.parse(localStorage.getItem(listadoPedidos)) || [];
    let nombreFiltrado = pedidos.filter(pedido => 
        pedido.cliente.toLowerCase().includes(filtro.toLowerCase())
    );
    borrarTabla();
    mostrarDatos(nombreFiltrado);
}

function validarFormulario() {
    let pedidos = JSON.parse(localStorage.getItem(listadoPedidos)) || [];
    let existe = pedidos.some(pedido => pedido.cliente.toLowerCase() === clienteInput.value.toLowerCase());

    if (existe) {
       
    }
    return existe;
}


