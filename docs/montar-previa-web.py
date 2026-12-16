import base64, glob, os, re, sys
root = sys.argv[1]; out = sys.argv[2]
js_path = glob.glob(os.path.join(root, '_expo/static/js/web/entry-*.js'))[0]
js = open(js_path, encoding='utf-8').read()
mime = {'.ttf': 'font/ttf', '.png': 'image/png'}
def repl(m):
    p = m.group(1)
    f = os.path.join(root, p.lstrip('/'))
    if not os.path.exists(f):
        return m.group(0)
    data = base64.b64encode(open(f, 'rb').read()).decode()
    return '"data:%s;base64,%s"' % (mime[os.path.splitext(f)[1]], data)
js = re.sub(r'"(/assets/[^"]+)"', repl, js)
# Aberto direto do disco (file://), o caminho real é o do arquivo. O app passa a ler
# uma localização virtual (window.__vl), guardada no # da página.
js = re.sub(r'(?<![\w.$])window\.location\b', 'window.__vl', js)
assert '</script' not in js.lower()
html = open(os.path.join(root, 'index.html'), encoding='utf-8').read()
html = html.replace('<html lang="en">', '<html lang="pt-BR">')
html = re.sub(r'<link rel="icon"[^>]*>', '', html)
html = html.replace('</title>', '</title><meta name="claude:search" content="Prévia de um app de inglês para celular. Tem uma prova de proficiência de 65 questões com tema à escolha, 40 segundos por questão e correção explicada, e uma aba com 10 palavras ou expressões por dia, com pronúncia e treino. Visual azul-marinho com vidro, em tema claro ou escuro.">', 1)
html = html.replace('</head>', '<style>body{background:#DCE6F5}#root{max-width:480px;width:100%;margin:0 auto;box-shadow:0 0 24px rgba(0,0,0,.12)}@media (prefers-color-scheme:dark){body{background:#071127}}</style></head>')
pre = """<script>
// Prévia web: o app usa caminhos como /hoje.
(function () {
  if (location.protocol !== 'file:') {
    // Servida por http(s): a página começa na raiz.
    try { history.replaceState(null, '', '/'); } catch (e) {}
    Object.defineProperty(window, '__vl', { get: function () { return window.location; } });
    return;
  }
  // Arquivo aberto direto do disco: a rota do app fica no # (ex.: vocali.html#/hoje).
  var BASE = 'http://localhost';
  function vp() { var h = location.hash.slice(1); return h.charAt(0) === '/' ? h : '/'; }
  function cur() { return new URL(vp(), BASE); }
  function go(url) { var n = new URL(String(url), cur().href); return '#' + n.pathname + n.search; }
  var vl = {
    get href() { return cur().href; }, get pathname() { return cur().pathname; },
    get search() { return cur().search; }, get hash() { return ''; },
    origin: BASE, protocol: 'http:', host: 'localhost', hostname: 'localhost', port: '',
    assign: function (u) { history.pushState(null, '', u); dispatchEvent(new PopStateEvent('popstate')); },
    replace: function (u) { history.replaceState(null, '', u); dispatchEvent(new PopStateEvent('popstate')); },
    reload: function () { location.reload(); }, toString: function () { return this.href; }
  };
  Object.defineProperty(window, '__vl', { value: vl });
  var push = history.pushState.bind(history), rep = history.replaceState.bind(history);
  history.pushState = function (s, t, u) { return push(s, t, u == null ? undefined : go(u)); };
  history.replaceState = function (s, t, u) { return rep(s, t, u == null ? undefined : go(u)); };
})();
// Se o navegador bloquear o armazenamento local, os dados ficam só na memória desta aba.
(function () {
  var ok = false;
  try { var k = '__t'; window.localStorage.setItem(k, '1'); window.localStorage.removeItem(k); ok = true; } catch (e) {}
  if (!ok) {
    var m = {};
    var mem = { getItem: function (k) { return k in m ? m[k] : null; }, setItem: function (k, v) { m[k] = String(v); }, removeItem: function (k) { delete m[k]; }, clear: function () { m = {}; }, key: function (i) { return Object.keys(m)[i] || null; } };
    Object.defineProperty(mem, 'length', { get: function () { return Object.keys(m).length; } });
    try { Object.defineProperty(window, 'localStorage', { value: mem, configurable: true }); } catch (e) {}
  }
})();
</script>
"""
html = re.sub(r'<script src="[^"]+" defer></script>', '', html)
html = html.replace('</body>', pre + '<script>\n' + js + '\n</script>\n</body>')
open(out, 'w', encoding='utf-8').write(html)
print(len(html))
