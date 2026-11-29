import { OBR, ID, META, catalogo } from "./comum.js";
import { lista } from "./lista.js";

OBR.onReady(async () => {
  const item = new URLSearchParams(location.search).get("item");
  const paginas = await catalogo();
  const [it] = await OBR.scene.items.getItems([item]);
  const atual = it?.metadata?.[META];
  if (atual) {
    const p = paginas.find((x) => x.id === atual.pagina);
    const a = p?.ancoras?.find((x) => x.id === atual.ancora);
    document.getElementById("atual").textContent = `Vinculado a: ${p ? p.titulo : atual.pagina}${a ? " · " + a.titulo : ""}`;
  }
  lista(document.getElementById("lista"), document.getElementById("busca"), paginas, true, async (pagina, ancora) => {
    await OBR.scene.items.updateItems([item], (its) => { for (const i of its) i.metadata[META] = { pagina, ancora }; });
    await OBR.notification.show("Página vinculada. Botão direito no item → Abrir página.");
    await OBR.popover.close(`${ID}/vincular`);
  });
});
