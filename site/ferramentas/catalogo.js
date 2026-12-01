// Catálogo de ferramentas verificadas e ideias abertas (/ferramentas/ e /en/ferramentas/).
// Toda ferramenta entra aqui só depois de conferida item por item, com a data da auditoria.
// Os blocos entre /* JSON:INICIO */ e /* JSON:FIM */ usam JSON padrão para scripts/busca/gerar_indice.py ler sem esforço.

window.FERRAMENTAS = /* JSON:FERRAMENTAS:INICIO */ [
  {
    "id": "fato-carimbado",
    "destaque": true,
    "selo": "dados-abertos",
    "auditado_em": "2026-12-01",
    "url": "https://fatocarimbado.com.br/mandato/",
    "url_metodologia": "https://fatocarimbado.com.br/metodologia",
    "url_codigo": "",
    "criador": "Gabriel Ecard",
    "indicado_por": "@psi.sartorelli (Threads)",
    "feita_aqui": false,
    "tema": "mandatos",
    "nome": { "pt": "Fato Carimbado", "en": "Fato Carimbado" },
    "resumo": {
      "pt": "Mostra presença, votos, gastos, emendas e promessas dos 1.655 eleitos de 2026, com o link do órgão oficial ao lado de cada número.",
      "en": "Shows attendance, floor votes, expenses, budget amendments and promises for Brazil's 1,655 officials elected in 2026, with official source links on every figure."
    },
    "nota_curta": {
      "pt": "4/5 critérios · falta abrir o código",
      "en": "4/5 criteria · source code still closed"
    },
    "por_que_importa": {
      "pt": "Reúne num lugar simples dados espalhados por TSE, Câmara, Senado, Portal da Transparência, Tesouro Nacional, STF, STJ e TCU. Qualquer pessoa confere o que quem ela elegeu está fazendo sem depender de recorte de rede social.",
      "en": "Brings together data scattered across Brazil's electoral court (TSE), Congress, Transparency Portal, Treasury and higher courts. Anyone can check what elected officials actually do without relying on social-media clips."
    },
    "o_que_falta": {
      "pt": "O site usa GitHub nos bastidores, mas o código-fonte ainda não está aberto num repositório público. Se o código for publicado com licença aberta, sobe para o selo máximo na próxima revisão.",
      "en": "The project uses GitHub internally, but its source code is not yet in a public repository. If the code is opened under an open-source license, it moves up to the top seal on the next review."
    },
    "fontes": "TSE, Câmara, Senado, CGU, Tesouro Nacional, STF, STJ, TCU, IBGE e MEC",
    "criterios": {
      "fonte_oficial": true,
      "metodologia": true,
      "privacidade": true,
      "sem_partidarismo": true,
      "codigo_aberto": false
    }
  },
  {
    "id": "querido-diario",
    "destaque": false,
    "selo": "codigo-aberto",
    "auditado_em": "2026-12-01",
    "url": "https://queridodiario.ok.org.br/",
    "url_metodologia": "https://queridodiario.ok.org.br/sobre",
    "url_codigo": "https://github.com/okfn-brasil/querido-diario",
    "licenca": "MIT",
    "criador": "Open Knowledge Brasil",
    "indicado_por": "Curadoria inicial",
    "feita_aqui": false,
    "tema": "dados-publicos",
    "nome": { "pt": "Querido Diário", "en": "Querido Diário" },
    "resumo": {
      "pt": "Abre os Diários Oficiais dos municípios brasileiros para busca simples e API pública, libertando contratos e licitações de PDFs fechados.",
      "en": "Opens Brazilian municipal official gazettes for full-text search and public API access, freeing public contracts and tenders from locked PDFs."
    },
    "nota_curta": {
      "pt": "5/5 critérios · licença MIT",
      "en": "5/5 criteria · MIT license"
    },
    "por_que_importa": {
      "pt": "Quase toda decisão de prefeitura nasce no Diário Oficial, mas procurar um contrato ou nomeação num PDF diário é quase impossível. O projeto transforma esse arquivo em dado aberto pesquisável por qualquer cidadão, jornalista ou programador.",
      "en": "Almost every city hall decision is published in a municipal gazette, yet searching daily PDFs is nearly impossible. The project turns those gazettes into open, searchable data for citizens, journalists and developers."
    },
    "o_que_falta": {
      "pt": "Ainda depende de voluntários e raspadores para cobrir todos os 5.571 municípios do país, porque muitas prefeituras mudam o formato do site sem aviso.",
      "en": "Coverage of all 5,571 Brazilian municipalities still relies on volunteers maintaining scrapers, because many city halls change their website format without notice."
    },
    "fontes": "Diários Oficiais das prefeituras brasileiras",
    "criterios": {
      "fonte_oficial": true,
      "metodologia": true,
      "privacidade": true,
      "sem_partidarismo": true,
      "codigo_aberto": true
    }
  },
  {
    "id": "brasil-io",
    "destaque": false,
    "selo": "codigo-aberto",
    "auditado_em": "2026-12-01",
    "url": "https://brasil.io/",
    "url_metodologia": "https://brasil.io/manifesto/",
    "url_codigo": "https://github.com/turicas/brasil.io",
    "licenca": "GPL-3.0",
    "criador": "Álvaro Justen (Turicas) e voluntários",
    "indicado_por": "Curadoria inicial",
    "feita_aqui": false,
    "tema": "dados-publicos",
    "nome": { "pt": "Brasil.IO", "en": "Brasil.IO" },
    "resumo": {
      "pt": "Transforma bases públicas difíceis de ler (sócios de empresas na Receita Federal, gastos diretos e TSE) em tabelas limpas e baixáveis.",
      "en": "Turns hard-to-use public datasets (corporate ownership from the tax authority, direct federal spending and TSE records) into clean downloadable tables."
    },
    "nota_curta": {
      "pt": "5/5 critérios · licença GPL-3.0",
      "en": "5/5 criteria · GPL-3.0 license"
    },
    "por_que_importa": {
      "pt": "Muitos dados públicos existem por lei, mas chegam quebrados, gigantes ou em formatos que ninguém consegue abrir no computador de casa. O Brasil.IO limpa, documenta e entrega tudo pronto para cruzamento.",
      "en": "Many public datasets exist by law, but arrive broken, huge or in formats nobody can open on a home computer. Brasil.IO cleans, documents and publishes them ready for analysis."
    },
    "o_que_falta": {
      "pt": "Manter servidores e atualizar bases gigantes custa dinheiro; parte das tabelas depende de apoio da comunidade para continuar em dia.",
      "en": "Hosting and updating large datasets costs money; several tables depend on community funding to stay up to date."
    },
    "fontes": "Receita Federal, TSE, Portal da Transparência e cartórios",
    "criterios": {
      "fonte_oficial": true,
      "metodologia": true,
      "privacidade": true,
      "sem_partidarismo": true,
      "codigo_aberto": true
    }
  },
  {
    "id": "partidos",
    "destaque": false,
    "selo": "codigo-aberto",
    "auditado_em": "2026-12-01",
    "url": "/partidos/",
    "url_en": "/en/partidos/",
    "url_metodologia": "/partidos/#faq",
    "url_codigo": "https://github.com/gabriel-rodrigues-42/gabriel-rodrigues/tree/main/site/partidos",
    "licenca": "Código aberto",
    "criador": "Gabriel Rodrigues",
    "indicado_por": "Feita por aqui",
    "feita_aqui": true,
    "tema": "mandatos",
    "nome": { "pt": "Qual partido vota como você?", "en": "Which party votes like you?" },
    "resumo": {
      "pt": "Dez votações nominais da Câmara (2023 a 2025) para você comparar suas escolhas com o voto real de cada partido, sem guardar respostas.",
      "en": "Ten roll-call votes in Brazil's Chamber of Deputies (2023 to 2025) to compare your choices with how each party really voted, without storing answers."
    },
    "nota_curta": {
      "pt": "5/5 critérios · feita por aqui",
      "en": "5/5 criteria · built here"
    },
    "por_que_importa": {
      "pt": "Troca discurso de campanha por voto registrado em Plenário. Tudo roda no seu navegador, com script de coleta aberto e registro público no GitHub.",
      "en": "Replaces campaign speeches with recorded floor votes. Everything runs in your browser, with open collection scripts and public logs on GitHub."
    },
    "o_que_falta": {
      "pt": "Cobre apenas a Câmara dos Deputados federal; ainda não inclui Senado, Assembleias Estaduais nem Câmaras de Vereadores.",
      "en": "Covers only the federal Chamber of Deputies; it does not yet include the Senate, state assemblies or city councils."
    },
    "fontes": "API de Dados Abertos da Câmara dos Deputados",
    "criterios": {
      "fonte_oficial": true,
      "metodologia": true,
      "privacidade": true,
      "sem_partidarismo": true,
      "codigo_aberto": true
    }
  }
] /* JSON:FERRAMENTAS:FIM */;

window.IDEIAS_FERRAMENTAS = /* JSON:IDEIAS:INICIO */ [
  {
    "id": "onde-alaga-brasil",
    "pilares": ["cidade-esponja"],
    "titulo": {
      "pt": "Mapa de alagamentos por CEP para qualquer cidade",
      "en": "Flood map by street or postal code for any city"
    },
    "descricao": {
      "pt": "Pegar o código aberto do Onde alaga (feito para Goiânia) e adaptar para outras capitais com dados da Defesa Civil, registros de moradores e previsão de chuva.",
      "en": "Take the open-source code of Onde alaga (built for Goiânia) and adapt it to other cities using civil-defense records, resident reports and rainfall forecasts."
    },
    "dados": {
      "pt": "Defesa Civil municipal, OpenStreetMap e previsão aberta (Open-Meteo).",
      "en": "Local civil defense, OpenStreetMap and open rainfall forecasts (Open-Meteo)."
    },
    "link_ref": "https://github.com/gabriel-rodrigues-42/onde-alaga",
    "link_ref_texto": { "pt": "Ver código-base (Onde alaga)", "en": "See starter repo (Onde alaga)" }
  },
  {
    "id": "emenda-na-rua",
    "pilares": ["partidos"],
    "titulo": {
      "pt": "Rastreador de emendas por escola, posto e obra no mapa",
      "en": "Parliamentary earmark tracker by school, clinic and public work"
    },
    "descricao": {
      "pt": "Cruzar quem mandou a emenda parlamentar com o andamento físico da obra no Obrasgov.br, para o morador ver se o dinheiro virou entrega na sua cidade.",
      "en": "Match each parliamentary earmark with physical construction progress in Obrasgov.br, so residents can see whether the money became a finished project."
    },
    "dados": {
      "pt": "Portal da Transparência (CGU), Obrasgov.br e IBGE.",
      "en": "CGU Transparency Portal, Obrasgov.br and IBGE."
    }
  },
  {
    "id": "calculadora-cartorio-uf",
    "pilares": ["cartorio-digital"],
    "titulo": {
      "pt": "Comparador de custo real de cartório e ITBI por estado",
      "en": "Real notary and property-transfer tax comparator by state"
    },
    "descricao": {
      "pt": "A pessoa digita o valor do imóvel e a cidade e vê quanto vai para ITBI, fundos estaduais e cartório, com o link da tabela oficial de cada Tribunal de Justiça.",
      "en": "Enter a property price and city to see how much goes to municipal transfer tax, state funds and notary fees, linked to each state court's official fee table."
    },
    "dados": {
      "pt": "Tabelas de emolumentos dos Tribunais de Justiça e leis municipais de ITBI.",
      "en": "Official state court notary fee schedules and municipal transfer-tax laws."
    },
    "link_ref": "/projetos/cartorio-digital/",
    "link_ref_en": "/en/projetos/cartorio-digital/",
    "link_ref_texto": { "pt": "Ver referência de Goiânia", "en": "See the Goiânia example" }
  }
] /* JSON:IDEIAS:FIM */;
