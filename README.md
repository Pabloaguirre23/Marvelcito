# 🕹️ Marvelcito - Plataforma de Minijuegos Web

> **Proyecto:** Desarrollo de Interfaces de Usuario & Lógica de Programación
> **Enfoque:** UX/UI, Atomic Design y Desarrollo de Juegos con Canvas API.


## 📖 Descripción del Proyecto
**Marvelcito** es el prototipo de alta fidelidad de una plataforma de distribución de videojuegos en línea. El proyecto simula una experiencia real de usuario completa: desde la autenticación (Login/Registro), la exploración de contenido (Home con carruseles), hasta la experiencia de juego inmersiva.

El desarrollo se centró en la **Arquitectura de Información** y el uso de **Vanilla JavaScript** para manejar lógica compleja sin frameworks, demostrando un dominio sólido de los fundamentos web.

## 🚀 Stack Tecnológico
* **Core:** HTML5 Semántico, CSS3 y JavaScript (Vanilla ES6).
* **Game Engine:** Renderizado gráfico y lógica de juego utilizando **HTML5 Canvas API**.
* **Estilos:** CSS puro con uso extensivo de Flexbox, Grid y Animaciones (`@keyframes`).
* **Diseño:** Basado en prototipo de Alta Fidelidad (Figma) y metodología Atomic Design.

## ✨ Características Técnicas Destacadas

### 1. Motor de Juego "4 en Línea" (Canvas & POO)
El juego principal no es un iframe externo, sino un desarrollo propio:
* **Lógica de Renderizado:** Uso de `CanvasRenderingContext2D` para dibujar el tablero y las fichas dinámicamente, con limpieza y redibujado frame a frame (`clearCanvas`, `actualizar`).
* **Interacción con el Mouse:** Detección precisa de coordenadas (`layerX`, `layerY`) para arrastrar y soltar fichas, validando columnas disponibles.
* **Modos de Juego:** Algoritmos flexibles que soportan variantes de 4, 5, 6 y 7 en línea.

### 2. Experiencia de Usuario (UX) Fluida
* **Feedback Visual:** Implementación de **Loaders animados con CSS** (`@keyframes spin`, `carga-loading`) para gestionar la expectativa del usuario durante la carga de assets.
* **Validaciones en Tiempo Real:** Feedback visual inmediato en formularios (bordes verdes/rojos) al validar contraseñas.
* **Micro-interacciones Modernas:** Uso de la API nativa `Popover` (`popover.showPopover()`) para notificaciones de éxito en el registro sin bloquear el DOM.

### 3. Interfaz de Usuario (UI) Moderna
* **Diseño Responsive:** Adaptabilidad a dispositivos móviles, ocultando elementos complejos como barras de búsqueda y ajustando el menú (`nav-bar`) en pantallas pequeñas.
* **Carruseles Interactivos:** Sliders programados manualmente con efectos de transformación (`skew`) al llegar a los límites del scroll.
* **Estética Gamer:** Paleta de colores oscuros y contrastes altos, gestionada a través de hojas de estilo modulares (`form.css`, `game.css`, `index.css`).

## 🎨 Diseño y Prototipado
El desarrollo visual de la plataforma se basó en un sistema de diseño atómico (Atomic Design) para garantizar consistencia en todos los componentes.
* **Herramienta:** Figma.
* **Enfoque:** High Fidelity Prototype.
* [**Ver Prototipo en Figma**](https://www.figma.com/design/3fYAS8s9uRqK0v66svJfRg/Marvelcito?m=auto&t=IKPr8oreYTDQRyrY-1)

## 📂 Estructura del Proyecto
El código se organiza separando la lógica del juego de la lógica de la interfaz:

```text
├── 📄 index.html        # Landing principal
├── 📄 game.html         # Contenedor del juego (Canvas + UI)
├── 📂 js
│   ├── 📂 objetosJuego  # Clases POO (Tablero, Casillero, etc.)
│   ├── juego.js         # Lógica principal del Canvas
│   ├── register.js      # Validaciones y Popover API
│   └── carrousel.js     # Lógica de sliders UI
└── 📂 style             # Hojas de estilo modulares
