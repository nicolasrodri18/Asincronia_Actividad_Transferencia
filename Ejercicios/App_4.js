const {
    validarStock,
    calcularCosto,
    generarRecomendaciones,
    enviarFactura
} = require('../Modulos/procesarPedido');

const pedido = {
    id: 501,
    cliente: "Juan Perez",
    productoId: "LAPTOP-X",
    cantidad: 2,           // Cambiar a > 100 para probar fallo de stock
    precioUnitario: 1500,
    categoria: "Tecnología"
};

async function procesarPedido() {
    console.log("=== INICIANDO PROCESO DE PEDIDO ===");
    console.log(`Cliente: ${pedido.cliente} | Producto: ${pedido.productoId}`);

    const inicio = Date.now();
    let costoFinal = 0;

    // 1. Iniciamos el proceso OPCIONAL en paralelo (No usamos await aquí para no bloquear)
    // Guardamos la promesa para verificarla al final si queremos, o simplemente dejamos que corra.
    const promesaRecomendaciones = generarRecomendaciones(pedido)
        .catch(err => console.error("Error en recomendaciones (ignorado):", err));

    try {
        // 2. PASOS OBLIGATORIOS (Secuenciales)

        // Paso A: Validar Stock
        await validarStock(pedido);

        // Paso B: Calcular Costos (solo si hay stock)
        costoFinal = await calcularCosto(pedido);

        // Paso C: Enviar Factura (solo si costeo fue exitoso)
        await enviarFactura({ cliente: pedido.cliente, total: costoFinal });

        console.log(">> EL PROCESO PRINCIPAL (CRÍTICO) HA COMPLETADO CON ÉXITO.");

    } catch (error) {
        console.error("!!! EL PEDIDO FUE CANCELADO !!!");
        console.error("Razón:", error);
        // Si hay error en pasos obligatorios, el proceso se detiene.
    }

    // Esperamos a que terminen los opcionales solo para mostrar el log completo antes de cerrar el script.
    // En una API real, podríamos responder al cliente antes de que esto termine.
    console.log("... Esperando finalización de tareas en segundo plano ...");
    await promesaRecomendaciones;

    const fin = Date.now();
    console.log(`\nTiempo total de ejecución: ${((fin - inicio) / 1000).toFixed(2)} segundos`);
}

procesarPedido();
