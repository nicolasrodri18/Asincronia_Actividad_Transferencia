function entregarPaquete({ id, destino, tiempo, debeFallar }) { // Destructuración
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (debeFallar) {
                console.log(`[X] Error: Paquete ${id} NO pudo ser entregado a ${destino}.`);
                reject({ id, error: "Dirección no encontrada" });
            } else {
                console.log(`[OK] Paquete ${id} entregado a ${destino}.`);
                resolve({ id, estado: "Entregado" });
            }
        }, tiempo * 1000);
    });
}

module.exports = { entregarPaquete };
