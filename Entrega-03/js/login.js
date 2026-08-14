"use strict"

const formLogin = document.querySelector("#form-login");

if (formLogin) {
    formLogin.addEventListener("submit", (event) => {
        event.preventDefault();
        window.location.href = "index.html";
    });
}
