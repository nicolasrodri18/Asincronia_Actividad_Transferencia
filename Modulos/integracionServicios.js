/**
 * Simulación de Servicios Externos
 */

// Servicio A: Disponibilidad
const servicioA = ({ id, tiempo, debeFallar }) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (debeFallar) return reject(`[Servicio A] Error: Recurso no disponible para ID ${id}`);
            console.log(`[Servicio A] Disponibilidad verificada.`);
            resolve({ servicio: "A", estado: "OK", datos: "Recurso Disponible" });
        }, tiempo * 1000);
    });
};

// Servicio B: Información de Usuario
const servicioB = ({ id, tiempo, debeFallar }) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (debeFallar) return reject(`[Servicio B] Error: Usuario ${id} no encontrado`);
            console.log(`[Servicio B] Datos de usuario obtenidos.`);
            resolve({ servicio: "B", estado: "OK", usuario: "Juan Perez", categoria: "Premium" });
        }, tiempo * 1000);
    });
};

// Servicio C: Historial
const servicioC = ({ id, tiempo, debeFallar }) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (debeFallar) return reject(`[Servicio C] Error: Historial corrupto para ID ${id}`);
            console.log(`[Servicio C] Historial descargado.`);
            resolve({ servicio: "C", estado: "OK", comprasPrevias: ["Monitor", "Teclado"] });
        }, tiempo * 1000);
    });
};

// Servicio D: Recomendaciones (Depende de B y C)
const servicioD = ({ usuarioDatos, historialDatos, tiempo }) => {
    return new Promise((resolve) => {
        console.log(`[Servicio D] Generando recomendaciones basadas en ${usuarioDatos.categoria} y ${historialDatos.comprasPrevias.length} compras...`);
        setTimeout(() => {
            resolve({
                servicio: "D",
                estado: "OK",
                recomendacion: "Mouse Ergonómico"
            });
        }, tiempo * 1000);
    });
};

module.exports = { servicioA, servicioB, servicioC, servicioD };
