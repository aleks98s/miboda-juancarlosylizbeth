
document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // ELEMENTOS
    // ==========================

    const seal = document.getElementById("seal");
    const envelope = document.getElementById("envelope");
    const hero = document.getElementById("hero");

    const letter = document.getElementById("letter");

    const photoScreen = document.getElementById("photoScreen");
    const couplePhoto = document.getElementById("couplePhoto");

    const showInvitation = document.getElementById("showInvitation");
    const paper = document.getElementById("paper");

    const music = document.getElementById("music");
    const musicBtn = document.getElementById("musicBtn");

    let opened = false;
    let invitationVisible = false;


    // ==========================
    // MÚSICA
    // ==========================

    async function playMusic() {

        try {

            await music.play();

            musicBtn.textContent = "🔇 Pausar";
            musicBtn.setAttribute("aria-label", "Pausar música");

        } catch (error) {

            musicBtn.textContent = "🎵 Reproducir";
            musicBtn.setAttribute("aria-label", "Reproducir música");

            console.log("No se pudo reproducir la música:", error);

        }

    }


    function pauseMusic() {

        music.pause();

        musicBtn.textContent = "🎵 Música";
        musicBtn.setAttribute("aria-label", "Reproducir música");

    }


    musicBtn.addEventListener("click", () => {

        if (music.paused) {

            playMusic();

        } else {

            pauseMusic();

        }

    });


    // ==========================
    // ABRIR SOBRE
    // ==========================

    if (seal) {

        seal.addEventListener("click", () => {

            if (opened) return;

            opened = true;

            // Comenzar música al tocar el sello
            playMusic();

            // Romper sello
            seal.classList.add("break");

            // Abrir sobre
            envelope.classList.add("open");


            // La carta sale del sobre
            setTimeout(() => {

                if (letter) {
                    letter.classList.add("emerged");
                }

            }, 500);


        // La carta permanece visible durante 4 segundos
        // después de completar su salida.

    setTimeout(() => {

        // Ocultar el sobre y la primera pantalla
        hero.classList.add("hide");

        }, 12000);


        // Aparecer la fotografía después de la transición

        setTimeout(() => {

        photoScreen.classList.add("show");

            }, 13500);

        });

    }


    // ==========================
    // FOTOGRAFÍA PROVISIONAL
    // ==========================

    // Si todavía no existe la fotografía,
    // se conserva el fondo decorativo.

    if (couplePhoto) {

        couplePhoto.addEventListener("error", () => {

            couplePhoto.style.display = "none";

        });

    }


    // ==========================
    // MOSTRAR INVITACIÓN
    // ==========================

    if (showInvitation) {

        showInvitation.addEventListener("click", () => {

            if (invitationVisible) return;

            invitationVisible = true;

            // Ocultar fotografía
            photoScreen.classList.remove("show");

            // Mostrar invitación
            setTimeout(() => {

                paper.classList.add("open");

                // Desplazarse al inicio de la invitación
                setTimeout(() => {

                    paper.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });

                }, 500);

            }, 700);

        });

    }


    // ==========================
    // CUENTA REGRESIVA
    // ==========================

    // Fecha de la boda:
    // 26 de diciembre de 2026
    // 11:00 de la mañana

    const weddingDate =
        new Date(2026, 11, 26, 11, 0, 0).getTime();


    function updateCountdown() {

        const now = Date.now();

        const difference = weddingDate - now;

        const daysElement = document.getElementById("days");
        const hoursElement = document.getElementById("hours");
        const minutesElement = document.getElementById("minutes");
        const secondsElement = document.getElementById("seconds");


        if (difference <= 0) {

            daysElement.textContent = "0";
            hoursElement.textContent = "0";
            minutesElement.textContent = "0";
            secondsElement.textContent = "0";

            return;

        }


        const days = Math.floor(
            difference / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (difference % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        const minutes = Math.floor(
            (difference % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const seconds = Math.floor(
            (difference % (1000 * 60)) / 1000
        );


        daysElement.textContent = days;
        hoursElement.textContent = hours;
        minutesElement.textContent = minutes;
        secondsElement.textContent = seconds;

    }


    updateCountdown();

    setInterval(updateCountdown, 1000);


});
