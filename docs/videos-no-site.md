# Vídeos no site: pausados

Desde 2 de dezembro de 2026, o site não mostra nenhum vídeo. O Gabriel tirou todos porque a qualidade ainda está abaixo do texto das propostas, e ele quer que as pessoas leiam. Os vídeos voltam depois que o método de gravação melhorar, com uma lista de vídeos e datas.

O que ficou pronto para religar:

- O componente `site/design-system/video-curto.js` + `video-curto.css` (cartão "Prefere ver em vídeo?", que abre o vídeo dentro da página e troca sozinho na data de estreia).
- `site/design-system/videos.json`, com os IDs e as datas de cada vídeo. O deploy continua carimbando a versão dele (`scripts/versao/carimbar.py`).
- O estúdio em `videos/estudio/` e a skill `novo-video`.

## Horário de estreia

Toda estreia é às 18:00 de Brasília. Brasília não tem horário de verão, então em `videos.json` isso é sempre `T21:00:00Z`. Exemplo: estreia em 15 de janeiro de 2027 às 18:00 → `"estreia": "2027-01-15T21:00:00Z"`.

## Como religar numa página

1. Confira o vídeo em `videos.json` (IDs, `estreia`, `duracao`).
2. No `<head>` da página, em PT e em EN:

   ```html
   <link rel="stylesheet" href="/design-system/video-curto.css">
   <script src="/design-system/video-curto.js" defer></script>
   ```

3. Logo depois da abertura (o `lead` ou a primeira seção), o cartão:

   ```html
   <a class="video-curto" data-video="<slug>" href="https://youtu.be/<ID>">
     <span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>
     <span><strong>Prefere ver em vídeo?</strong><span class="suave">Assista ao vídeo completo (2 min 57 s).</span></span>
   </a>
   ```

   Em inglês: `<strong>Prefer video?</strong><span class="suave">Watch the full video (2 min 57 s, in&nbsp;Portuguese).</span>`.

4. Volte com a seção "Vídeos do YouTube" na política de privacidade (PT e EN, `id="videos"`). O texto que estava lá:

   > Algumas páginas têm um cartão "Prefere ver em vídeo?". O vídeo só carrega quando você toca nele. Antes disso, nada do YouTube entra na página.
   >
   > Quando você toca, o vídeo abre aqui mesmo, pelo modo de privacidade do YouTube (youtube-nocookie.com). A partir daí, quem cuida dos dados do vídeo é o Google, pelas regras do YouTube.

   Em inglês: "Some pages have a "Prefer video?" card. The video only loads when you tap it. Before that, nothing from YouTube enters the page." e "When you tap, the video opens right here, through YouTube's privacy mode (youtube-nocookie.com). From then on, Google handles the video's data under YouTube's rules."

5. Volte com a página na lista de páginas com vídeo do `CLAUDE.md`.

## Onde os cartões estavam

| Página (PT e EN) | `data-video` | Onde ficava | Texto |
| --- | --- | --- | --- |
| `/sobre/` | `sobre` | depois da abertura | Assista ao vídeo completo (2 min 57 s). |
| `/sobre/no-que-acredito/` | `sobre` | depois da abertura | Assista ao vídeo completo (2 min 57 s). |
| `/caminho/` | `caminho` | depois do `.intro`, antes do exemplo do Gabriel | Assista ao vídeo curto do Gabriel. |
| `/projetos/reindustrializacao/` | `reindustrializacao` | no `<header>`, antes do `<gr-melhorias resumo>` | Assista ao vídeo curto do Gabriel. |
| `/projetos/cidade-esponja/` | `onde-alaga` | logo depois da abertura, antes da busca por CEP (`#minha-regiao`) | Veja como o mapa funciona em 3 minutos. |

Na Cidade esponja, quando o vídeo voltar, use um espaço abaixo do cartão (`margin-bottom: var(--espaco-4)`). O PR que tirou os vídeos tem o HTML exato de cada página (`git log -- docs/videos-no-site.md`).
