const { servicioA, servicioB, servicioC, servicioD } = require('../Modulos/integracionServicios');

const configuracion = {
    id: 12345,
    tiempos: { A: 1, B: 2, C: 1.5, D: 1 }, // Tiempos simulados
    fallos: { A: false, B: false, C: false } // Cambiar a true para probar errores
};

async function ejecutarIntegracion() {
    console.log("=== INICIANDO INTEGRACIÓN DE SERVICIOS ===");
    const inicio = Date.now();
    const reporteFinal = {};

    try {
        console.log(">> Iniciando Servicios A, B y C en paralelo...");

        // Ejecución Paralela:
        // A es independiente. Lo lanzamos y guardamos su promesa para el final.
        // B y C son dependencias críticas para D. Las manejamos juntas.
        const promesasIndependientes = [
            servicioA({ id: configuracion.id, tiempo: configuracion.tiempos.A, debeFallar: configuracion.fallos.A })
        ];

        const promesasDependencias = Promise.all([
            servicioB({ id: configuracion.id, tiempo: configuracion.tiempos.B, debeFallar: configuracion.fallos.B }),
            servicioC({ id: configuracion.id, tiempo: configuracion.tiempos.C, debeFallar: configuracion.fallos.C })
        ]);

        // Esperamos a B y C primero (porque D las necesita)
        // Usamos Promise.all porque si alguna falla, D no puede ejecutarse.
        const [resultadoB, resultadoC] = await promesasDependencias;

        // Guardamos resultados parciales para el reporte
        Object.assign(reporteFinal, { B: resultadoB, C: resultadoC });

        // Si llegamos aquí, B y C fueron exitosos. Ejecutamos D.
        console.log(">> B y C finalizados. Iniciando Servicio D (Dependiente)...");
        const resultadoD = await servicioD({
            usuarioDatos: resultadoB,
            historialDatos: resultadoC,
            tiempo: configuracion.tiempos.D
        });

        Object.assign(reporteFinal, { D: resultadoD });

        // Ahora esperamos disponibilidad (A)
        const [resultadoA] = await Promise.all(promesasIndependientes); // Usamos all por consistencia, aunque es 1
        Object.assign(reporteFinal, { A: resultadoA });

        console.log("\n=== INTEGRACIÓN EXITOSA ===");

    } catch (error) {
        console.error("\n[!] ERROR CRÍTICO EN LA INTEGRACIÓN:");
        console.error(`- ${error}`);
        // Nota: A podría haber terminado o no. En un sistema real revisaríamos su estado.
    }

    const fin = Date.now();
    const tiempoTotal = ((fin - inicio) / 1000).toFixed(2);

    console.log("\n=== INFORME CENTRAL ===");
    console.log(`Tiempo Total: ${tiempoTotal}s`);
    console.log("Estados:");
    // Mostramos lo que se haya logrado guardar en el reporte
    Object.keys(reporteFinal).forEach(key => {
        const { estado, datos, usuario, recomendacion } = reporteFinal[key];
        // Destructuración anidada simplificada para el log
        const infoExtra = datos || usuario || recomendacion || "";
        console.log(`- Servicio ${key}: [${estado}] ${infoExtra}`);
    });
}

ejecutarIntegracion();
