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
  await OBR.modal.open({ id: VISOR, url: url(`visor.html?${q}`), width: 1180, height: 860 });
}

export async function mostrarATodos(pagina, ancora) {
  await OBR.broadcast.sendMessage(CANAL, { pagina, ancora: ancora || null }, { destination: "ALL" });
}

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
