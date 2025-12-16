const { validarCorreo, validarDocumento, validarDisponibilidad } = require('../Modulos/validaciones');

const usuario = {
    nombre: "Juan Perez",
    correo: "juan@mail.com",
    documento: 123456
};

async function validarFormulario() {
    console.log("INICIANDO VALIDACIÓN DE FORMULARIO");

    // Destructuración
    const { nombre, correo, documento } = usuario;
    console.log(`Usuario: ${nombre} | Correo: ${correo} | Doc: ${documento}`);

    try {
        const inicio = Date.now();

        const validaciones = [
            { nombre: "Correo", promesa: validarCorreo(correo) },
            { nombre: "Documento", promesa: validarDocumento(documento) },
            { nombre: "Disponibilidad", promesa: validarDisponibilidad(nombre) }
        ];

        const resultados = await Promise.allSettled(validaciones.map(v => v.promesa));

        const fin = Date.now();
        const tiempoTotal = (fin - inicio) / 1000;

        console.log("\nRESULTADOS DE VALIDACIÓN");

        let validacionExitosa = true;
        const estadoValidaciones = {};

        resultados.forEach((resultado, index) => {
            const { nombre: nombreValidacion } = validaciones[index]; // Destructuración + rename
            const { status, value, reason } = resultado;

            if (status === 'fulfilled') {
                estadoValidaciones[nombreValidacion] = "OK";
                console.log(`${nombreValidacion}: ${value}`);
            } else {
                estadoValidaciones[nombreValidacion] = "ERROR";
                validacionExitosa = false;
                console.log(`${nombreValidacion}: ${reason}`);
            }
        });

        if (!validacionExitosa) {
            throw new Error("Validación fallida. Se encontraron errores en el formulario.");
        }

        console.log("RESULTADO FINAL: Formulario validado correctamente.");
        console.log(`Tiempo total de validación: ${tiempoTotal.toFixed(2)} segundos`);

    } catch (error) {
        console.error("EXCEPCIÓN CAPTURADA:", error.message);
    }
}

validarFormulario();
