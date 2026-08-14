"use strict"

let menu = document.querySelector('#header-menu');
let nav_bar = document.querySelector('.nav-bar');
let btnUser = document.querySelector(".header-user");
let menuUser = document.querySelector(".user-menu");
let btnCart = document.querySelector(".header-cart");
let menuCart = document.querySelector(".cart-menu");
let overlay = document.querySelector(".menu-overlay");

function actualizarOverlay() {
    if (!overlay) return;
    const algunoAbierto = (nav_bar && nav_bar.classList.contains("visible")) ||
        (menuUser && menuUser.classList.contains("visible-user")) ||
        (menuCart && menuCart.classList.contains("visible-cart"));
    overlay.classList.toggle("active", Boolean(algunoAbierto));
}

function cerrarMenus() {
    if (nav_bar) nav_bar.classList.remove("visible");
    if (menuUser) menuUser.classList.remove("visible-user");
    if (menuCart) menuCart.classList.remove("visible-cart");
    actualizarOverlay();
}

if (menu && nav_bar) {
    menu.addEventListener('click', (event) => {
        event.stopPropagation();
        if (menuUser) menuUser.classList.remove("visible-user");
        if (menuCart) menuCart.classList.remove("visible-cart");
        nav_bar.classList.toggle("visible");
        actualizarOverlay();
    });
}

if (btnUser && menuUser) {
    btnUser.addEventListener('click', (event) => {
        event.stopPropagation();
        if (nav_bar) nav_bar.classList.remove("visible");
        if (menuCart) menuCart.classList.remove("visible-cart");
        menuUser.classList.toggle("visible-user");
        actualizarOverlay();
    });
}

if (btnCart && menuCart) {
    btnCart.addEventListener('click', (event) => {
        event.stopPropagation();
        if (nav_bar) nav_bar.classList.remove("visible");
        if (menuUser) menuUser.classList.remove("visible-user");
        menuCart.classList.toggle("visible-cart");
        actualizarOverlay();
    });

    btnCart.addEventListener('keydown', (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            btnCart.click();
        }
    });
}

if (overlay) {
    overlay.addEventListener('click', cerrarMenus);
}

document.addEventListener('click', (event) => {
    const dentroDeNav = nav_bar && nav_bar.contains(event.target);
    const dentroDeUserMenu = menuUser && menuUser.contains(event.target);
    const dentroDeCartMenu = menuCart && menuCart.contains(event.target);
    if (!dentroDeNav && !dentroDeUserMenu && !dentroDeCartMenu) {
        cerrarMenus();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === "Escape") {
        cerrarMenus();
    }
});
