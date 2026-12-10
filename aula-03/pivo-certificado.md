# Guia prático · pivô pelo certificado de assinatura

Roteiro para executar junto com a aula, na VM REMnux. Parte do certificado que assina o PuTTY (visto na
[análise guiada](analise-guiada-putty.md)) e usa o MalwareBazaar para achar outros arquivos assinados pelo mesmo
certificado, ou por certificados com o mesmo nome de titular.

**Tempo:** cerca de 20 minutos. **Pré-requisitos:** a pasta `~/Desktop/lab` com o `.env` do guia
[amostras-e-sandboxes.md](amostras-e-sandboxes.md), com `ABUSE_AUTH_KEY` (obrigatória) e `API_KEY_VT` (opcional).

---

## A ideia

| Identificador | O que é | Identifica? |
|---|---|---|
| Titular (Subject) | O nome gravado no certificado, por exemplo "Simon Tatham" | **Não**, é só texto e qualquer um pode pedir um certificado com esse nome |
| Serial + emissor | O número de série dado pela autoridade certificadora | **Sim**, junto com o emissor |
| Fingerprint SHA-256 | O hash do certificado | **Sim**, único no mundo |
| SHA-256 do arquivo | O hash do que foi assinado | Identifica o arquivo |

### Como o script consulta as APIs

O `cert.sh` só automatiza três chamadas, que também podem ser feitas à mão. As duas primeiras vão para o mesmo endereço
do MalwareBazaar, `https://mb-api.abuse.ch/api/v1/`, por POST, com a sua chave no cabeçalho `Auth-Key`. O que muda é o
tipo de consulta (`query`) e o parâmetro.

```bash
# 1) arquivos assinados com um certificado, pelo serial
curl -s -H "Auth-Key: $ABUSE" https://mb-api.abuse.ch/api/v1/ \
  -d query=get_certificate -d serial_number=be8e1d85c5d2521b6d33379e3b8501a9

# 2) arquivos cujo certificado tem esse titular, pelo nome
curl -s -H "Auth-Key: $ABUSE" https://mb-api.abuse.ch/api/v1/ \
  -d query=get_subjectinfo --data-urlencode "subject_cn=Simon Tatham" -d limit=1000

# 3) o veredito de cada arquivo encontrado, no VirusTotal
curl -s -H "x-apikey: $VT" https://www.virustotal.com/api/v3/files/<sha256>
```

| Consulta | Parâmetro | Devolve |
|---|---|---|
| `get_certificate` | `serial_number` | Os arquivos assinados com aquele certificado |
| `get_subjectinfo` | `subject_cn` (e `limit`) | Os arquivos cujo certificado tem aquele titular, cada um com o serial do seu certificado. O script agrupa por serial, e é assim que o mesmo nome aparece com vários certificados |
| VirusTotal `files` | o SHA-256 no endereço | Detecções, rótulo e etiquetas como `signed` e `invalid-signature` |

No script, `$ABUSE` e `$VT` são lidos do `.env`. Nunca digite a chave direto no comando.

---

## 1. Preparar o script

```bash
sudo apt update && sudo apt install -y curl jq
cd ~/Desktop/lab
nano cert.sh            # cole o conteúdo de ferramentas/cert.sh, salve (Ctrl+O) e saia (Ctrl+X)
chmod +x cert.sh
```

O script procura o `.env` na pasta do script, na pasta atual, em `~/Desktop/lab`, `~/lab` e `~/lab/api`. Se estiver em
outro lugar, com `ENV_FILE=/caminho/.env ./cert.sh`.

---

## 2. Rodada 1, o certificado do PuTTY

```bash
./cert.sh
```

Sem argumentos, ele usa o serial do certificado legítimo do PuTTY (`be8e1d85c5d2521b6d33379e3b8501a9`) e o titular
"Simon Tatham". A saída tem duas partes:

1. **Arquivos assinados com esse serial.** Só arquivos legítimos, com nomes de PuTTY. Etiquetas como `Amadey` ou
   `dropped-by-Amadey` dizem **onde o arquivo apareceu** (por exemplo, baixado por uma infecção numa sandbox), não o
   que ele é.
2. **Todos os certificados com o nome do titular**, do mais antigo ao mais novo, com quantos arquivos cada um assinou
   e quando foram vistos.

**Procure o que destoa:** um certificado emitido enquanto o anterior ainda era válido, que assinou um único arquivo e
que não aparece em nenhuma versão oficial do PuTTY.

---

## 3. Rodada 2, o serial que destoa

A busca pelo **nome** (consulta 2) achou um certificado com o mesmo titular, "Simon Tatham", mas com o serial
`7ddfabe9705e22ac4f425f0f983d022d`, diferente do oficial `be8e1d85...`. Agora a pergunta é o que foi assinado com ele.
Copie esse serial e rode de novo, e o script faz a consulta 1 (`get_certificate`) com ele:

```bash
./cert.sh 7ddfabe9705e22ac4f425f0f983d022d
```

Para cada arquivo assinado, o script mostra o **SHA-256**, as etiquetas do MalwareBazaar e o veredito do VirusTotal
(detecções e se a assinatura é válida). A chave gratuita do VirusTotal aceita 4 consultas por minuto, e o script espera
16 segundos entre uma e outra.

Confira o hash no navegador, em https://www.virustotal.com/gui/file/da8cbb4fb4ba7c4fd60729d92b576add36db1a4a33ff260d1669d619d91acc34

---

## 4. O que registrar

- Serial, emissor e período de validade de cada certificado relevante.
- O arquivo assinado pelo certificado suspeito, com nome, SHA-256, detecções e situação da assinatura.
- A conclusão em linguagem de estimativa. No exemplo da aula, *é provável (confiança moderada) que o certificado
  7ddfabe9 tenha sido obtido em nome de Simon Tatham para assinar malware*.
- O que aumentaria a confiança seria confirmar com a autoridade certificadora (Sectigo) se o certificado foi revogado, ou
  um comunicado do autor do PuTTY.

> A lição é que "assinado por Simon Tatham" não basta. Quem identifica o certificado é o **serial com o emissor**, ou o
> fingerprint.
