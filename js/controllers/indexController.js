// Importamos las funciones desde nuestro archivo de servicios
import { getProducts, createProduct, deleteProduct, getProduct, updateProduct } from "../services/productoServices.js";

// Capturamos los elementos del DOM (HTML)
const tblProducts = document.getElementById("tblProducts"); 
const idProduct = document.getElementById("idProduct"); 
const txtSolicitante = document.getElementById("txtSolicitante"); 
const txtEstado = document.getElementById("txtEstado"); 
const txtFecha = document.getElementById("txtFecha"); 
const selEquipo = document.getElementById("selEquipo"); 
const btnAddProduct = document.getElementById("btnAddProduct"); 
const btnCancel = document.getElementById("btnCancel"); 
const frmAddProducts = document.getElementById("frmAddProducts"); 

// Función principal para cargar la tabla
async function loadProducts() {
    try {
        const products = await getProducts(); 
        tblProducts.innerHTML = ""; // Limpiamos la tabla antes de llenarla

        // Recorremos el arreglo de productos y creamos una fila por cada uno
        products.forEach((product) => {
            tblProducts.innerHTML += `
            <tr>
                <td>${product.id}</td>
                <td>${product.solicitante}</td>       <!-- Inicial mayúscula -->
                <td>${product.estado}</td>      <!-- Inicial mayúscula -->
                <td>${product.fechaPrestamo}</td>        <!-- Minúscula (así está en tu API) -->
                <td>${product.equipo}</td>   <!-- Inicial mayúscula y plural -->
                <td>
                    <button class="btn btn-warning btn-sm" onclick="AddProductData(${product.id})">Editar</button>
                    <button class="btn btn-danger btn-sm" onclick="removeProduct(${product.id})">Eliminar</button>
                </td>
            </tr>
            `;
        });
    } catch (error) {
        alert("No se pudo cargar el inventario: " + error);        
    }
}

// Evento que se dispara al cargar la página completa
document.addEventListener("DOMContentLoaded", async function() {
    await loadProducts(); // Cargamos los datos al iniciar
});

// Evento para el envío del formulario (Crear o Actualizar)
frmAddProducts.addEventListener("submit", async function (event) {
    event.preventDefault(); // Evita que la página se recargue

    // Capturamos los valores y quitamos espacios en blanco con trim()
    const id = idProduct.value.trim();
    const solicitante = txtSolicitante.value.trim();
    const estado = txtEstado.value.trim();
    const fechaPrestamo = txtFecha.value.trim();
    const equipo = selEquipo.value.trim();

    // Validación básica
    if (solicitante === '' || estado === '' || fechaPrestamo === '' || equipo === '') {
        alert('Todos los campos son obligatorios');
        return; 
    }

    // Creamos el objeto. IMPORTANTE: Las propiedades (nombre, precio, etc.) 
    // deben coincidir EXACTAMENTE con las columnas que configuraste en Retool.
        const product = {
            solicitante: solicitante,
            estado: estado,
            fechaPrestamo: fechaPrestamo,
            equipo: equipo
        };

    try {
        if (id !== "") {
            // Si el input oculto tiene un ID, significa que estamos EDITANDO
            await updateProduct(id, product);
            alert("Se ha actualizado el producto correctamente");
        } else {
            // Si el input oculto está vacío, significa que estamos CREANDO
            await createProduct(product);
            alert('Producto guardado correctamente');
        }

        resetForm(); // Limpiamos el formulario
        await loadProducts(); // Recargamos la tabla para ver los cambios

    } catch (error) {
        alert('Ocurrió un error: ' + error);
    }
});

// Función para reiniciar el formulario a su estado original
function resetForm() {
    frmAddProducts.reset(); 
    idProduct.value = "";    
    btnAddProduct.textContent = "Guardar Producto"; 
    btnCancel.classList.add("d-none"); // Volvemos a ocultar el botón de cancelar
}

// Evento para el botón Cancelar
btnCancel.addEventListener("click", function(event) {
    event.preventDefault();
    resetForm();
});

// Función para eliminar (requiere confirmación)
async function removeProduct(id) {
    const confirmDelete = confirm('¿Deseas eliminar este producto del inventario?');

    if (!confirmDelete) return; // Si cancela, no hacemos nada

    try {
        await deleteProduct(id);
        alert('Producto eliminado correctamente');
        resetForm(); 
        await loadProducts(); 
    } catch (error) {
        alert('No se pudo eliminar el producto');
    }
}

// Función para cargar los datos en el formulario cuando se hace clic en "Editar"
async function AddProductData(id) {
    try {
        // Buscamos los datos específicos de este ID
        const product = await getProduct(id);

        // Llenamos los inputs con la información que vino de la API
        idProduct.value = product.id;
        txtSolicitante.value = product.solicitante;
        txtEstado.value = product.estado;
        txtFecha.value = product.fechaPrestamo;
        selEquipo.value = product.equipo;

        // Cambiamos la interfaz para indicar que estamos editando
        btnAddProduct.textContent = "Actualizar Producto";
        btnCancel.classList.remove("d-none"); 
    } catch (error) {
        alert("No se pudo cargar los datos del producto: " + error);
    }
}    

// Como estamos usando "type='module'", las funciones no son globales.
// Para que los botones en el HTML (onclick="...") puedan ver estas funciones,
// necesitamos anclarlas al objeto global 'window'.
window.removeProduct = removeProduct;
window.AddProductData = AddProductData;