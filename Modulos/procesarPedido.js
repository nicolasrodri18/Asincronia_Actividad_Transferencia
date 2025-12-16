/**
 * Módulo de procesamiento de pedidos.
 */

// 1. Validar Stock (Obligatorio)
const validarStock = ({ productoId, cantidad }) => {
    return new Promise((resolve, reject) => {
        console.log(`[Stock] Verificando producto ${productoId}...`);
        setTimeout(() => {
            if (cantidad > 100) {
                reject(`Stock insuficiente para el producto ${productoId}.`);
            } else {
                console.log(`[Stock] Producto ${productoId} disponible.`);
                resolve(true); // Stock OK
            }
        }, 1000);
    });
};

// 2. Calcular Costos (Obligatorio)
const calcularCosto = ({ precioUnitario, cantidad }) => {
    return new Promise((resolve) => {
        console.log(`[Costo] Calculando costo final...`);
        setTimeout(() => {
            const total = precioUnitario * cantidad;
            console.log(`[Costo] Total calculado: $${total}`);
            resolve(total);
        }, 1000);
    });
};

// 3. Recomendaciones (Opcional - Lento)
const generarRecomendaciones = ({ categoria }) => {
    return new Promise((resolve) => {
        console.log(`[Recomendación] Buscando productos relacionados en ${categoria}... (Proceso en segundo plano)`);
        setTimeout(() => {
            const recomendados = ["Producto A", "Producto B", "Producto C"];
            console.log(`[Recomendación] Se generaron recomendaciones: ${recomendados.join(", ")}`);
            resolve(recomendados);
        }, 3000); // Tarda más que los procesos críticos
    });
};

// 4. Factura (Obligatorio - Depende de los anteriores)
const enviarFactura = ({ cliente, total }) => {
    return new Promise((resolve) => {
        console.log(`[Factura] Generando factura electrónica para ${cliente}...`);
        setTimeout(() => {
            console.log(`[Factura] Factura enviada por $${total} a ${cliente}.`);
            resolve({ estado: "Enviado", total });
        }, 1000);
    });
};

module.exports = { validarStock, calcularCosto, generarRecomendaciones, enviarFactura };
