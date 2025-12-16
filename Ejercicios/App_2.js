const { entregarPaquete } = require('../Modulos/gestionPaquetes');

const paquetes = [
    { id: 101, destino: "Barrio Centro", tiempo: 3, debeFallar: false },
    { id: 102, destino: "Barrio Norte", tiempo: 1, debeFallar: false },
    { id: 103, destino: "Barrio Sur", tiempo: 4, debeFallar: true },
    { id: 104, destino: "Barrio Oeste", tiempo: 2, debeFallar: false }
];

async function iniciarEntregas() {
    console.log("INICIO DE JORNADA DE ENTREGAS (PARALELO)");

    try {
        const promesasDeEntrega = paquetes.map(paquete => entregarPaquete(paquete));
        const resultados = await Promise.allSettled(promesasDeEntrega);

        console.log("\nREPORTE FINAL CONSOLIDADO");

        resultados.forEach((resultado, index) => {
            const { id } = paquetes[index]; // Destructuración del objeto original
            const { status, value, reason } = resultado; // Destructuración del resultado

            if (status === 'fulfilled') {
                console.log(`- Paquete ${value.id}: ENTREGADO CON ÉXITO.`);
            } else {
                console.log(`- Paquete ${id}: FALLIDO. Razón: ${reason.error}`);
            }
        });

        console.log("FIN DE JORNADA");
    } catch (error) {
        console.error("Error en el sistema de entregas:", error);
    }
}

iniciarEntregas();
