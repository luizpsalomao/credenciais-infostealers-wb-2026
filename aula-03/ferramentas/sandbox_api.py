"""Consulta e envio de amostras para sandboxes públicas, para a aula de análise de infostealers.

Lê as chaves do arquivo .env na mesma pasta:
    ABUSE_AUTH_KEY, TRIAGE_API_KEY, API_KEY_VT, API_KEY_FILESCAN, HYBRID_ANALYSIS_API

Uso:
    python sandbox_api.py consultar <sha256>
    python sandbox_api.py baixar <sha256> [pasta]
    python sandbox_api.py pcap <id do Triage, ex. 261104-h3yscaay5r> [pasta]
    python sandbox_api.py enviar <arquivo> [triage|vt|filescan]

Sempre consulte antes de enviar: se a amostra já foi analisada, não há por que gastar cota.
"""
import json
import sys
from pathlib import Path

import requests

ENV = {}
for linha in (Path(__file__).parent / ".env").read_text().splitlines():
    if "=" in linha and not linha.startswith("#"):
        k, v = linha.split("=", 1)
        ENV[k.strip()] = v.strip().strip('"')

UA = {"User-Agent": "aula-analise-stealer/1.0"}


def malwarebazaar(sha256):
    r = requests.post("https://mb-api.abuse.ch/api/v1/", data={"query": "get_info", "hash": sha256},
                      headers={**UA, "Auth-Key": ENV["ABUSE_AUTH_KEY"]}, timeout=60)
    d = r.json()
    if d.get("query_status") != "ok":
        return "não encontrado"
    x = d["data"][0]
    return f"{x.get('signature')} | {x.get('file_type')} | tags {x.get('tags')} | https://bazaar.abuse.ch/sample/{sha256}/"


def triage(sha256):
    r = requests.get("https://tria.ge/api/v0/search", params={"query": f"sha256:{sha256}"},
                     headers={**UA, "Authorization": "Bearer " + ENV["TRIAGE_API_KEY"]}, timeout=60)
    dados = r.json().get("data", [])
    if not dados:
        return "não encontrado"
    i = dados[0]["id"]
    o = requests.get(f"https://tria.ge/api/v0/samples/{i}/overview.json",
                     headers={**UA, "Authorization": "Bearer " + ENV["TRIAGE_API_KEY"]}, timeout=60).json()
    familias = [t for t in o.get("analysis", {}).get("tags", []) if t.startswith("family:")]
    c2 = [c for e in o.get("extracted", []) for c in (e.get("config") or {}).get("c2", [])]
    return f"score {o.get('analysis', {}).get('score')} | {familias} | c2 {c2} | https://tria.ge/{i}"


def virustotal(sha256):
    r = requests.get(f"https://www.virustotal.com/api/v3/files/{sha256}",
                     headers={**UA, "x-apikey": ENV["API_KEY_VT"]}, timeout=60)
    if r.status_code == 404:
        return "não encontrado"
    a = r.json()["data"]["attributes"]
    st = a.get("last_analysis_stats", {})
    rotulo = (a.get("popular_threat_classification") or {}).get("suggested_threat_label")
    return f"{st.get('malicious')}/{sum(st.values())} detecções | {rotulo} | https://www.virustotal.com/gui/file/{sha256}"


def filescan(sha256):
    r = requests.get("https://www.filescan.io/api/reputation/hash", params={"sha256": sha256},
                     headers={**UA, "X-Api-Key": ENV["API_KEY_FILESCAN"]}, timeout=60)
    if not r.ok:
        return f"não encontrado (HTTP {r.status_code})"
    d = r.json()
    return f"veredito {d.get('overall_verdict') or d.get('verdict')} | https://www.filescan.io/search-result?query={sha256}"


def hybrid(sha256):
    r = requests.get("https://hybrid-analysis.com/api/v2/search/hash", params={"hash": sha256},
                     headers={"User-Agent": "Falcon Sandbox", "api-key": ENV["HYBRID_ANALYSIS_API"]}, timeout=60)
    d = r.json()
    rel = d.get("reports", d) if isinstance(d, dict) else d
    if not rel:
        return "não encontrado"
    return f"veredito {rel[0].get('verdict')} | https://hybrid-analysis.com/sample/{sha256}"


def consultar(sha256):
    for nome, f in [("MalwareBazaar", malwarebazaar), ("Triage", triage), ("VirusTotal", virustotal),
                    ("FileScan", filescan), ("Hybrid Analysis", hybrid)]:
        try:
            print(f"{nome:16} {f(sha256)}")
        except Exception as e:  # um serviço fora do ar não deve interromper os outros
            print(f"{nome:16} erro: {e}")


def baixar(sha256, pasta="amostras"):
    """Baixa do MalwareBazaar o zip protegido pela senha infected, sem extrair."""
    Path(pasta).mkdir(exist_ok=True)
    r = requests.post("https://mb-api.abuse.ch/api/v1/", data={"query": "get_file", "sha256_hash": sha256},
                      headers={**UA, "Auth-Key": ENV["ABUSE_AUTH_KEY"]}, timeout=300)
    if r.content[:2] != b"PK":
        sys.exit("Falhou: " + r.text[:200])
    destino = Path(pasta) / f"{sha256}.zip"
    destino.write_bytes(r.content)
    print(f"Salvo em {destino} (senha do zip: infected)")


def pcap(triage_id, pasta="pcaps_exfiltracao"):
    """Baixa o PCAP de uma análise do Triage. O .pcapng já traz as chaves TLS: o Wireshark mostra o HTTPS decifrado."""
    Path(pasta).mkdir(exist_ok=True)
    r = requests.get(f"https://tria.ge/api/v0/samples/{triage_id}/behavioral1/dump.pcapng",
                     headers={**UA, "Authorization": "Bearer " + ENV["TRIAGE_API_KEY"]}, timeout=300)
    if not r.ok:
        sys.exit(f"Falhou: HTTP {r.status_code}")
    destino = Path(pasta) / f"{triage_id}.pcapng"
    destino.write_bytes(r.content)
    print(f"Salvo em {destino}")


def enviar(caminho, destino):
    arq = Path(caminho)
    if destino == "triage":
        r = requests.post("https://tria.ge/api/v0/samples",
                          headers={**UA, "Authorization": "Bearer " + ENV["TRIAGE_API_KEY"]},
                          files={"file": (arq.name, arq.read_bytes())},
                          data={"_json": json.dumps({"kind": "file", "interactive": False})}, timeout=300)
        i = r.json().get("id")
        print(f"Enviado. Acompanhe em https://tria.ge/{i}" if i else r.text)
    elif destino == "vt":
        r = requests.post("https://www.virustotal.com/api/v3/files", headers={**UA, "x-apikey": ENV["API_KEY_VT"]},
                          files={"file": (arq.name, arq.read_bytes())}, timeout=300)
        print("Enviado. ID da análise:", r.json().get("data", {}).get("id"), "(o resultado sai em alguns minutos)")
    elif destino == "filescan":
        r = requests.post("https://www.filescan.io/api/scan/file", headers={**UA, "X-Api-Key": ENV["API_KEY_FILESCAN"]},
                          files={"file": (arq.name, arq.read_bytes())}, timeout=300)
        fid = r.json().get("flow_id")
        print(f"Enviado. Acompanhe em https://www.filescan.io/uploads/{fid}" if fid else r.text)
    else:
        sys.exit("destino deve ser triage, vt ou filescan")


if __name__ == "__main__":
    if len(sys.argv) >= 3 and sys.argv[1] == "consultar":
        consultar(sys.argv[2].lower())
    elif len(sys.argv) >= 3 and sys.argv[1] == "baixar":
        baixar(sys.argv[2].lower(), sys.argv[3] if len(sys.argv) > 3 else "amostras")
    elif len(sys.argv) >= 3 and sys.argv[1] == "pcap":
        pcap(sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "pcaps_exfiltracao")
    elif len(sys.argv) >= 3 and sys.argv[1] == "enviar":
        enviar(sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "triage")
    else:
        print(__doc__)
