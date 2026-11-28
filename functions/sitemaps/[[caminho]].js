// /sitemaps/* eram os sitemaps de um site antigo neste domínio (2018, ~100 mil endereços).
// O Google ainda os tem cadastrados. 410 diz "sumiu de vez", e o Google para de pedir mais rápido que com 404.
// O sitemap atual é /sitemap.xml.
export function onRequest() {
  return new Response("Este sitemap não existe mais. Use https://gabriel-rodrigues.com/sitemap.xml\n", {
    status: 410,
    headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
