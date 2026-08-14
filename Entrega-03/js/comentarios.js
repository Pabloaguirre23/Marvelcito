"use strict"

document.addEventListener("DOMContentLoaded", function () {
    const nuevoComentario = document.querySelector(".nuevo-comentario");
    const inputComentario = document.querySelector(".comment-input");
    const btnComentar = document.querySelector("#btn-comentar");
    const btnCancelar = document.querySelector("#btn-cancelar");

    if (!nuevoComentario || !inputComentario || !btnComentar) return;

    function crearComentario(texto) {
        const hoy = new Date();
        const fecha = `${hoy.getDate()}/${hoy.getMonth() + 1}/${hoy.getFullYear()}`;

        const comentario = document.createElement("div");
        comentario.className = "comentario";
        comentario.innerHTML = `
            <div class="fecha-comentario">
                <p>${fecha}</p>
            </div>
            <div class="coment-container">
                <div class="img-usuario">
                    <img src="iconos/Groot.png" alt="">
                </div>
                <div class="espacio-comentario">
                    <h4 class="nombre-usuario-coment">Tú</h4>
                    <p class="texto-comentario"></p>
                </div>
            </div>
            <div class="info-comentario">
                <div class="botonera-comentario">
                    <div class="botonera-container">
                        <div>
                            <img src="iconos/like.png" alt="">
                            <p>0</p>
                        </div>
                        <div>
                            <img src="iconos/dislike.png" alt="">
                            <p>0</p>
                        </div>
                        <button id="btn-responder">Responder</button>
                    </div>
                </div>
            </div>
        `;
        comentario.querySelector(".texto-comentario").textContent = texto;
        return comentario;
    }

    function publicarComentario() {
        const texto = inputComentario.value.trim();
        if (!texto) {
            inputComentario.focus();
            return;
        }

        const comentario = crearComentario(texto);
        nuevoComentario.insertAdjacentElement("afterend", comentario);
        inputComentario.value = "";
        inputComentario.focus();
    }

    btnComentar.addEventListener("click", publicarComentario);

    inputComentario.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            publicarComentario();
        }
    });

    if (btnCancelar) {
        btnCancelar.addEventListener("click", () => {
            inputComentario.value = "";
            inputComentario.blur();
        });
    }
});
