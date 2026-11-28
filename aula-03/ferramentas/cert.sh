#!/usr/bin/env bash
# cert.sh, pivô pelo certificado de assinatura (MalwareBazaar + VirusTotal).
# Uso: ./cert.sh [número de série] [nome do titular]
#   Sem argumentos, usa o certificado do PuTTY da demonstração.
#   Exemplo do exercício: ./cert.sh 7ddfabe9705e22ac4f425f0f983d022d
# Para cada arquivo assinado com o certificado, mostra o SHA-256 e o veredito do VirusTotal.
# Requer curl e jq (sudo apt install -y curl jq) e, no .env, ABUSE_AUTH_KEY (obrigatória) e API_KEY_VT (opcional).
# O .env é procurado, nesta ordem: $ENV_FILE, pasta do script, pasta atual, ~/Desktop/lab, ~/lab, ~/lab/api.
# A chave gratuita do VirusTotal aceita 4 consultas por minuto: o script espera 16 s entre uma e outra.

for cmd in curl jq; do
  command -v "$cmd" >/dev/null || { echo "ERRO: falta o $cmd. Instale com: sudo apt install -y curl jq"; exit 1; }
done

DIR=$(cd "$(dirname "$0")" && pwd)
for f in "$ENV_FILE" "$DIR/.env" "$PWD/.env" "$HOME/Desktop/lab/.env" "$HOME/lab/.env" "$HOME/lab/api/.env"; do
  [ -n "$f" ] && [ -f "$f" ] && { ENV_FILE=$f; break; }
done
[ -f "$ENV_FILE" ] || { echo "ERRO: não achei o .env. Rode na pasta do lab ou use: ENV_FILE=/caminho/.env ./cert.sh"; exit 1; }

chave() { grep "^$1=" "$ENV_FILE" | cut -d= -f2- | tr -d '"'"'"'\r '; }
ABUSE=$(chave ABUSE_AUTH_KEY)
VT=$(chave API_KEY_VT)
[ -n "$ABUSE" ] || { echo "ERRO: $ENV_FILE não tem a linha ABUSE_AUTH_KEY=sua_chave"; exit 1; }
echo "(chaves lidas de $ENV_FILE)"
[ -n "$VT" ] || echo "(sem API_KEY_VT no .env: os vereditos do VirusTotal ficam de fora)"

SERIE=${1:-be8e1d85c5d2521b6d33379e3b8501a9}
TITULAR=${2:-Simon Tatham}
API=https://mb-api.abuse.ch/api/v1/
erro='if .error then "ERRO da API: \(.error)" else "nada encontrado (query_status: \(.query_status))" end'

veredito_vt() {
  curl -s -H "x-apikey: $VT" "https://www.virustotal.com/api/v3/files/$1" | jq -r '
    if .error then "VT: \(.error.code)"
    else .data.attributes as $a
      | $a.last_analysis_stats as $s
      | "VT: \($s.malicious)/\($s.malicious + $s.suspicious + $s.undetected + $s.harmless) detecções"
        + " | rótulo: \($a.popular_threat_classification.suggested_threat_label // "-")"
        + " | assinatura: \(if (($a.tags // [])|index("invalid-signature")) then "INVÁLIDA" elif (($a.tags // [])|index("signed")) then "válida" else "-" end)"
    end'
}

echo
echo "== 1) Arquivos assinados com o certificado de serial $SERIE"
MB=$(curl -s -H "Auth-Key: $ABUSE" "$API" -d query=get_certificate -d serial_number="$SERIE")
if [ "$(jq -r '.data|type' <<<"$MB")" != "array" ]; then
  jq -r "$erro" <<<"$MB"
else
  jq -r '.data[0].code_sign[0] | "   titular: \(.subject_cn) | emissor: \(.issuer_cn) | válido de \(.valid_from[:10]) a \(.valid_to[:10])"' <<<"$MB"
  n=0
  while IFS=$'\t' read -r data hash nome tags; do
    echo
    echo "   $data  $nome"
    echo "   SHA-256: $hash"
    echo "   tags MB: $tags"
    if [ -n "$VT" ]; then
      [ $n -gt 0 ] && sleep 16
      echo "   $(veredito_vt "$hash")"
      n=$((n+1))
    fi
    echo "   https://bazaar.abuse.ch/sample/$hash/"
  done < <(jq -r '.data[] | [.first_seen[:10], .sha256_hash, .file_name, ((.tags // [])|join(", "))] | @tsv' <<<"$MB")
fi

echo
echo "== 2) Todos os certificados do titular $TITULAR, do mais antigo ao mais novo"
curl -s -H "Auth-Key: $ABUSE" "$API" --data-urlencode "subject_cn=$TITULAR" -d query=get_subjectinfo -d limit=1000 \
  | jq -r --arg t "$TITULAR" "if (.data|type)==\"array\" then [.data[] as \$s | (\$s.code_sign // [])[] | select(.subject_cn==\$t) | {serie:.serial_number, d:\$s.first_seen[:10]}] | group_by(.serie) | sort_by(min_by(.d).d)[] | \"   \(.[0].serie)  \(length) arquivo(s), vistos de \(min_by(.d).d) a \(max_by(.d).d)\" else $erro end"
echo
echo "Para investigar um certificado da lista 2: ./cert.sh <serial>"
