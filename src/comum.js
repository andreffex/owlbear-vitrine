import OBR from "@owlbear-rodeo/sdk";
export { OBR };
export const ID = "com.andreffex.vitrine";
export const META = `${ID}/vinculo`;
export const CANAL = `${ID}/mostrar`;
export const VISOR = `${ID}/visor`;
export const base = new URL("./", location.href);
export const url = (p) => new URL(p, base).href;

let cache;
export async function catalogo() {
  if (!cache) {
    const r = await fetch(url("paginas/catalogo.json"), { cache: "no-cache" });
    cache = (await r.json()).paginas;
  }
  return cache;
}

export async function abrir(pagina, ancora) {
  const q = new URLSearchParams({ p: pagina });
  if (ancora) q.set("a", ancora);
  let w = 1180, h = 860;
  try {
    const [vw, vh] = await Promise.all([OBR.viewport.getWidth(), OBR.viewport.getHeight()]);
    w = Math.min(w, Math.floor(vw * 0.94)); h = Math.min(h, Math.floor(vh * 0.92));
  } catch (e) {}
  await OBR.modal.open({ id: VISOR, url: url(`visor.html?${q}`), width: w, height: h });
}

export async function mostrarATodos(pagina, ancora) {
  await OBR.broadcast.sendMessage(CANAL, { pagina, ancora: ancora || null }, { destination: "ALL" });
}

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
