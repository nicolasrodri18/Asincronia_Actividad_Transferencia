const { atenderUsuario } = require('../Modulos/gestionAtencion');

const colaDeAtencion = [
    { id: 1, nombre: "Ana García", tiempo: 3 },
    { id: 2, nombre: "Carlos Pérez", tiempo: 2 },
    { id: 3, nombre: "María Rodriguez", tiempo: 4 },
    { id: 4, nombre: "Juan Lopez", tiempo: 1 }
];

async function gestionarCola() {
    console.log("SISTEMA DE GESTIÓN DE SOPORTE");
    console.log(`Clientes en cola: ${colaDeAtencion.length}`);

    try {
        const inicioTotal = Date.now();

        for (let i = 0; i < colaDeAtencion.length; i++) {
            const { nombre, id, tiempo } = colaDeAtencion[i]; // Destructuración
            console.log(`\n>> Turno ${i + 1} de ${colaDeAtencion.length}`);
            await atenderUsuario({ nombre, id, tiempo });
        }

        const finTotal = Date.now();
        const tiempoTotalSegundos = (finTotal - inicioTotal) / 1000;

        console.log("TODAS LAS SOLICITUDES HAN SIDO ATENDIDAS");
        console.log(`Tiempo total del proceso: ${tiempoTotalSegundos.toFixed(2)} segundos`);
    } catch (error) {
        console.error("Error en el sistema de soporte:", error);
    }
}

gestionarCola();
