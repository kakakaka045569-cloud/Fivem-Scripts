const logo = document.getElementById("logo");

function animateLogo() {
    logo.animate(
        [
            { transform: "rotateY(0deg)" },
            { transform: "rotateY(720deg)" } // 2 giri completi
        ],
        {
            duration: 8000, // 8 secondi (2 giri lenti)
            iterations: 1
        }
    ).onfinish = () => {
        setTimeout(animateLogo, 10000); // aspetta 10 secondi e ripeti
    };
}

// Avvia animazione
window.addEventListener("DOMContentLoaded", () => {
    animateLogo();
});
