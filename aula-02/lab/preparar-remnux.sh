#!/usr/bin/env bash
# Confere se as ferramentas usadas nas Aulas 02 e 03 estão no REMnux e instala as que faltarem.
# Uso, dentro do REMnux:  bash preparar-remnux.sh
# Pode ser rodado quantas vezes quiser. O que já está instalado não é mexido.

VERDE=$'\e[32m'; VERMELHO=$'\e[31m'; AMARELO=$'\e[33m'; NEGRITO=$'\e[1m'; FIM=$'\e[0m'

# comando | pacote apt | para que serve no curso
FERRAMENTAS_APT=(
  "gpg|gnupg|assinatura PGP (Aula 02)"
  "curl|curl|baixar arquivos e consultar APIs (Aulas 02 e 03)"
  "osslsigncode|osslsigncode|ler a assinatura digital de executáveis (Aula 03)"
  "exiftool|libimage-exiftool-perl|metadados do arquivo (Aula 03)"
  "objdump|binutils|seções do executável (Aula 03)"
  "readpe|pev|seções do executável, alternativa ao objdump (Aula 03)"
  "strings|binutils|textos dentro do arquivo (Aula 03)"
  "file|file|tipo do arquivo (Aula 03)"
  "sha256sum|coreutils|hash para a cadeia de custódia (Aula 03)"
  "7z|p7zip-full|abrir o zip das amostras, senha infected (Aula 03)"
  "jq|jq|ler respostas das APIs no cert.sh (Aula 03)"
  "python3|python3|rodar o sandbox_api.py (Aula 03)"
  "nano|nano|editar arquivos no terminal (Aula 03)"
  "less|less|ler saídas longas (Aula 03)"
  "git|git|baixar e atualizar o repositório do curso"
)

# Ferramentas que vêm com o REMnux e não estão no apt. Se faltarem, o remnux install resolve.
FERRAMENTAS_REMNUX=(
  "diec|Detect It Easy, compilador e entropia (Aula 03)"
  "floss|strings ocultas, opcional (Aula 03)"
  "pedump|imports do executável (Aula 03)"
  "ilspycmd|ler o código de programas .NET, bônus da análise guiada (Aula 03)"
)

ok()    { printf "  ${VERDE}OK${FIM}     %-14s %s\n" "$1" "$2"; }
falta() { printf "  ${VERMELHO}FALTA${FIM}  %-14s %s\n" "$1" "$2"; }

conferir() {
  FALTAM_APT=(); FALTAM_REMNUX=()
  echo
  echo "${NEGRITO}Ferramentas das Aulas 02 e 03${FIM}"
  for linha in "${FERRAMENTAS_APT[@]}"; do
    IFS='|' read -r cmd pacote uso <<< "$linha"
    if command -v "$cmd" >/dev/null 2>&1; then ok "$cmd" "$uso"; else falta "$cmd" "$uso"; FALTAM_APT+=("$pacote"); fi
  done
  if python3 -c "import requests" >/dev/null 2>&1; then ok "requests" "biblioteca Python do sandbox_api.py (Aula 03)"
  else falta "requests" "biblioteca Python do sandbox_api.py (Aula 03)"; FALTAM_APT+=("python3-requests"); fi
  for linha in "${FERRAMENTAS_REMNUX[@]}"; do
    IFS='|' read -r cmd uso <<< "$linha"
    if command -v "$cmd" >/dev/null 2>&1; then ok "$cmd" "$uso"; else falta "$cmd" "$uso"; FALTAM_REMNUX+=("$cmd"); fi
  done
}

conferir

if [ ${#FALTAM_APT[@]} -gt 0 ]; then
  PACOTES=$(printf "%s\n" "${FALTAM_APT[@]}" | sort -u | tr '\n' ' ')
  echo
  echo "${AMARELO}Instalando o que falta: ${PACOTES}${FIM}"
  echo "Se pedir senha, digite a do REMnux (malware). Ela não aparece enquanto você digita."
  sudo apt-get update -qq && sudo DEBIAN_FRONTEND=noninteractive apt-get install -y $PACOTES
  conferir
fi

echo
if [ ${#FALTAM_APT[@]} -eq 0 ] && [ ${#FALTAM_REMNUX[@]} -eq 0 ]; then
  echo "${VERDE}${NEGRITO}Tudo pronto.${FIM} Agora tire (ou refaça) o snapshot Limpa."
elif [ ${#FALTAM_APT[@]} -eq 0 ]; then
  echo "${AMARELO}${NEGRITO}Faltam ferramentas do próprio REMnux (${FALTAM_REMNUX[*]}).${FIM}"
  echo "Rode a atualização do REMnux e depois este script de novo:"
  echo "    sudo remnux install"
  exit 1
else
  echo "${VERMELHO}${NEGRITO}Não consegui instalar tudo.${FIM} Confira se a internet da VM está funcionando e rode o script de novo."
  echo "Se continuar, tire um print desta tela e leve para o início da próxima aula."
  exit 1
fi
