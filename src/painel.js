import { OBR, catalogo, abrir, mostrarATodos, esc } from "./comum.js";
import { lista } from "./lista.js";

OBR.onReady(async () => {
  const souGM = (await OBR.player.getRole()) === "GM";
  const paginas = await catalogo();
  const extra = souGM
    ? (p, a) => `<button class="mini" data-acao="mostrar" data-p="${esc(p)}" data-a="${esc(a)}" title="Mostrar aos jogadores">Mostrar</button>`
    : null;
  const el = document.getElementById("lista");
  el.addEventListener("click", (e) => {
    const b = e.target.closest('[data-acao="mostrar"]');
    if (b) { mostrarATodos(b.dataset.p, b.dataset.a || null); OBR.notification.show("Página aberta para todos na sala."); }
  });
  document.getElementById("dica").textContent = souGM
    ? "Toque para abrir só para você. “Mostrar” abre para todos na sala."
    : "Toque numa página para abrir.";
  lista(el, document.getElementById("busca"), paginas, souGM, async (p, a) => { await abrir(p, a); OBR.action.close(); }, extra);
});
