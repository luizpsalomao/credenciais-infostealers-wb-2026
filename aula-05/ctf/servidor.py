"""CTF guiado · Aula 05 · Laboratório Vereda (SIMULADO).

Uso:   python servidor.py            (abre em http://localhost:8080)
       python servidor.py --porta 9000
No Docker, o mesmo arquivo roda com --host 0.0.0.0.

Só biblioteca padrão do Python. Serve a pasta app/ e os dados de dados/.
As respostas e dicas ficam em privado/ e só saem pela API, uma por vez.
"""
import argparse, json, os, re, unicodedata, webbrowser
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse, parse_qs

BASE = os.path.dirname(os.path.abspath(__file__))
APP, DADOS, PRIV = (os.path.join(BASE, x) for x in ("app", "dados", "privado"))
CHAVE = b"vereda-ctf-aula05"


def carrega_privado():
    """Respostas, logs da busca e relatório. Na pasta do professor são JSON e HTML soltos.
    No pacote dos alunos vêm embaralhados em caso.dat, para ninguém abrir o gabarito sem querer."""
    if os.path.isfile(os.path.join(PRIV, "respostas.json")):
        ler = lambda n: open(os.path.join(PRIV, n), encoding="utf8").read()
        return json.loads(ler("respostas.json")), json.loads(ler("logs_busca.json")), ler("relatorio.html")
    import base64, zlib
    b = base64.b64decode(open(os.path.join(PRIV, "caso.dat"), "rb").read())
    d = json.loads(zlib.decompress(bytes(x ^ CHAVE[i % len(CHAVE)] for i, x in enumerate(b))).decode("utf8"))
    return d["respostas"], d["logs"], d["relatorio"]


RESP, LOGS, RELATORIO = carrega_privado()


def normaliza(s):
    s = unicodedata.normalize("NFKD", str(s)).encode("ascii", "ignore").decode().lower().strip()
    s = s.replace("[.]", ".").replace("hxxp", "http")
    s = re.sub(r"^https?://", "", s).strip().strip("/").strip('"').strip("'")
    s = re.sub(r"\s*/\s*", "/", s)                  # "loader / GCleaner" vale como "loader/gcleaner"
    return re.sub(r"\s+", " ", s)


def confere(r, resposta):
    """Três jeitos de corrigir: ordem com dependências, trecho obrigatório ou lista de respostas aceitas."""
    if "antes" in r:
        seq = [x.strip() for x in str(resposta).split(",") if x.strip()]
        if sorted(seq) != sorted(r["ordem"]):
            return False
        pos = {x: i for i, x in enumerate(seq)}
        return all(pos[a] < pos[b] for a, b in r["antes"])
    n = normaliza(resposta)
    if "contem" in r:
        return all(normaliza(c) in n for c in r["contem"])
    return n in [normaliza(a) for a in r["aceitas"]]


def resumo(l, termo):
    # como nos serviços reais: o resultado mostra só as credenciais que batem com o termo buscado
    return {k: l[k] for k in ("id", "family", "log_date", "published", "source", "country", "computer_name", "user_name")} | {
        "credentials_total": len(l["credentials"]),
        "matched_credentials": [{"url": c["url"], "username": c["username"]} for c in l["credentials"] if termo in normaliza(c["url"] + " " + c["username"])]}


class H(SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=APP, **k)

    def log_message(self, fmt, *args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def _json(self, obj, code=200):
        b = json.dumps(obj, ensure_ascii=False).encode("utf8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(b)))
        self.end_headers()
        self.wfile.write(b)

    def do_GET(self):
        u = urlparse(self.path)
        q = {k: v[0] for k, v in parse_qs(u.query).items()}
        if u.path.startswith("/dados/"):
            nome = os.path.basename(u.path)
            caminho = os.path.join(DADOS, nome)
            if not os.path.isfile(caminho):
                return self._json({"erro": "não encontrado"}, 404)
            b = open(caminho, "rb").read()
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(b)))
            self.end_headers()
            return self.wfile.write(b)
        if u.path == "/api/v1/search":                      # serviço de busca de stealer logs (simulado)
            termo = normaliza(q.get("q", ""))
            if len(termo) < 3:
                return self._json({"error": "q must have at least 3 characters"}, 400)
            achados = [resumo(l, termo) for l in LOGS if termo in normaliza(l["busca"])]
            return self._json({"query": termo, "total": len(achados), "results": achados})
        if u.path.startswith("/api/v1/logs/"):
            lid = u.path.rsplit("/", 1)[-1]
            for l in LOGS:
                if l["id"] == lid:
                    return self._json({k: v for k, v in l.items() if k != "busca"})
            return self._json({"error": "log not found"}, 404)
        if u.path == "/api/relatorio":                     # relatório pós-incidente, pedido pelo app só depois do placar
            return self._json({"html": RELATORIO})
        if u.path == "/api/guia":                          # modo guiado: roteiro sem a resposta
            r = RESP.get(q.get("q", ""))
            return self._json({"passos": r.get("guia", [])} if r else {"erro": "pergunta inexistente"}, 200 if r else 404)
        if u.path == "/api/dica":
            r = RESP.get(q.get("q", ""))
            try:
                return self._json({"texto": r["dicas"][int(q.get("n", 0))]})
            except (TypeError, KeyError, IndexError, ValueError):
                return self._json({"erro": "dica inexistente"}, 404)
        return super().do_GET()

    def do_POST(self):
        u = urlparse(self.path)
        try:
            corpo = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))) or b"{}")
        except ValueError:
            return self._json({"erro": "json inválido"}, 400)
        r = RESP.get(corpo.get("q", ""))
        if not r:
            return self._json({"erro": "pergunta inexistente"}, 404)
        if u.path == "/api/responder":
            certo = confere(r, corpo.get("resposta", ""))
            return self._json({"certo": certo} | ({"explica": r["explica"], "resposta": r["aceitas"][0], "passos": r.get("passos", []), "codigo": r.get("codigo", "")} if certo else {}))
        if u.path == "/api/revelar":
            return self._json({"resposta": r["aceitas"][0], "explica": r["explica"], "passos": r.get("passos", [])})
        return self._json({"erro": "rota inexistente"}, 404)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--host", default="127.0.0.1")
    ap.add_argument("--porta", type=int, default=8080)
    ap.add_argument("--sem-navegador", action="store_true")
    a = ap.parse_args()
    srv = ThreadingHTTPServer((a.host, a.porta), H)
    url = f"http://localhost:{a.porta}/"
    print(f"CTF guiado · Laboratório Vereda (SIMULADO)\nAbra {url}  ·  Ctrl+C para encerrar")
    if not a.sem_navegador and a.host == "127.0.0.1":
        try:
            webbrowser.open(url)
        except Exception:
            pass
    try:
        srv.serve_forever()
    except KeyboardInterrupt:
        print("\nencerrado")
