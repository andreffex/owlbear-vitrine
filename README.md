# Vitrine — extensão do Owlbear Rodeo

Abre páginas HTML (lojas, handouts, fichas) dentro do Owlbear Rodeo.

**Instalar na sala:** Extensões → Adicionar → cole `https://andreffex.github.io/owlbear-vitrine/manifest.json`

## Como usar
- **Painel (botão Vitrine na barra):** lista as páginas e as seções (lojas). Toque para abrir só para você. O mestre tem o botão **Mostrar**, que abre a página para todos na sala.
- **Botão direito num item do mapa (mestre):** *Vincular página* liga o item a uma página ou loja. Depois, *Abrir página* abre e *Mostrar aos jogadores* abre para todos. *Remover vínculo* desfaz.

## Adicionar páginas
1. Coloque o arquivo `.html` em `paginas/`.
2. Registre em `paginas/catalogo.json` (`id`, `titulo`, `grupo`, `arquivo`, `publico`, `ancoras`).
   - `publico: false` esconde a página da lista dos jogadores (o arquivo continua acessível por link).
   - `ancoras` são seções que a página abre pelo `#id` (ex.: `#loja-2-1`).
   - `arquivo` também aceita um link completo `https://...` de outro site, se ele permitir abrir dentro de outra página.

## Código
Fontes em `src/`, gerados em `js/` com `npm install && npm run build`.
