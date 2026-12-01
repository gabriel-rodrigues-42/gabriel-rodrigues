---
name: pagina-de-projeto
description: Cria uma página de projeto em site/projetos/ explicando um sistema brasileiro, onde ele trava e a proposta de melhoria, com dados, fontes e vídeo. Use quando o Gabriel pedir uma página de proposta nova ou depois de um vídeo novo.
---

# Página de projeto

Cada página é uma referência pública: alguém deve conseguir entender o problema, conferir as fontes e criticar a proposta sem precisar ver o vídeo.

1. Copie `site/projetos/_modelo/` para `site/projetos/<slug>/` (o mesmo slug do vídeo, se houver).
2. Troque tudo que está entre `[colchetes]` e **apague** `<meta name="robots" content="noindex">` e o comentário de MODELO.
3. Estrutura e design system (`CLAUDE.md`):
   - Carregue `/design-system/proposta.css` antes do `pagina.css` da página; use `.ato`, `.resumo` + `.trilha`, `.numeros`, `.fluxo`, `.critica` e `<details class="aprofundar">` para leitura em camadas (como em `/projetos/reindustrializacao/`).
   - Toda página nova leva `<gr-cabecalho>`, uma palavra com `.destaque` no `<h1>`, `<gr-apoiar>`, `<gr-contribuir>` e `<gr-rodape>`.
   - Nunca escreva `?v=` nos `<link>` e `<script>` (o deploy carimba sozinho). Cores só por variáveis de `tokens.css` com contraste AA.
4. Conteúdo (escreva e revise com a skill `escrita-pt-br`):
   - **Como funciona hoje**: o sistema como fluxo (quem faz o quê, em que ordem, onde trava).
   - **Os números**: no máximo 3 por seção, cada um com fonte oficial e ano.
   - **O que proponho**: mudança concreta em linguagem simples e quem é afetado.
   - **Críticas e respostas**: enfrente as objeções mais duras com honestidade.
   - **Como medir**: indicador público e prazo de revisão.
   - **Fontes**: links oficiais completos.
   - **Vídeo (opcional):** cadastre o vídeo em `site/design-system/videos.json` e use `<a class="video-curto" data-video="<slug>" href="...">` (com `video-curto.css` e `video-curto.js`). Se não houver vídeo ainda, não inclua o bloco.
5. Regras de pré-campanha (`Lei 9.504/1997, art. 36-A`): sem pedido de voto, sem número de urna, sem ataque a pessoas ou partidos. Critique sistemas.
6. Integração no site:
   - Adicione a proposta em `site/projetos/propostas.js` (`pt` e `en`, `tipo`, `fase` de 1 a 4).
   - Desenhe a miniatura SVG plana (sem massinha nem 3D) em `scripts/miniaturas/desenhar.py`, registre em `DESENHOS` e rode `python3 scripts/miniaturas/desenhar.py <slug>`.
   - Acrescente o link na lista sem JavaScript dentro de `<gr-propostas>` em `site/projetos/index.html` e `site/en/projetos/index.html`.
   - Atualize `site/sitemap.xml` (PT e EN com `xhtml:link`), `site/llms.txt` e a tabela de referência em `scripts/seo/aplicar.py`.
7. Versão em inglês no mesmo PR: crie `site/en/projetos/<slug>/index.html` (`<html lang="en">`, canonical e `og:url` em `/en/`, `og:locale` `en_US` com `og:locale:alternate` `pt_BR`, `hreflang`, e aviso se o vídeo for em português).
8. Confira localmente (`python3 -m http.server 8000 -d site`) em largura de 390px sem rolagem lateral e teste o índice de busca (`python3 scripts/busca/gerar_indice.py`).
9. Abra um PR; o Cloudflare Pages gera a prévia automaticamente.
