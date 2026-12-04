"""Ajusta título, descrição e dados estruturados das páginas para a busca do Google.

Uso único (PR de SEO, 2026-11-28), guardado para servir de referência: os textos ficam
no HTML de cada página, que continua sendo a fonte. Rode de novo só se mudar a tabela.

Títulos e descrições usam as palavras que as pessoas buscam ("alagamento em Goiânia",
"regulação da maconha no Brasil"), sem promessa que a página não cumpre.
Título com até ~65 caracteres (sem a marca quando não cabe) e descrição com até ~155, para o Google não cortar no meio da frase.
"""
import json, pathlib, re, subprocess, sys

RAIZ = pathlib.Path(__file__).resolve().parents[2] / "site"
SITE = "https://gabriel-rodrigues.com"
MARCA = " · Gabriel Rodrigues"

# caminho: (título completo, descrição)
PAGINAS = {
    "/": ("Gabriel Rodrigues · Propostas para o Brasil, abertas à sua revisão",
          "Gabriel Rodrigues, desenvolvedor de software em Goiânia (GO), estuda propostas para melhorar o Brasil com o jeito de trabalhar da engenharia de software."),
    "/en/": ("Gabriel Rodrigues · Proposals for Brazil, open to your review",
             "Gabriel Rodrigues, a software developer in Goiânia, Brazil, studies ideas and proposals to improve Brazil with the mindset of software engineering."),
    "/sobre/": ("Quem é Gabriel Rodrigues: de Inhumas para o mundo e de volta",
                "Nasceu em Inhumas, trabalhou anos na Europa com software, voltou para Goiás e mora em Goiânia. Quer levar a engenharia de software para a política."),
    "/en/sobre/": ("Who is Gabriel Rodrigues: from Inhumas to the world and back",
                   "Born in Inhumas, he worked in software in Europe for years, came back to Goiás and lives in Goiânia. He wants to bring software engineering into politics."),
    "/sobre/no-que-acredito/": (None,
        "O que Gabriel Rodrigues pensa sobre Deus e religião: o planeta é mais velho que as religiões, e o nosso trabalho é buscar conhecimento juntos."),
    "/en/sobre/no-que-acredito/": (None,
        "What Gabriel Rodrigues thinks about God and religion: the planet is older than every religion, and our job is to seek knowledge together."),
    "/projetos/": ("Propostas para Goiás e para o Brasil" + MARCA, None),
    "/en/projetos/": ("Proposals for Goiás and for Brazil" + MARCA, None),
    "/projetos/reindustrializacao/": ("Reindustrialização do Brasil: o fundo FSRI" + MARCA,
        "Como reindustrializar o Brasil com o FSRI, um fundo que transforma o crédito dos grandes patrimônios em fábricas, patentes e plataformas brasileiras."),
    "/en/projetos/reindustrializacao/": ("Reindustrializing Brazil: the FSRI fund" + MARCA,
        "How to reindustrialize Brazil with the FSRI, a fund that turns the credit large fortunes already use into Brazilian factories, patents and platforms."),
    "/projetos/reindustrializacao/simulador/": ("Simulador do FSRI: quanto rende investir na indústria",
        "Monte uma carteira com as regras do FSRI e compare o lucro, já sem imposto, com CDB, LCA, ações e fundo imobiliário, com dados de fundos reais."),
    "/en/projetos/reindustrializacao/simulador/": ("FSRI simulator: what investing in industry pays" + MARCA,
        "Build a portfolio under the FSRI rules and compare the after-tax profit with bank CDs, LCA notes, stocks and real-estate funds, using real fund data."),
    "/projetos/cidade-esponja/": ("Alagamento em Goiânia: cidade esponja e o que mudar" + MARCA,
        "Goiânia foi de 20 para 134 pontos de alagamento. O que proponho: dados abertos, Marcos da Memória, parque que alaga na Marginal e o mapa Onde alaga."),
    "/en/projetos/cidade-esponja/": ("Flooding in Goiânia: sponge city and what to change" + MARCA,
        "Goiânia went from 20 to 134 flood points. What I propose: open data, Memory Markers, a park that floods on the Marginal, and the Onde alaga map."),
    "/projetos/regulacao-da-cannabis/": ("Regulação da maconha no Brasil: cânhamo e clubes" + MARCA,
        "Proposta de regulação da maconha no Brasil em duas partes: cânhamo para a indústria e clubes para maiores de 21 anos, com produto rastreado e imposto pago."),
    "/en/projetos/regulacao-da-cannabis/": ("Cannabis regulation in Brazil: hemp and clubs" + MARCA,
        "A two-part proposal to regulate cannabis in Brazil: hemp for industry and clubs for adults aged 21 and over, with tracked products and taxes paid."),
    "/projetos/cartorio-digital/": ("Cartório digital: passar o imóvel para o seu nome" + MARCA,
        "Quanto custa passar um imóvel para o seu nome em Goiânia, para onde vai cada real e como outros países fazem a mesma coisa em um dia."),
    "/en/projetos/cartorio-digital/": ("Digital notary: putting a property in your name" + MARCA,
        "How much it costs to put a property in your name in Goiânia, Brazil, where each real goes and how other countries do the same thing in a day."),
    "/projetos/moradia-que-vira-sua/": ("Aluguel que vira casa própria" + MARCA,
        "Moradia segura perto do ônibus, com mercado no térreo. Quem sai de área de risco não paga o primeiro ano, e parte do aluguel vira a compra do apartamento."),
    "/en/projetos/moradia-que-vira-sua/": ("Rent that becomes your own home" + MARCA,
        "Safe housing near the bus, with a grocery store downstairs. People leaving risk areas pay nothing the first year, and part of the rent buys the flat."),
    "/projetos/rua-boa/": ("Buracos em Goiânia: conserto no prazo, menos gasto e mapa aberto",
        "Câmera no caminhão de lixo acha o buraco antes da reclamação. Prazo por tipo de rua, contrato que paga por resultado e mapa aberto do dinheiro."),
    "/en/projetos/rua-boa/": ("Potholes in Goiânia: fixed on time, cheaper, on an open map",
        "A camera on the garbage truck finds the pothole before anyone complains. Deadlines by street type, contracts that pay for results and an open map."),
    "/projetos/pena-do-tamanho-do-dano/": ("Pena por corrupção do tamanho do dano" + MARCA,
        "Medir o dinheiro desviado em Bolsas Família e fazer a pena por corrupção crescer em degraus com o dano. Com calculadora e o que outros países fazem."),
    "/en/projetos/pena-do-tamanho-do-dano/": ("A corruption sentence the size of the harm" + MARCA,
        "Measure stolen public money in Bolsa Família payments and make the corruption sentence grow in steps with the harm. With a calculator and other countries."),
    "/projetos/desafio-dumont/": ("Carro popular brasileiro: o Desafio Dumont" + MARCA, None),
    "/en/projetos/desafio-dumont/": ("A Brazilian people's car: the Dumont Challenge" + MARCA, None),
    "/projetos/sistema-brasil/": ("Sistema Brasil: sistema operacional e loja auditada" + MARCA,
        "Um sistema operacional brasileiro baseado em Linux, com loja de aplicativos auditada por comissão independente, IA fiscal sem invenção e economia de bilhões."),
    "/en/projetos/sistema-brasil/": ("Sistema Brasil: Brazilian Linux OS and audited app store" + MARCA,
        "A Brazilian Linux operating system with an app store audited by an independent multistakeholder board, rule-checked tax AI, and billions saved in public licenses."),
    "/projetos/regras-para-bets/": ("Bets: nem faroeste, nem proibição cega" + MARCA,
        "Como as apostas foram feitas no Brasil, o que deu certo na Europa e cinco travas de KYC, limite por renda e marketing para proteger famílias pobres."),
    "/en/projetos/regras-para-bets/": ("Betting rules: neither Wild West nor blind ban" + MARCA,
        "How online betting unfolded in Brazil, what worked in Europe, and five KYC, income-limit and marketing safeguards to protect low-income families."),
    "/projetos/regras-para-bets/simulador/": ("Raio-X do caça-níquel: a psicologia e a conta" + MARCA,
        "Simulador educativo sem dinheiro real que abre o motor de um caça-níquel online: perdas disfarçadas de vitória, quase-ganho, ilusão de controle e lucro por giro."),
    "/en/projetos/regras-para-bets/simulador/": ("Slot Machine X-Ray: the psychology and math" + MARCA,
        "Educational zero-money simulator opening up an online slot machine engine: losses disguised as wins, near-misses, illusion of control and house profit per spin."),
    "/projetos/regras-para-bets/autoavaliacao/": ("Autoavaliação PGSI: teste sigiloso de risco em apostas" + MARCA,
        "Questionário validado PGSI (9 perguntas, 0 a 27) para identificar sinais de risco com apostas, 100% no seu aparelho e sem gravar dados, com rede gratuita de apoio."),
    "/en/projetos/regras-para-bets/autoavaliacao/": ("PGSI Self-Assessment: private gambling risk screening" + MARCA,
        "Validated 9-question PGSI screening tool (scored 0–27) to spot gambling harm early, running 100% locally with zero tracking and free confidential support links."),
    "/projetos/brasil-responde/": ("Brasil Responde: ouvir quem vive o problema antes da lei",
        "Questionários pelo gov.br para ouvir quem vive o problema antes de votar uma lei, com amostra sorteada para não virar guerra de torcida."),
    "/en/projetos/brasil-responde/": ("Brazil Answers: hear people before voting on a law",
        "Questionnaires through gov.br to hear from people who live a problem before a law is voted on, with a random sample so it doesn't become a shouting match."),
    "/projetos/galera-club/": ("galera.club: link na bio brasileiro, com Pix" + MARCA,
        "O galera.club é uma plataforma brasileira de link na bio, já no ar, com Pix na página e pedido no WhatsApp, sem taxa por venda."),
    "/en/projetos/galera-club/": ("galera.club: a Brazilian link-in-bio with Pix" + MARCA,
        "galera.club is a live Brazilian link-in-bio platform, with Pix on the page and orders via WhatsApp, and no fee per sale."),
    "/caminho/": ("Como ser candidato a vereador, prefeito ou deputado",
        "Diga onde você vota e veja quais cargos combinam com você: vagas, votos do último eleito, idade mínima e prazos, com dados do TSE e do IBGE."),
    "/en/caminho/": ("How to run for city council, mayor or Congress in Brazil",
        "Tell us where you vote and see which offices suit you: seats, votes of the last winner, minimum age and deadlines, with TSE and IBGE data."),
    "/partidos/": ("Qual partido vota como você? Teste com votos da Câmara",
        "Responda dez perguntas sobre votações reais da Câmara dos Deputados e veja quais partidos votaram mais parecido com você. Suas respostas não são guardadas."),
    "/en/partidos/": ("Which party votes like you? A quiz with real Brazilian votes",
        "Answer ten questions about real votes in Brazil's Chamber of Deputies and see which parties voted most like you. Your answers are not stored."),
    "/ferramentas/": ("Ferramentas que importam: sites cívicos auditados",
        "Catálogo de ferramentas cívicas verificadas com data de auditoria, fontes oficiais, privacidade limpa e selo de código aberto. Inclui ideias abertas para construir."),
    "/en/ferramentas/": ("Tools that matter: audited Brazilian civic tools",
        "A directory of verified civic-tech sites in Brazil with audit dates, official sources, clean privacy and an open-source seal. Includes open ideas for builders."),
    "/sem-citar-nomes/": (None,
        "Respostas com personagens de filme, desenho e novela para quando tentam te empurrar para um lado na política. Sorteie uma, sem citar o nome de ninguém."),
    "/en/sem-citar-nomes/": (None,
        "Comebacks with characters from films, cartoons and TV shows for when someone pushes you to one side in politics. Draw one, without naming anyone."),
}

NOMES_TRILHA = {"pt": ("Início", "Propostas"), "en": ("Home", "Proposals")}


def atributo(s, padrao, novo):
    s2, n = re.subn(padrao, lambda m: m.group(1) + novo.replace("&", "&amp;").replace('"', "&quot;") + m.group(2), s, count=1)
    return s2, n


def ultima_data(arquivo):
    try:
        return subprocess.check_output(["git", "log", "-1", "--format=%cs", "--", str(arquivo)], text=True).strip() or None
    except Exception:
        return None


def h1(s):
    m = re.search(r"<h1[^>]*>(.*?)</h1>", s, re.S)
    if not m:
        return None
    t = re.sub(r"<[^>]+>", " ", m.group(1))
    return re.sub(r"\s+([.,:;!?])", r"\1", re.sub(r"\s+", " ", t)).strip()


def main():
    for f in sorted(RAIZ.rglob("index.html")):
        if "vendor" in f.parts or "_modelo" in f.parts:
            continue
        caminho = "/" + str(f.parent.relative_to(RAIZ)).strip(".") + "/"
        caminho = re.sub("/+", "/", caminho)
        s = original = f.read_text()
        if "noindex" in s:
            continue
        en = caminho.startswith("/en/")
        url = SITE + caminho
        titulo, desc = PAGINAS.get(caminho, (None, None))
        if titulo:
            esc = titulo.replace("&", "&amp;")
            s = re.sub(r"<title>[^<]*</title>", f"<title>{esc}</title>", s, count=1)
            s, _ = atributo(s, r'(<meta property="og:title" content=")[^"]*(")', titulo)
            s, _ = atributo(s, r'(<meta name="twitter:title" content=")[^"]*(")', titulo)
        if desc:
            s, _ = atributo(s, r'(<meta name="description" content=")[^"]*(")', desc)
        desc_atual = re.search(r'<meta name="description" content="([^"]*)"', s).group(1).replace("&quot;", '"').replace("&amp;", "&")

        # Dados estruturados: Article com autor ligado à pessoa da página inicial e data de mudança.
        def ajustar(m):
            try:
                j = json.loads(m.group(1))
            except json.JSONDecodeError:
                return m.group(0)
            if j.get("@type") != "Article":
                return m.group(0)
            pessoa = {"@type": "Person", "@id": SITE + "/#gabriel", "name": "Gabriel Rodrigues", "url": SITE + "/"}
            j["headline"] = h1(s) or j.get("headline")
            j["description"] = desc_atual
            j["author"] = pessoa
            j["publisher"] = pessoa
            j["mainEntityOfPage"] = url
            data = ultima_data(f)
            if data and data >= j.get("datePublished", ""):
                j["dateModified"] = data
            return '<script type="application/ld+json">\n' + json.dumps(j, ensure_ascii=False, indent=1) + "\n</script>"
        s = re.sub(r'<script type="application/ld\+json">\s*(.*?)\s*</script>', ajustar, s, flags=re.S)

        # Trilha (BreadcrumbList) nas propostas: Início > Propostas > página.
        partes = caminho.strip("/").split("/")
        if en:
            partes = partes[1:]
        if partes[:1] == ["projetos"] and len(partes) >= 2 and "BreadcrumbList" not in s:
            base = SITE + ("/en/" if en else "/")
            inicio, props = NOMES_TRILHA["en" if en else "pt"]
            itens = [(inicio, base), (props, base + "projetos/")]
            if len(partes) == 3:  # simulador
                pai = re.search(r"<title>([^<·]*)", (f.parent.parent / "index.html").read_text()).group(1).strip()
                itens.append((pai.split(":")[0].strip(), base + "projetos/" + partes[1] + "/"))
            itens.append((h1(s), url))
            trilha = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
                {"@type": "ListItem", "position": i + 1, "name": n, "item": u} for i, (n, u) in enumerate(itens)]}
            bloco = '<script type="application/ld+json">\n' + json.dumps(trilha, ensure_ascii=False, indent=1) + "\n</script>\n"
            s = s.replace('<link rel="stylesheet" href="/design-system/tokens.css">', bloco + '<link rel="stylesheet" href="/design-system/tokens.css">', 1)

        if s != original:
            f.write_text(s)
            print("mudou", caminho)
    faltou = [c for c in PAGINAS if not (RAIZ / c.strip("/") / "index.html").exists()]
    if faltou:
        sys.exit("páginas da tabela que não existem: " + ", ".join(faltou))


if __name__ == "__main__":
    main()
