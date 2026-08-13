// URL de tu API en Retool. ¡Cámbiala por la tuya!
const API_URL = "https://retoolapi.dev/a1suEo/data"; 

// [READ - Leer todos los datos]
export async function getProducts() {
    try {
        const answer = await fetch(API_URL); // Por defecto fetch hace un GET
        if (!answer.ok) throw new Error("Error al obtener productos");
        
        const products = await answer.json(); 
        return products; 
    } catch (error) {
        console.error("Error en getProducts:", error);
        throw error;
    }
}

// [CREATE - Crear un nuevo registro]
export async function createProduct(product) {
    try {
        // Para crear, usamos el método POST y enviamos los datos en el 'body'
        const answer = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json" // Indicamos que enviamos un JSON
            },
            body: JSON.stringify(product) // Convertimos el objeto JS a cadena JSON
        });

        if (!answer.ok) throw new Error("Error al crear el producto");
        
        const newProduct = await answer.json();
        return newProduct;
    } catch (error) {
        console.error("Error en createProduct:", error);
        throw error;
    }
}

// [DELETE - Eliminar un registro por su ID]
export async function deleteProduct(id) {
    try {
        // Se añade el ID a la URL (ej. .../productos/5)
        const answer = await fetch(`${API_URL}/${id}`, {
            method: "DELETE" // Método para borrar
        });

        if (!answer.ok) throw new Error("Error al eliminar el producto");
        return true; 
    } catch (error) {
        console.error('Error en deleteProduct:', error);
        throw error;
    }
}

// [READ SINGLE - Obtener un solo producto para editarlo]
export async function getProduct(id) {
    try {
        const answer = await fetch(`${API_URL}/${id}`);
        if (!answer.ok) throw new Error("Error al obtener el producto");
        
        const product = await answer.json();
        return product;
    } catch (error) {
        console.error("Error en getProduct:", error);
        throw error;
    }
}

// [UPDATE - Actualizar un registro existente]
export async function updateProduct(id, product) {
    try {
        // Se usa PUT para actualizar. Requiere el ID en la URL y los nuevos datos en el body
        const answer = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        if (!answer.ok) throw new Error("Error al actualizar producto");
        
        const updatedProduct = await answer.json();
        return updatedProduct;
    } catch (error) {
        console.error("Error en updateProduct:", error);
        throw error;
    }
}