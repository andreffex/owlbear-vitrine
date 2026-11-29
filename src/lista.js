import { esc, norm } from "./comum.js";
// Desenha a lista de páginas (e lojas/seções) com busca. onEscolher(pagina, ancora)
export function lista(el, busca, paginas, souGM, onEscolher, extra) {
  const desenhar = () => {
    const w = norm(busca.value).split(/\s+/).filter(Boolean);
    const ok = (t) => w.every((x) => norm(t).includes(x));
    const grupos = {};
    for (const p of paginas) {
      if (!p.publico && !souGM) continue;
      const anc = (p.ancoras || []).filter((a) => ok(`${p.titulo} ${a.titulo}`));
      const mostraP = ok(`${p.titulo} ${p.grupo || ""}`) || anc.length;
      if (!mostraP) continue;
      (grupos[p.grupo || "Geral"] ||= []).push({ p, anc: w.length ? anc : p.ancoras || [] });
    }
    let h = "";
    for (const [g, itens] of Object.entries(grupos)) {
      h += `<div class="grp">${esc(g)}</div>`;
      for (const { p, anc } of itens) {
        h += `<div class="pg"><button class="it pr" data-p="${esc(p.id)}"><span>${esc(p.titulo)}</span>${p.publico ? "" : '<span class="gm">só mestre</span>'}</button>${extra ? extra(p.id, "") : ""}</div>`;
        if (anc.length) {
          const aberto = w.length ? " open" : "";
          h += `<details class="sub"${aberto}><summary>${anc.length} seções</summary>` +
            anc.map((a) => `<div class="pg"><button class="it" data-p="${esc(p.id)}" data-a="${esc(a.id)}">${esc(a.titulo)}</button>${extra ? extra(p.id, a.id) : ""}</div>`).join("") +
            `</details>`;
        }
      }
    }
    el.innerHTML = h || '<p class="vazio">Nada encontrado.</p>';
  };
  busca.addEventListener("input", desenhar);
  el.addEventListener("click", (e) => {
    const b = e.target.closest("[data-p]");
    if (b && !b.dataset.acao) onEscolher(b.dataset.p, b.dataset.a || null, b);
  });
  desenhar();
}
