
function getProjectSlug() {
    const params = new URLSearchParams(window.location.search);
    return params.get("proj");
}

async function loadProject() {
    const slug = getProjectSlug();

    if (!slug) {
        window.location.href = "/projects/404.html";
        return;
    }

    try {
        const res = await fetch(`/assets/projects/info/${slug}.json`);
        if (!res.ok) {
            window.location.href = "/projects/404.html";
            return;
        }

        const data = await res.json();

        renderProject(data, slug);
    } catch {
        window.location.href = "/projects/404.html";
    }
}

function renderProject(p, slug) {
    document.title = `Projeto | ${p.title}`;

    document.getElementById("header-title").textContent = "Detalhes do Projeto: " + p.title;

    document.getElementById("title").textContent = p.title;
    document.getElementById("summary").textContent = p.summary;
    document.getElementById("status").textContent = p.status;

    // stack
    const stack = document.getElementById("stack");
    stack.innerHTML = "";
    (p.stack ?? []).forEach(t => {
        const span = document.createElement("span");
        span.className = "tag";
        span.textContent = t;
        stack.appendChild(span);
    });

    // links
    const links = document.getElementById("links");
    links.innerHTML = "";

    if (p.links?.repo) {
        links.appendChild(createLink("Repositório", p.links.repo));
    }
    if (p.links?.docs) {
        links.appendChild(createLink("Docs", p.links.docs));
    }
    if (p.links?.demo) {
        links.appendChild(createLink("Demo", p.links.demo));
    }

    // features
    const ul = document.getElementById("features");
    ul.innerHTML = "";
    (p.features ?? []).forEach(f => {
        const li = document.createElement("li");
        li.textContent = f;
        ul.appendChild(li);
    });

    // imagens
    const images = document.getElementById("images");
    images.innerHTML = "";

    (p.images ?? []).forEach(src => {
        const img = document.createElement("img");
        img.src = src;
        img.className = "panel";
        img.style.padding = "0";
        img.style.overflow = "hidden";
        images.appendChild(img);
    });
}

function createLink(text, href) {
    const a = document.createElement("a");
    a.className = "btn btn--primary";
    a.href = href;
    a.target = "_blank";
    a.rel = "noreferrer";
    a.textContent = text;
    return a;
}

document.addEventListener("DOMContentLoaded", loadProject);