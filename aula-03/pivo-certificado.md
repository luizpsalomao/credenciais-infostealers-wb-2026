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

Copie o serial suspeito e rode de novo:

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
