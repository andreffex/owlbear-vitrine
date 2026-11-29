import { OBR, ID, META, CANAL, url, abrir, mostrarATodos } from "./comum.js";

const temVinculo = { key: ["metadata", META], value: undefined, operator: "!=" };

OBR.onReady(() => {
  OBR.broadcast.onMessage(CANAL, (e) => {
    const d = e.data || {};
    if (d.pagina) abrir(d.pagina, d.ancora);
  });

  OBR.contextMenu.create({
    id: `${ID}/abrir`,
    icons: [{ icon: url("icones/abrir.svg"), label: "Abrir página", filter: { max: 1, every: [temVinculo] } }],
    onClick: (ctx) => { const v = ctx.items[0].metadata[META]; abrir(v.pagina, v.ancora); },
  });

  OBR.contextMenu.create({
    id: `${ID}/mostrar`,
    icons: [{ icon: url("icones/mostrar.svg"), label: "Mostrar aos jogadores", filter: { max: 1, roles: ["GM"], every: [temVinculo] } }],
    onClick: (ctx) => { const v = ctx.items[0].metadata[META]; mostrarATodos(v.pagina, v.ancora); },
  });

  OBR.contextMenu.create({
    id: `${ID}/vincular`,
    icons: [{ icon: url("icones/vincular.svg"), label: "Vincular página", filter: { max: 1, roles: ["GM"] } }],
    onClick: (ctx, elementId) => {
      OBR.popover.open({
        id: `${ID}/vincular`,
        url: url(`vincular.html?item=${encodeURIComponent(ctx.items[0].id)}`),
        width: 380, height: 520, anchorElementId: elementId,
      });
    },
  });

  OBR.contextMenu.create({
    id: `${ID}/desvincular`,
    icons: [{ icon: url("icones/desvincular.svg"), label: "Remover vínculo", filter: { roles: ["GM"], every: [temVinculo] } }],
    onClick: (ctx) => {
      OBR.scene.items.updateItems(ctx.items.map((i) => i.id), (its) => { for (const i of its) delete i.metadata[META]; });
    },
  });
});
