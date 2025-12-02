document.addEventListener("DOMContentLoaded", function () {
    
    // Fecha límite global (3 días desde ahora)
    let fechaFinal = new Date();
    fechaFinal.setDate(fechaFinal.getDate() + 3);

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const spans = card.querySelectorAll(".tiempo div span");

        function actualizar() {
            let ahora = new Date().getTime();
            let distancia = fechaFinal - ahora;

            if (distancia <= 0) {
                spans.forEach(s => s.textContent = "00");
                return;
            }

            let dias = Math.floor(distancia / (1000 * 60 * 60 * 24));
            let horas = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            let minutos = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
            let segundos = Math.floor((distancia % (1000 * 60)) / 1000);

            spans[0].textContent = dias.toString().padStart(2, "0");
            spans[1].textContent = horas.toString().padStart(2, "0");
            spans[2].textContent = minutos.toString().padStart(2, "0");
            spans[3].textContent = segundos.toString().padStart(2, "0");
        }

        actualizar();
        setInterval(actualizar, 1000);
    });
});