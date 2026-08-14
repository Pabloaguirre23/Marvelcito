document.addEventListener("DOMContentLoaded", function () {
    const cartBadge = document.querySelector(".cart-badge");
    const cartLista = document.querySelector(".cart-lista");
    const cartVacio = document.querySelector(".cart-vacio");
    const cartComprar = document.querySelector(".cart-comprar");
    const cartMensaje = document.querySelector(".cart-mensaje");

    const carrito = new Map(); // card (elemento) -> { nombre, img }

    function actualizarCarrito() {
        if (cartBadge) {
            cartBadge.textContent = carrito.size;
            cartBadge.classList.toggle("visible", carrito.size > 0);
        }

        if (cartVacio) {
            cartVacio.style.display = carrito.size > 0 ? "none" : "block";
        }

        if (cartComprar) {
            cartComprar.classList.toggle("visible", carrito.size > 0);
        }

        if (cartLista) {
            cartLista.innerHTML = "";
            carrito.forEach((item, card) => {
                const li = document.createElement("li");
                li.className = "cart-item";

                const img = document.createElement("img");
                img.src = item.img;
                img.alt = item.nombre;

                const span = document.createElement("span");
                span.textContent = item.nombre;

                const btnQuitar = document.createElement("button");
                btnQuitar.className = "cart-item-quitar";
                btnQuitar.type = "button";
                btnQuitar.setAttribute("aria-label", `Quitar ${item.nombre} del carrito`);
                btnQuitar.textContent = "×";
                btnQuitar.addEventListener("click", (event) => {
                    event.stopPropagation();
                    quitarDelCarrito(card);
                });

                li.append(img, span, btnQuitar);
                cartLista.appendChild(li);
            });
        }
    }

    function agregarAlCarrito(card) {
        const nombre = card.querySelector("h2")?.textContent.trim() ?? "Juego";
        const img = card.querySelector(".card-imagen-mini")?.getAttribute("src") ?? "";

        carrito.set(card, { nombre, img });

        const btnAgregar = card.querySelector(".btn-agregar-card");
        const btnQuitar = card.querySelector(".btn-quitar-card");
        if (btnAgregar) btnAgregar.style.display = "none";
        if (btnQuitar) btnQuitar.style.display = "flex";

        actualizarCarrito();
    }

    function quitarDelCarrito(card) {
        carrito.delete(card);

        const btnAgregar = card.querySelector(".btn-agregar-card");
        const btnQuitar = card.querySelector(".btn-quitar-card");
        if (btnAgregar) btnAgregar.style.display = "flex";
        if (btnQuitar) btnQuitar.style.display = "none";

        actualizarCarrito();
    }

    const contenedorTarjetas = document.querySelectorAll(".card");

    contenedorTarjetas.forEach(card => {
        card.addEventListener("click", function (event) {
            if (event.target.closest(".btn-agregar-card")) {
                agregarAlCarrito(card);
            } else if (event.target.closest(".btn-quitar-card")) {
                quitarDelCarrito(card);
            }
        });
    });

    if (cartComprar) {
        cartComprar.addEventListener("click", () => {
            if (carrito.size === 0) return;

            carrito.forEach((item, card) => {
                const btnAgregar = card.querySelector(".btn-agregar-card");
                const btnQuitar = card.querySelector(".btn-quitar-card");
                if (btnAgregar) btnAgregar.style.display = "flex";
                if (btnQuitar) btnQuitar.style.display = "none";
            });
            carrito.clear();
            actualizarCarrito();

            if (cartMensaje) {
                cartMensaje.classList.add("visible");
                setTimeout(() => cartMensaje.classList.remove("visible"), 2500);
            }
        });
    }

    actualizarCarrito();
});
