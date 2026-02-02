
const IVA = 1.21; 
const productos = [ 
    { id: 1, nombre: "New Era 59Fifty Banfield", precio: 130000 },
    { id: 2, nombre: "New Era 9Forty NY Yankees", precio: 100000 },
    { id: 3, nombre: "New Era Trucker LA Dodgers", precio: 90000 },
    { id: 4, nombre: "Gorra Visera Plana Genérica", precio: 65000 }
];
let carrito = []; 

// FUNCIONES

// (Muestra datos)
function mostrarCatalogo() {
    let mensaje = "Catálogo de Gorras:\n";
    // FOR
    for (let i = 0; i < productos.length; i++) {
        mensaje += `${productos[i].id}. ${productos[i].nombre} - $${productos[i].precio}\n`;
    }
    return mensaje;
}

// LOgica de busqueda
function buscarProducto(id) {
    // busca en el array el producto que coincida con el ID
    return productos.find(producto => producto.id === parseInt(id));
}

// Calculo
function calcularPrecioFinal(precio) {
    return precio * IVA;
}

// FUNCION PRINCIPAL
function iniciarSimulador() {
    let continuar = true;

    // Alert
    alert("¡Bienvenido a CapStore! Precios SIN IVA.");
    console.log("--- Inicio de sesión de compra ---"); //Uso de Consola

    // WHILE
    while (continuar) {
        
        // Prompt
        let seleccion = prompt(mostrarCatalogo() + "\nIngresa el ID de la gorra que deseas comprar:");

        // Algoritmo condicional If/Else
        if (seleccion !== null && seleccion !== "") {
            let productoElegido = buscarProducto(seleccion);

            if (productoElegido) {
                //  Confirm
                let confirmacion = confirm(`Elegiste: ${productoElegido.nombre}\nPrecio: $${productoElegido.precio}\n¿Confirmar agregado?`);

                if (confirmacion) {
                    carrito.push(productoElegido);
                    alert("Producto agregado. Revisa la consola para ver el seguimiento.");
                    console.log(`[CARRITO] Agregado: ${productoElegido.nombre} - Precio base: $${productoElegido.precio}`);
                }
            } else {
                alert("Error: ID no válido.");
                console.warn("[ERROR] Usuario ingresó un ID inexistente.");
            }
        } else {
            // Manejo si el usuario cancela el prompt
            continuar = false; 
        }

        if (continuar) {
            continuar = confirm("¿Deseas seguir comprando?");
        }
    }

    finalizarCompra();
}


function finalizarCompra() {
    if (carrito.length > 0) {
        let total = 0;
        console.log("\n--- RESUMEN FINAL ---");
        
        
       for (let i = 0; i < carrito.length; i++) {
            let prod = carrito[i];
            total += prod.precio;
            
            console.log(`Item ${i + 1}: ${prod.nombre} | $${prod.precio}`);
        }
       
        let totalConImpuestos = calcularPrecioFinal(total);

        
        let mensajeFinal = `Has comprado ${carrito.length} productos.\n`;
        mensajeFinal += `Total Base: $${total}\n`;
        mensajeFinal += `Total con IVA (21%): $${totalConImpuestos.toFixed(2)}`;

        alert(mensajeFinal);
        console.log(`TOTAL A PAGAR: $${totalConImpuestos.toFixed(2)}`);
        console.log("--- Fin de la operación ---");
    } else {
        console.log("El usuario salió sin comprar.");
    }
}