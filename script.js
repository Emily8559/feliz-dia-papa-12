function mostrarCarta(){

    const intro = document.getElementById("intro");
    const carta = document.getElementById("carta");
    const music = document.getElementById("music");

    // Reproducir música
    music.play().catch(err => {
        console.log(err);
    });

    // Ocultar intro
    intro.style.opacity = "0";

    setTimeout(() => {

        intro.style.display = "none";

        carta.classList.remove("hidden");

        // Animación corazón
        const heart = document.querySelector(".heart");

        setTimeout(() => {

            heart.classList.add("fill");

        }, 800);

    }, 1000);

}

// Llenado continuo del corazón: inicia al cargar la página y sigue hasta que se cierre
document.addEventListener('DOMContentLoaded', () => {
    const liquid = document.querySelector('.liquid');
    if (!liquid) return;

    let height = 0; // porcentaje
    let fillingInterval = null;
    let oscillation = false;

    function startFilling(){
        const step = 0.5; // porcentaje por tick
        const tick = 200; // ms

        fillingInterval = setInterval(() => {
            height = Math.min(100, height + step);
            liquid.style.height = height + '%';

            if (height >= 100){
                clearInterval(fillingInterval);
                startOscillation();
            }
        }, tick);
    }

    function startOscillation(){
        if (oscillation) return;
        oscillation = true;
        liquid.classList.add('oscillate');
        // ligera variación para que nunca se quede totalmente estático
        let up = true;
        setInterval(() => {
            const delta = up ? -1 : 1;
            const newH = Math.max(98, Math.min(100, parseFloat(liquid.style.height || 100) + delta));
            liquid.style.height = newH + '%';
            up = !up;
        }, 2500);
    }

    startFilling();
});