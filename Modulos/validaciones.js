function validarCorreo(correo) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (correo === "error@mail.com") {
                reject("Correo inválido o ya registrado");
            } else {
                resolve("Correo disponible");
            }
        }, 1500);
    });
}

function validarDocumento(documento) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (documento < 1000) {
                reject("Documento inactivo en sistema");
            } else {
                resolve("Documento válido");
            }
        }, 2000);
    });
}

function validarDisponibilidad(nombre, ...roles) { // Parámetros REST
    return new Promise((resolve) => {
        setTimeout(() => {
            const rolesAsignados = roles.length > 0 ? roles.join(', ') : "Ninguno";
            resolve(`Usuario habilitado para registro (Roles: ${rolesAsignados})`);
        }, 1000);
    });
}

module.exports = { validarCorreo, validarDocumento, validarDisponibilidad };
