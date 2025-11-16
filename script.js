// script.js

document.addEventListener("DOMContentLoaded", function () {
    const body = document.body;
    const themeToggleBtn = document.getElementById("themeToggle");
    const themeToggleIcon = document.getElementById("themeToggleIcon");
    const contactForm = document.getElementById("contactForm");
    const navbar = document.querySelector(".navbar");

    /**
     * Aplica el tema indicado al body y actualiza el icono del botón.
     * @param {"light"|"dark"} theme
     */
    function applyTheme(theme) {
        if (theme === "dark") {
            body.classList.add("dark");
            themeToggleIcon.classList.remove("fa-moon");
            themeToggleIcon.classList.add("fa-sun");
            themeToggleBtn.setAttribute("aria-label", "Cambiar a modo claro");
        } else {
            body.classList.remove("dark");
            themeToggleIcon.classList.remove("fa-sun");
            themeToggleIcon.classList.add("fa-moon");
            themeToggleBtn.setAttribute("aria-label", "Cambiar a modo oscuro");
        }
    }

    // 1. Cargar preferencia de tema desde localStorage o desde el sistema
    let storedTheme = localStorage.getItem("theme");
    if (!storedTheme) {
        if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
            storedTheme = "dark";
        } else {
            storedTheme = "light";
        }
    }
    applyTheme(storedTheme);
    localStorage.setItem("theme", storedTheme);

    // 2. Escuchar cambios manuales en el botón de modo oscuro
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            const isDark = body.classList.contains("dark");
            const newTheme = isDark ? "light" : "dark";
            applyTheme(newTheme);
            localStorage.setItem("theme", newTheme);
        });
    }

    // 3. Escuchar cambios en el esquema de color del sistema (solo si no hay preferencia guardada)
    if (window.matchMedia) {
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        mediaQuery.addEventListener("change", function (event) {
            const stored = localStorage.getItem("theme");
            if (stored) return; // Si el usuario ya eligió un tema, respetar su decisión
            const newTheme = event.matches ? "dark" : "light";
            applyTheme(newTheme);
        });
    }

    // 4. Desplazamiento suave para enlaces del navbar
    const navLinks = document.querySelectorAll('.navbar a.nav-link[href^="#"]');
    navLinks.forEach((link) => {
        link.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (!targetId || !targetId.startsWith("#")) return;

            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            const navHeight = navbar ? navbar.offsetHeight : 0;
            const elementPosition = targetElement.offsetTop;
            const offsetPosition = elementPosition - navHeight + 1;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth",
            });

            // Actualizar estado activo de los enlaces
            navLinks.forEach((l) => l.classList.remove("active"));
            this.classList.add("active");
        });
    });

    // 5. Gestión del formulario de contacto
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("¡Mensaje enviado! 📧");
            contactForm.reset();
        });
    }
});
