const list = document.getElementById("list");
const filter = document.getElementById("filter");
const groups = document.getElementById("groups");

function el(tag, attrs, ...children) {
  const e = Object.assign(document.createElement(tag), attrs || {});
  e.append(...children);
  return e;
}

function card(ex) {
  const code = el("code", { textContent: "Loading…" });
  const copy = el("button", { type: "button", textContent: "Copy" });
  copy.addEventListener("click", async () => {
    await navigator.clipboard.writeText(code.textContent);
    copy.textContent = "Copied";
    setTimeout(() => (copy.textContent = "Copy"), 1500);
  });
  const path = "examples/" + ex.file;
  fetch(path)
    .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
    .then((t) => (code.textContent = t.trimEnd()))
    .catch(() => (code.textContent = "Could not load " + path));
  const article = el("article", { id: ex.file.replace(/\.yaml$/, "") },
    el("h3", null, ex.title),
    el("p", null, ex.text),
    ex.needs ? el("p", { className: "needs" }, el("strong", null, "Needs: "), ex.needs) : "",
    el("div", { className: "bar" },
      el("code", { textContent: "kubectl apply -f " + ex.file }),
      el("span", null, el("a", { href: path, textContent: "Raw" }), copy)),
    el("pre", null, code));
  article.dataset.search = [ex.group, ex.title, ex.text, ex.file].join(" ").toLowerCase();
  return article;
}

for (const name of [...new Set(EXAMPLES.map((e) => e.group))]) {
  const id = "group-" + name.toLowerCase();
  groups.append(el("a", { href: "#" + id, textContent: name }));
  const section = el("section", { id }, el("h2", null, name));
  for (const ex of EXAMPLES.filter((e) => e.group === name)) section.append(card(ex));
  list.append(section);
}

filter.addEventListener("input", () => {
  const q = filter.value.trim().toLowerCase();
  for (const section of list.children) {
    let shown = 0;
    for (const a of section.querySelectorAll("article")) {
      // the YAML is searched too, so "retries" or "PeerAuthentication" find their example
      const hit = !q || a.dataset.search.includes(q) || a.querySelector("pre").textContent.toLowerCase().includes(q);
      a.hidden = !hit;
      shown += hit;
    }
    section.hidden = !shown;
  }
});
