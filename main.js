document.addEventListener('DOMContentLoaded', () => {

    // 1. OBTENER ELEMENTOS
    const bookElement = document.getElementById('book');
    const audio = document.getElementById('bg-music');
    const musicBtn = document.querySelector('.cd-pocket');

    // 2. CONFIGURAR PAGE FLIP (MÁS REALISTA)
    const pageFlip = new St.PageFlip(bookElement, {
        width: 450, // Ancho de UNA página
        height: 600, // Alto del libro

        // Modo Spread (Dos páginas siempre visibles en PC)
        size: "stretch",
        minWidth: 350,
        maxWidth: 1000,
        minHeight: 500,
        maxHeight: 1200,

        // FÍSICAS
        maxShadowOpacity: 0.4, // Sombra suave
        showCover: true, // Importante: Tapas duras
        mobileScrollSupport: false // Evita scroll en móviles al arrastrar
    });

    // 3. CARGAR PÁGINAS DESDE EL HTML
    pageFlip.loadFromHTML(document.querySelectorAll('.my-page'));

    // 4. LÓGICA DE AUDIO (MÚSICA DE FONDO)
    window.playMusic = function () {
        if (audio.paused) {
            audio.play().then(() => {
                musicBtn.classList.add('playing'); // Agrega animación de giro
            }).catch(e => console.log("Error de reproducción:", e));
        } else {
            audio.pause();
            musicBtn.classList.remove('playing'); // Detiene animación
        }
    };

    // 5. LÓGICA DEL SOBRE SECRETO
    window.toggleEnvelope = function () {
        const message = document.getElementById('secret-message');
        const icon = document.querySelector('#envelope-icon i');

        if (message.classList.contains('hidden')) {
            // ABRIR
            message.classList.remove('hidden');
            message.classList.add('visible');
            icon.classList.remove('fa-envelope');
            icon.classList.add('fa-envelope-open-text'); // Cambia ícono
        } else {
            // CERRAR
            message.classList.add('hidden');
            message.classList.remove('visible');
            icon.classList.add('fa-envelope');
            icon.classList.remove('fa-envelope-open-text');
        }
    };

    // 6. TECLAS FLECHAS PARA PASE DE PÁGINA
    document.addEventListener('keydown', (e) => {
        if (e.code === 'ArrowRight') pageFlip.flipNext();
        if (e.code === 'ArrowLeft') pageFlip.flipPrev();
    });

    console.log("Scrapbook cargado correctamente.");
});