document.addEventListener('DOMContentLoaded', () => {
    initializeCarousel();

    function initializeCarousel() {
        const carouselContainers = document.querySelectorAll('.carousel-container');

        carouselContainers.forEach(container => {
            const carousel = container.querySelector('.carousel');
            const esInfinito = container.classList.contains('infinite');

            if (esInfinito) {
                prepararCarruselInfinito(carousel);
            }

            const primeraCard = carousel.querySelector('.card-grande, .card');
            if (!primeraCard) return;

            const irSiguiente = () => {
                const cardWidth = primeraCard.offsetWidth + 20;
                addSkew();
                carousel.scrollLeft += cardWidth;

                if (esInfinito) {
                    corregirLoop(carousel);
                } else {
                    const maxScrollLeft = carousel.scrollWidth - carousel.clientWidth;
                    if (carousel.scrollLeft >= maxScrollLeft - 1) {
                        carousel.scrollLeft = 0;
                    }
                }
            };

            const irAnterior = () => {
                const cardWidth = primeraCard.offsetWidth + 20;
                addSkew();

                if (!esInfinito && carousel.scrollLeft <= 0) {
                    carousel.scrollLeft = carousel.scrollWidth - carousel.clientWidth;
                } else {
                    carousel.scrollLeft -= cardWidth;
                }

                if (esInfinito) {
                    corregirLoop(carousel);
                }
            };

            const flechaDerecha = container.querySelector('.right-arrow');
            const flechaIzquierda = container.querySelector('.left-arrow');

            flechaDerecha.addEventListener('click', irSiguiente);
            flechaIzquierda.addEventListener('click', irAnterior);

            [flechaDerecha, flechaIzquierda].forEach((flecha, index) => {
                flecha.addEventListener('keydown', (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        index === 0 ? irSiguiente() : irAnterior();
                    }
                });
            });

            function addSkew() {
                carousel.querySelectorAll('.card-grande').forEach(card => {
                    card.classList.add("addSkew");
                });

                setTimeout(() => {
                    carousel.querySelectorAll('.card-grande').forEach(card => {
                        card.classList.add("addSkewEnd");
                    });
                }, 300);

                setTimeout(() => {
                    carousel.querySelectorAll('.card-grande').forEach(card => {
                        card.classList.remove("addSkewEnd");
                        card.classList.remove("addSkew");
                    });
                }, 600);
            }
        });
    }

    // clona las tarjetas para que siempre haya contenido de sobra a los dos lados,
    // sin importar si el original alcanza a desbordar el contenedor o no
    function prepararCarruselInfinito(carousel) {
        const tarjetasOriginales = Array.from(carousel.children);
        if (tarjetasOriginales.length === 0) return;

        function clonarTarjetas() {
            return tarjetasOriginales.map(tarjeta => {
                const clon = tarjeta.cloneNode(true);
                clon.setAttribute('aria-hidden', 'true');
                clon.style.pointerEvents = 'none';
                clon.querySelectorAll('button, a').forEach(el => el.setAttribute('tabindex', '-1'));
                return clon;
            });
        }

        // las tarjetas originales (con los botones funcionando) quedan como
        // copia del medio: una copia clonada va antes y otra despues
        const primerHijo = carousel.firstChild;
        clonarTarjetas().forEach(clon => carousel.insertBefore(clon, primerHijo));
        clonarTarjetas().forEach(clon => carousel.appendChild(clon));

        // arrancamos parados sobre las tarjetas originales (copia del medio)
        const anchoUnaCopia = carousel.scrollWidth / 3;
        carousel.style.scrollBehavior = 'auto';
        carousel.scrollLeft = anchoUnaCopia;
        carousel.style.scrollBehavior = '';
    }

    // si el scroll quedo fuera de la copia del medio, lo reubica ahi
    // de forma instantanea (sin animacion) para que el loop se sienta continuo
    function corregirLoop(carousel) {
        clearTimeout(carousel._loopTimer);
        carousel._loopTimer = setTimeout(() => {
            const anchoUnaCopia = carousel.scrollWidth / 3;

            if (carousel.scrollLeft < anchoUnaCopia * 0.5) {
                carousel.style.scrollBehavior = 'auto';
                carousel.scrollLeft += anchoUnaCopia;
                carousel.style.scrollBehavior = '';
            } else if (carousel.scrollLeft > anchoUnaCopia * 1.5) {
                carousel.style.scrollBehavior = 'auto';
                carousel.scrollLeft -= anchoUnaCopia;
                carousel.style.scrollBehavior = '';
            }
        }, 550);
    }
})
