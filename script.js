// 1. Buscamos la pantalla en el HTML para poder escribir en ella
const pantalla = document.querySelector('#pantalla');
// 2. Buscamos todos los botones
const botones = document.querySelectorAll('button');

// 3. Escuchamos cuando el usuario hace clic en CUALQUIER botón
botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const botonPulsado = boton.textContent;

        // Lógica para el botón de borrar (C)
        if (boton.textContent === "C") {
            pantalla.value = "";
            return;
        }

        // Lógica para el botón igual (=)
        if (boton.textContent === "=") {
            try {
                // eval() toma lo que hay en pantalla (ej: "2+2") y lo resuelve
                pantalla.value = eval(pantalla.value);
            } catch {
                pantalla.value = "Error";
            }
            return;
        }

        // Si no es C ni =, simplemente añadimos el número o signo a la pantalla
        pantalla.value += botonPulsado;
    });
});