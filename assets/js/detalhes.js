"use strict";

function getProjectSlug() {
    const params = new URLSearchParams(window.location.search);
    return params.get("proj");
}

async function loadProject() {
    const slug = getProjectSlug();

    if (!slug) {
        window.location.replace("/404.html");
        return;
    }

    try {
        const res = await fetch(`/assets/projects/info/${slug}.json`);
        if (!res.ok) {
            window.location.replace("/404.html");
            return;
        }

        const data = await res.json();
        renderProject(data);
    } catch {
        window.location.replace("/404.html");
    }
}

/* Mostra a seção só quando ela tem conteúdo. */
function toggleSection(id, visible) {
    const section = document.getElementById(id);
    if (section) section.hidden = !visible;
}

function fillList(id, items) {
    const ul = document.getElementById(id);
    ul.innerHTML = "";
    items.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        ul.appendChild(li);
    });
}

function renderProject(p) {
    document.title = `${p.title} | Gabriel Santos`;
    if (p.summary) {
        document.querySelector('meta[name="description"]')?.setAttribute("content", p.summary);
    }

    document.getElementById("title").textContent = p.title;
    document.getElementById("summary").textContent = p.summary ?? "";
    document.getElementById("status").textContent = p.status ?? "";

    // stack
    const stack = document.getElementById("stack");
    stack.innerHTML = "";
    (p.stack ?? []).forEach((t) => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = t;
        stack.appendChild(span);
    });

    // links
    const links = document.getElementById("links");
    links.innerHTML = "";
    if (p.links?.repo) links.appendChild(createLink("Repositório", p.links.repo, "bi-github"));
    if (p.links?.docs) links.appendChild(createLink("Docs", p.links.docs, "bi-file-text"));
    if (p.links?.demo) links.appendChild(createLink("Demo", p.links.demo, "bi-play-circle"));
    if (!links.children.length) {
        const empty = document.createElement("p");
        empty.className = "project__desc";
        empty.textContent = "Repositório ainda não publicado.";
        links.appendChild(empty);
    }

    // contexto
    document.getElementById("context").textContent = p.context ?? "";
    toggleSection("section-context", Boolean(p.context));

    // listas
    const features = p.features ?? [];
    fillList("features", features);
    toggleSection("section-features", features.length > 0);

    const decisions = p.decisions ?? [];
    fillList("decisions", decisions);
    toggleSection("section-decisions", decisions.length > 0);

    const learnings = p.learnings ?? [];
    fillList("learnings", learnings);
    toggleSection("section-learnings", learnings.length > 0);

    // endpoints
    const endpoints = p.endpoints ?? [];
    const tbody = document.getElementById("endpoints");
    tbody.innerHTML = "";
    endpoints.forEach((e) => {
        const tr = document.createElement("tr");

        const method = document.createElement("td");
        const badge = document.createElement("span");
        const verb = String(e.method ?? "").toUpperCase();
        badge.className = `method method--${verb.toLowerCase()}`;
        badge.textContent = verb;
        method.appendChild(badge);

        const path = document.createElement("td");
        const code = document.createElement("code");
        code.textContent = e.path ?? "";
        path.appendChild(code);

        const access = document.createElement("td");
        access.textContent = e.access ?? "";

        const desc = document.createElement("td");
        desc.textContent = e.desc ?? "";

        tr.append(method, path, access, desc);
        tbody.appendChild(tr);
    });
    toggleSection("section-endpoints", endpoints.length > 0);

    // como rodar
    const commands = p.run?.commands ?? [];
    document.getElementById("run").textContent = commands.join("\n");
    fillList("run-notes", p.run?.notes ?? []);
    toggleSection("section-run", commands.length > 0);

    // imagens
    const imageList = p.images ?? [];
    const images = document.getElementById("images");
    images.innerHTML = "";
    imageList.forEach((src) => {
        const img = document.createElement("img");
        img.src = normalizeAssetPath(src);
        img.alt = `Captura de tela do projeto ${p.title}`;
        img.loading = "lazy";
        img.className = "panel";
        images.appendChild(img);
    });
    toggleSection("images-section", imageList.length > 0);
}

// Caminhos de imagem nos JSONs devem ser absolutos ("/assets/...").
// Aceita também "../assets/..." ou "assets/..." por segurança.
function normalizeAssetPath(src) {
    if (/^(https?:)?\/\//.test(src) || src.startsWith("/")) return src;
    return "/" + src.replace(/^(\.\.\/|\.\/)+/, "");
}

function createLink(text, href, icon) {
    const a = document.createElement("a");
    a.className = "btn btn--primary";
    a.href = href;
    a.target = "_blank";
    a.rel = "noreferrer";

    const i = document.createElement("i");
    i.className = `bi ${icon}`;
    i.setAttribute("aria-hidden", "true");
    a.appendChild(i);
    a.appendChild(document.createTextNode(text));
    return a;
}

document.addEventListener("DOMContentLoaded", loadProject);
