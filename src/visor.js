import { OBR, VISOR, catalogo, url, mostrarATodos, esc } from "./comum.js";

OBR.onReady(async () => {
  const q = new URLSearchParams(location.search);
  const pid = q.get("p"), anc = q.get("a");
  const p = (await catalogo()).find((x) => x.id === pid);
  const titulo = document.getElementById("titulo");
  const frame = document.getElementById("frame");
  if (!p) { titulo.textContent = "Página não encontrada"; return; }
  const sec = p.ancoras?.find((a) => a.id === anc);
  titulo.innerHTML = esc(p.titulo) + (sec ? ` <small>${esc(sec.titulo)}</small>` : "");
  const destino = /^https?:/.test(p.arquivo) ? p.arquivo : url(p.arquivo);
  frame.src = destino + (anc ? `#${anc}` : "");
  if ((await OBR.player.getRole()) === "GM") {
    const b = document.getElementById("mostrar");
    b.hidden = false;
    b.onclick = () => { mostrarATodos(pid, anc); OBR.notification.show("Aberta para todos na sala."); };
  }
  document.getElementById("fechar").onclick = () => OBR.modal.close(VISOR);
});
