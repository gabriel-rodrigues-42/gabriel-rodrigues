---
name: novo-video
description: Produz um vídeo novo para o canal do Gabriel (roteiro, gravação em blocos no estúdio ou câmera direta, versão 16:9 + Short 9:16 e ligação no site via videos.json). Use quando ele pedir um vídeo novo, um roteiro ou a publicação de um vídeo no site.
---

# Novo vídeo do canal

Objetivo: explicar um sistema brasileiro (leis, impostos, indústria, moradia, cidades) de forma direta e concreta, como um desenvolvedor explicando para um vizinho. Quando o vídeo acompanha uma proposta, a página de referência fica em `site/projetos/<slug>/`.

## 1. Roteiro

1. Defina com o Gabriel o tema e a **pergunta central** (uma só).
2. Escreva e revise o texto com a skill `escrita-pt-br`:
   - Gancho nos primeiros 5 segundos com um fato concreto ou número que dói.
   - Frases curtas, de 8 a 20 palavras (cada frase vira legenda).
   - Explique o sistema como fluxo: como funciona hoje, onde trava, o que muda e qual crítica mais dura existe.
   - Todo número precisa de **fonte oficial e ano** (gov.br, Câmara, Senado, IBGE, TSE, Banco Central, TCU). Sem fonte, não entra.
3. **Regras de pré-campanha** (`Lei 9.504/1997, art. 36-A`): pode falar de ideias e propostas; **não pode** pedir voto, usar número de urna nem atacar pessoas ou partidos. Critique sistemas.
4. **Atenção ao que vai para `/bastidores/`:** tudo que entra em `videos/estudio/blocos.json` e `videos/estudio/roteiros/` é publicado só para leitura em `/bastidores/`. Nunca coloque dado pessoal, contato, endereço, rotina ou rascunho confidencial lá.
5. Mostre o roteiro ao Gabriel e espere aprovação antes de gravar.

## 2. Dois formatos: completo (16:9) e curto (9:16)

- **Completo (`16:9`):** explica o sistema por inteiro (2 a 10 minutos), com fontes e críticas.
- **Curto / Short (`9:16`):** gancho direto e o coração da ideia em até 1–3 minutos (pode ser um corte vertical do completo ou um resumo gravado à parte com `"resumo": true` em `videos.json`).

## 3. Gravação e montagem (Estúdio local ou edição externa)

Quando usar o estúdio em blocos (`videos/estudio/`, veja `videos/estudio/README.md`):

1. Adicione falas e animações reutilizáveis em `videos/estudio/blocos.json` e a ordem em `videos/estudio/roteiros/<slug>.json` (e `<slug>-short.json`, se houver).
2. Confira o que falta gravar:
   ```bash
   python3 videos/estudio/montar.py <slug> --falta
   ```
3. Abra o estúdio local para teleprompter, gravação, etiquetas e montagem:
   ```bash
   python3 videos/estudio/estudio.py      # http://localhost:8010
   ```
4. Monte horizontal e vertical com legendas `.srt`:
   ```bash
   python3 videos/estudio/montar.py <slug>
   ```
   Os arquivos brutos e finais ficam em `videos/estudio/midia/` (fora do Git). Para acabamento final, abra o MP4 no DaVinci Resolve ou no CapCut.

Se o Gabriel gravar e editar direto fora do estúdio (câmera/iPhone + DaVinci/CapCut), pule para o passo 4 assim que o vídeo subir no YouTube.

## 4. Ligar o vídeo no site (`videos.json`)

**Pausado:** desde 2026-12-02 o site não mostra vídeos. Só ligue um vídeo no site quando o Gabriel pedir; o passo a passo e a lista de onde os cartões estavam ficam em `docs/videos-no-site.md`. Toda estreia é às 18:00 de Brasília (`T21:00:00Z`).

1. Cadastre os IDs do YouTube em `site/design-system/videos.json`:
   ```json
   "<slug>": {
     "completo": { "id": "YOUTUBE_ID", "estreia": "YYYY-MM-DDTHH:MM:SSZ", "duracao": "3 min" },
     "curto": { "id": "YOUTUBE_SHORT_ID", "estreia": "YYYY-MM-DDTHH:MM:SSZ", "duracao": "1 min 20 s", "resumo": true }
   }
   ```
   *(Use `"anterior": "ID_ANTIGO"` em `curto` se houver um Short antigo enquanto o novo não estreia.)*
2. Na página correspondente (PT e EN), garanta o carregamento de `/design-system/video-curto.css` e `/design-system/video-curto.js` (`defer`) e o cartão `<a class="video-curto" data-video="<slug>" href="https://youtube.com/...">` logo depois da abertura. Na versão em inglês (`/en/...`), avise que o vídeo é em português.
3. Se for uma proposta nova, crie a página usando a skill `pagina-de-projeto`.
4. Abra um PR com as alterações do site (e do roteiro, se estiver no estúdio). O Cloudflare Pages gera a prévia automaticamente.
