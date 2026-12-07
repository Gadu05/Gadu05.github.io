"use strict";

/*
 * Tema e ano do rodapé, compartilhados por todas as páginas.
 * O tema inicial é aplicado por um script inline no <head> (antes do CSS)
 * para evitar a piscada; este arquivo cuida do botão e do ícone.
 */
(function () {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-color-scheme: light)");

    function savedTheme() {
        try {
            const t = localStorage.getItem("theme");
            return t === "light" || t === "dark" ? t : null;
        } catch {
            return null;
        }
    }

    function currentTheme() {
        return root.dataset.theme === "light" ? "light" : "dark";
    }

    // Ícone + estado acessível: o botão é um "Tema claro" ligado/desligado.
    function updateThemeIcon() {
        const isLight = currentTheme() === "light";
        const btn = document.querySelector(".theme-toggle");
        if (btn) btn.setAttribute("aria-pressed", String(isLight));
        const icon = document.querySelector(".theme-toggle i");
        if (icon) icon.className = isLight ? "bi bi-sun" : "bi bi-moon-stars";
    }

    function setTheme(theme, persist) {
        root.dataset.theme = theme;
        if (persist) {
            try { localStorage.setItem("theme", theme); } catch { /* storage indisponível */ }
        }
        updateThemeIcon();
    }

    function init() {
        const year = document.getElementById("year");
        if (year) year.textContent = String(new Date().getFullYear());

        updateThemeIcon();

        const btn = document.querySelector(".theme-toggle");
        if (btn) {
            btn.addEventListener("click", () => {
                setTheme(currentTheme() === "light" ? "dark" : "light", true);
            });
        }

        // Sem escolha salva, acompanha o tema do sistema.
        media.addEventListener("change", (e) => {
            if (!savedTheme()) setTheme(e.matches ? "light" : "dark", false);
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
