# institutoprogredir.com.br

Site PBN (Astro 5 SSR + @astrojs/cloudflare + Supabase `network_posts`). Visual = template **Atraen** (Webflow export) clonado com o REA, traduzido para pt-BR, com conteudo do 8links.

## Estrutura
- `public/` — assets do clone (`_astro/Footer.*.css`, `_x/` fontes, `js/`, `images/`, `cms/`, `videos/`). **Gerado** por `C:\projects\Sites 8links\_atraen-clone\build_site.py` (apaga e recria `public/`).
- `src/lib/at/*.html` — templates (home, sobre, contato, blog, post, legal, servicos, svc-*) com marcadores `%%X%%`. **Gerados** pelo `build_site.py`. `render.ts` (helpers/SEO/cards) NAO e gerado.
- `src/lib/legal.ts` — textos de Privacidade e Termos. `src/lib/posts.ts`, `supabase.ts` — acesso aos posts.
- `src/pages/` — `index`, `blog` (9 por pagina, `?page=N`), `sobre`, `contato`, `privacidade`, `termos`, `servicos/` (+ `[slug]`), `[...slug]` (post em `/<slug>`), `sitemap.xml.ts`, `robots.txt.ts`. Cada pagina preenche o template e devolve `Response`.
- `src/data/*.json` — textos do 8links (home, sobre, contato, siteConfig). Mudar texto = editar o JSON.

## Regras
- URLs do SEO nao mudam: `/`, `/blog`, `/sobre`, `/contato`, `/privacidade`, `/termos`, `/<slug>`.
- Depoimentos, logos de clientes e nota/avaliacao do template foram removidos (eram ficticios). Processo, FAQ, Principios e paginas de servicos sao texto do template traduzido.
- Contato: o formulario abre o e-mail (mailto) para `contato@institutoprogredir.com.br`.
- Build: `NODE_OPTIONS=--max-old-space-size=8192 bun run build` (`astro check` estoura memoria).
