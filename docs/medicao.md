# Medição: eventos do GA4

O site manda eventos para o Google Analytics 4 pelo Google Tag Manager (contêiner `GTM-KQKJVCCZ`).
Só manda depois que a pessoa toca em **Sim** na pílula "Posso contar as visitas?". Sem o Sim, nada vai para o Google.

Nenhum evento leva dado pessoal: nada de nome, email, cidade nem valores digitados no simulador.
Vai só o nome do evento, a página e, quando faz sentido, de qual proposta ele veio.

## Eventos

| Evento | Quando | Parâmetros |
|---|---|---|
| `apoio_proposta` | A pessoa toca no polegar de uma proposta e o servidor confirma | `proposta` (slug, ex.: `cidade-esponja`) |
| `apoio_enviado` | O formulário "Acredita que eu devo tentar?" da página inicial é enviado | nenhum |
| `voto_lema` | A pessoa vota num dos dois lemas | `opcao` (`entrega` ou `conversa`) |
| `share` | A pessoa compartilha (nome recomendado pelo Google) | `method`, `content_type`, `item_id` |
| `simulador_fsri_inicio` | Primeiro toque no simulador do FSRI | nenhum |
| `simulador_fsri_resultado` | O simulador mostra o resultado pela primeira vez | `origem` (`propria` ou `link`), `regras_ok` (`sim`/`nao`), `porta` (`grande`/`menor`) |
| `galeria_variante` | A galeria de propostas carrega (teste A/B 50/50 entre grade compacta e lista) | `variante` (`grade` ou `lista`), `origem` (`ab`, `escolha` ou `link`) |
| `galeria_abrir_proposta` | A pessoa abre uma proposta pela galeria | `proposta` (slug), `variante` (`grade` ou `lista`) |
| `galeria_trocar_modo` | A pessoa alterna manualmente entre Grade e Lista | `para` (`grade` ou `lista`) |

Todo evento leva também `idioma` (`pt` ou `en`).

`share`:
- `method`: `whatsapp`, `threads`, `facebook`, `x`, `nativo` (menu de compartilhar do celular), `copiar_link` ou `imagem` (baixou a imagem).
- `content_type`: `proposta`, `frase` (frases da cannabis), `simulador_fsri`, `caminho`, `apoio_numero` (cartão "Apoio nº") ou `pagina`.
- `item_id`: o caminho da página (ex.: `/projetos/cidade-esponja/`).

Links de WhatsApp, Threads, Facebook e X que já estão no HTML contam sozinhos (`moldura.js`).
Para mudar o `content_type` de um bloco, ponha `data-medir-tipo="..."` nele.

## No código

```js
window.grMedir?.("nome_do_evento", { parametro: "valor" });   // qualquer evento
window.grCompartilhou?.("whatsapp", "proposta");              // atalho para share
```

As duas funções ficam em `site/design-system/moldura.js` e não fazem nada sem o aceite.
Evento novo? Ponha na tabela acima, no gatilho do GTM e na página de privacidade se mudar o que é contado.

## Ligar no Google Tag Manager (uma vez)

1. Abra [tagmanager.google.com](https://tagmanager.google.com) e entre no contêiner `GTM-KQKJVCCZ`.
2. **Variáveis** → Variáveis definidas pelo usuário → Nova → **Variável da camada de dados**. Crie uma para cada nome: `proposta`, `opcao`, `method`, `content_type`, `item_id`, `origem`, `regras_ok`, `porta`, `variante`, `para`, `idioma`. Dê o mesmo nome à variável (ex.: `dlv proposta`).
3. **Acionadores** → Novo → **Evento personalizado**. Nome do evento:
   `^(apoio_proposta|apoio_enviado|voto_lema|share|simulador_fsri_inicio|simulador_fsri_resultado|galeria_variante|galeria_abrir_proposta|galeria_trocar_modo)$`
   e marque **Usar correspondência de expressão regular**. Nome do acionador: "Eventos do site".
4. **Tags** → Nova → **Google Analytics: evento do GA4**.
   - ID de medição: o mesmo `G-...` da tag do Google que já existe no contêiner.
   - Nome do evento: `{{Event}}` (variável interna; se não aparecer, ative em Variáveis → Configurar → Event).
   - Parâmetros do evento: uma linha por variável do passo 2 (nome `proposta`, valor `{{dlv proposta}}`, e assim por diante).
   - Acionamento: "Eventos do site".
5. Toque em **Visualizar**, abra gabriel-rodrigues.com, toque em **Sim** na pílula e apoie uma proposta. O evento `apoio_proposta` tem que aparecer na lista do Tag Assistant.
6. **Enviar** → **Publicar**.

## Eventos-chave no GA4

1. Em [analytics.google.com](https://analytics.google.com): **Administrador** → **Eventos-chave** → **Novo evento-chave**.
2. Crie três, com o nome exato: `apoio_enviado`, `apoio_proposta` e `share`.
   Dá para criar antes de o evento aparecer. Os números começam a contar a partir daí.
3. Para ver de qual proposta veio cada apoio: **Administrador** → **Definições personalizadas** → **Criar dimensão personalizada**, escopo **Evento**, para `proposta`, `content_type`, `method` e `origem`.
   Sem isso, o GA4 conta o evento, mas não mostra o parâmetro nos relatórios.

Os eventos aparecem em **Relatórios** → **Tempo real** na hora e nos relatórios normais em até 24 horas.

## Tirar as suas próprias visitas

O jeito mais simples: em cada navegador seu (celular e computador), toque em **Não** na pílula de cookies.
Se já tocou em Sim, use o link "Cookies" no rodapé e escolha Não. Aí o site não manda nada do seu aparelho.

Para tirar também o Wi-Fi de casa (outras pessoas da casa, por exemplo):
1. GA4 → **Administrador** → **Fluxos de dados** → o fluxo do site → **Configurar tag** → **Mostrar mais** → **Definir tráfego interno**.
2. Crie uma regra com o IP de casa (veja em qualquer site "qual é meu IP"). O IP do celular no 4G/5G muda, por isso o Não na pílula funciona melhor.
3. **Administrador** → **Filtros de dados** → "Internal Traffic" → mude de **Teste** para **Ativo**.
