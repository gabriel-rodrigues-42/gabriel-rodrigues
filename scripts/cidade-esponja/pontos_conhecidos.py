"""Lê os pontos que já alagaram: id, grau e posição de site/projetos/cidade-esponja/areas.js,
trocada pela de dados/posicoes.json quando o Nominatim achou o lugar. Usado por exposicao.py e populacao.py."""
import json, os, re

RAIZ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PASTA = os.path.join(RAIZ, "site", "projetos", "cidade-esponja")


def pontos():
    texto = open(os.path.join(PASTA, "areas.js"), encoding="utf-8").read()
    texto = texto[texto.index("areas:"):] if "areas:" in texto else texto
    caminho = os.path.join(PASTA, "dados", "posicoes.json")
    achados = json.load(open(caminho, encoding="utf-8")) if os.path.exists(caminho) else {}
    saida = []
    # Cada área começa com id: "..." e tem grau: "..." e pos: [lon, lat] antes do próximo id.
    blocos = re.split(r'\n\s*\{\s*\n?\s*id:\s*"', texto)[1:]
    for b in blocos:
        ident = b.split('"', 1)[0]
        grau = re.search(r'grau:\s*"([^"]+)"', b)
        pos = re.search(r'pos:\s*\[\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\]', b)
        if not pos:
            continue
        lon, lat = achados.get(ident, [float(pos.group(1)), float(pos.group(2))])
        saida.append({"id": ident, "grau": grau.group(1) if grau else "", "pos": (lon, lat)})
    return saida


if __name__ == "__main__":
    for p in pontos():
        print(p)
    print(len(pontos()), "pontos")
