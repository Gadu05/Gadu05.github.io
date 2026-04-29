"use strict";


function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
}

function statusLabel(status) {
    switch (status) {
        case "concluido":
            return {
                text: " Concluído",
                cls: "pill pill--concluido",
                icon: "bi-check-circle-fill"
            };
        case "desenvolvimento":
            return {
                text: " Em desenvolvimento",
                cls: "pill pill--desenvolvimento",
                icon: "bi-tools"
            };
        case "explorando":
            return {
                text: " Explorando",
                cls: "pill pill--explorando",
                icon: "bi-compass"
            };
        default:
            return { text: "Status", cls: "pill", icon: "bi-circle" };
    }
}

/*const PROJECT_LIST = Object.entries(window.PROJECTS ?? {}).map(
    ([slug, data]) => ({ slug, ...data })
);*/

function renderProjects(filter = "todos") {
    const grid = document.getElementById("projectsGrid");
    grid.innerHTML = "";

    const PROJECT_LIST = Object.entries(window.PROJECTS ?? {}).map(
        ([slug, data]) => ({ slug, ...data })
    );
    console.log(PROJECT_LIST);

    const list = PROJECT_LIST.filter(
        (p) => filter === "todos" || normalizeStatus(p.status) === filter
    );

    console.log(list);

    for (const p of list) {


        console.log(p);

        const card = el("article", "panel project");

        const meta = el("div", "project__meta");
        const h3 = el("h3", "project__title", p.title);

        const st = statusLabel(normalizeStatus(p.status));
        
        const pill = el("span", st.cls);
        const pillIcon = document.createElement("i");
        pillIcon.className = `bi ${st.icon}`;
        pillIcon.setAttribute("aria-hidden", "true");
        const pillText = document.createTextNode(st.text);
        pill.appendChild(pillIcon);
        pill.appendChild(pillText);


        meta.appendChild(h3);
        meta.appendChild(pill);

        const desc = el("p", "project__desc", p.summary ?? "");

        const tags = el("div", "project__tags");
        for (const t of (p.stack ?? [])) tags.appendChild(el("span", "tag", t));

        const ul = el("ul");
        ul.style.margin = "0";
        ul.style.paddingLeft = "18px";
        ul.style.color = "var(--muted)";
        for (const h of (p.features ?? [])) ul.appendChild(el("li", "", h));

        const links = el("div", "project__links");
        if (p.links?.repo) links.appendChild(linkButton("Repositório", p.links.repo, true));
        if (p.links?.demo) links.appendChild(linkButton("Demo", p.links.demo, true));
        if (p.links?.docs) links.appendChild(linkButton("Docs", p.links.docs, true));


        if (p.slug) links.appendChild(linkButton("Detalhes", `/projects/detalhes.html?proj=${p.slug}`, false));

        card.appendChild(meta);
        card.appendChild(desc);
        card.appendChild(tags);
        card.appendChild(ul);
        card.appendChild(links);

        grid.appendChild(card);
    }

    if (list.length === 0) {
        const empty = el("p", "", "Nenhum projeto encontrado para esse filtro.");
        empty.style.color = "var(--muted)";
        grid.appendChild(empty);
    }
}

function normalizeStatus(status) {
    console.log(status);
    const s = (status ?? "").toLowerCase();
    if (s.includes("concl")) return "concluido";
    if (s.includes("desenv")) return "desenvolvimento";
    if (s.includes("explor")) return "explorando";
    return "";
}


const LINK_ICONS = {
    "Repositório": "bi-github",
    "Demo":        "bi-play-circle",
    "Docs":        "bi-file-text",
    "Detalhes":    "bi-arrow-right-circle",
};
 
function linkButton(text, href, external) {
    const a = document.createElement("a");
    a.className = "btn btn--ghost";
    a.href = href;
 
    const icon = document.createElement("i");
    icon.className = `bi ${LINK_ICONS[text] ?? "bi-link-45deg"}`;
    icon.setAttribute("aria-hidden", "true");
    a.appendChild(icon);
    a.appendChild(document.createTextNode(text));
 
    if (external) {
        a.target = "_blank";
        a.rel = "noreferrer";
    }
    return a;
}



function setupFilters() {
    const chips = Array.from(document.querySelectorAll(".chip"));
    chips.forEach((chip) => {
        chip.addEventListener("click", () => {
            chips.forEach((c) => c.classList.remove("is-active"));
            chip.classList.add("is-active");
            renderProjects(chip.dataset.filter);
        });
    });
}

function setupNavToggle() {
    const toggle = document.querySelector(".nav__toggle");
    const menu = document.getElementById("menu");
    const nav = document.querySelector(".nav");
    if (!toggle || !menu) return;

    const isMobile = () => window.matchMedia("(max-width: 900px)").matches;

    const closeMenu = () => {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", (e) => {
        e.stopPropagation(); // evita fechar instantaneamente pelo listener do document
        const open = menu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
    });

    menu.addEventListener("click", (e) => {
        const link = e.target.closest("a");
        if (!link) return;
        closeMenu();
    });

    document.addEventListener("click", (e) => {
        if (!isMobile()) return;
        if (nav && nav.contains(e.target)) return;
        closeMenu();
    });

    window.addEventListener("resize", () => {
        if (!isMobile()) closeMenu();
    });
}


function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    updateThemeIcon();
}

function setupThemeToggle() {
    const btn = document.querySelector(".theme-toggle");
    if (!btn) return;

    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") applyTheme(saved);
    updateThemeIcon();

    btn.addEventListener("click", () => {
        const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
        applyTheme(current === "light" ? "dark" : "light");
        updateThemeIcon();
    });
}

function updateThemeIcon() {
    const icon = document.querySelector(".theme-toggle i");
    if (!icon) return;
    const isLight = document.documentElement.dataset.theme === "light";
    icon.className = isLight ? "bi bi-sun" : "bi bi-moon-stars";
}

async function loadProjects() {
    try {
        const res = await fetch("/assets/projects/index.json");
        if (!res.ok) throw new Error("index.json não encontrado");

        const index = await res.json();
        console.log("load funcionando");

        const results = await Promise.all(
            index.map(async (item) => {
                try {
                    console.log(item.slug);
                    const res = await fetch(`/assets/projects/info/${item.slug}.json`); // ← aqui
                    if (!res.ok) throw new Error();
                    const data = await res.json();
                    return { slug: item.slug, ...item, ...data };
                } catch {
                    console.warn(`Projeto não carregado: ${item.slug}`);
                    return null;
                }
            })
        );

        const valid = results
            .filter(Boolean)
            .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

        window.PROJECTS = Object.fromEntries(valid.map(p => [p.slug, p]));

        console.log("Inicio Render");
        renderProjects("todos");
        console.log("Fim Render");

    } catch (err) {
        console.error("Erro ao carregar projetos:", err);
        const grid = document.getElementById("projectsGrid");
        if (grid) grid.innerHTML = "<p>Erro ao carregar projetos.</p>";
    }
}


function init() {
    document.getElementById("year").textContent = String(new Date().getFullYear());
    setupFilters();
    setupNavToggle();
    setupThemeToggle();
    loadProjects();
}

document.addEventListener("DOMContentLoaded", init);
