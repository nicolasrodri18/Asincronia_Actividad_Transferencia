function atenderUsuario({ nombre, id, tiempo }) { // Destructuración en parámetros
    return new Promise((resolve) => {
        console.log(`\n--- Atención de usuario: ${nombre} (ID: ${id}) ---`);
        console.log(`Estado: Iniciando proceso... Tiempo estimado: ${tiempo} segundos.`);
        setTimeout(() => {
            console.log(`Estado: Finalizado. Usuario ${nombre} atendido exitosamente.`);
            resolve();
        }, tiempo * 1000);
    });
}

module.exports = { atenderUsuario };
