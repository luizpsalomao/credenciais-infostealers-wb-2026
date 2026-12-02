# Guia prático · análise guiada de um executável (putty.exe)

Roteiro para executar junto com a aula, com a tela dividida, slides de um lado, este guia e o terminal do outro.
Usamos um arquivo **legítimo** (o PuTTY, baixado do site oficial) para treinar o método sem risco. Ninguém executa nada:
toda a análise é estática, no laboratório REMnux montado na Aula 02 ([lab-remnux.md](../aula-02/lab/lab-remnux.md)).

**Tempo:** cerca de 40 minutos. **Onde:** VM REMnux. **O que entregar:** a ficha da amostra (modelo no fim).

O método tem quatro etapas, e cada uma termina num *checkpoint*, uma pergunta que decide se vale continuar:

| Etapa | Pergunta |
|---|---|
| 1. Aquisição e cadeia de custódia | O arquivo que analiso é exatamente o que coletei? |
| 2. Triagem | Existe algo suspeito o bastante para gastar mais tempo? |
| 3. Análise estática básica | O que o arquivo diz sobre si mesmo? |
| 4. Inteligência | O que o mundo já sabe sobre ele? |

---

## 0. Aquecimento com hash, tipo, strings e entropia

Antes do executável, os quatro conceitos num arquivo de texto qualquer.

```bash
cd ~/Desktop
nano teste.txt            # escreva a palavra teste, salve com Ctrl+O e saia com Ctrl+X
sha256sum teste.txt       # impressão digital forte (64 caracteres)
md5sum teste.txt          # impressão digital curta e antiga, ainda usada nas buscas
```

Abra o arquivo de novo, troque uma letra (`Teste`) e recalcule o `sha256sum`. O hash muda por completo. Hash igual
significa o mesmo arquivo, em qualquer lugar do mundo.

```bash
file teste.txt            # teste.txt: ASCII text
mv teste.txt teste        # tira a extensão
file teste                # continua ASCII text, o tipo vem do conteúdo, não do nome
strings teste             # mostra as sequências de caracteres legíveis
```

**Entropia** mede o quão aleatórios são os bytes, de 0 a 8. Texto e código ficam entre 4 e 6, e dados comprimidos ou
criptografados, perto de 8. No Detect It Easy (abra o DIE gráfico no REMnux, carregue o arquivo e clique em
**Entropy**), o arquivo `teste` dá cerca de **1,9: not packed**.

---

## 1. Aquisição e cadeia de custódia

```bash
mkdir -p ~/Desktop/lab/putty
cd ~/Desktop/lab/putty
curl -LO https://the.earth.li/~sgtatham/putty/latest/w64/putty.exe
ls
```

Calcule os hashes **assim que o arquivo chegar** e anote na ficha:

```bash
sha256sum putty.exe
md5sum putty.exe
```

Descubra o tipo real e os metadados:

```bash
file putty.exe      # PE32+ executable (GUI) x86-64, for MS Windows, 10 sections
stat putty.exe      # tamanho em bytes e as datas do arquivo no disco
exiftool putty.exe  # metadados gravados dentro do arquivo
```

| Comando | O que observar |
|---|---|
| `file` | **PE32+** = executável Windows de 64 bits (PE32 seria 32 bits). **GUI** = programa com janela. Número de seções |
| `stat` | **Modify** (conteúdo), **Change** (metadados), **Access** (último acesso), **Birth** (criação naquele disco). Se o acesso é depois da coleta, o arquivo foi aberto |
| `exiftool` | **Time Stamp** (data de compilação), **Entry Point**, versão do produto. São pistas **forjáveis** e nunca provam nada sozinhas |

> Os valores mudam a cada nova versão do PuTTY. Em 13/11/2026, a versão 0.85 tinha SHA-256
> `d01fdb5aae8f112526040a39b0bfb9e27d813003178645e65f8d1cfdb2a26c87`.

**Checkpoint 1.** Executável Windows de 64 bits com janela, que declara ser o PuTTY de Simon Tatham, hashes
registrados. Nenhum indício de malware, então siga para a triagem.

---

## 2. Triagem

### Detect It Easy

```bash
diec putty.exe                    # compilador e ferramenta de assinatura
diec --heuristicscan putty.exe    # acrescenta suspeitas por heurística
diec --entropy putty.exe          # entropia total e por seção
```

- O `--heuristicscan` pode mostrar **Packer: Generic**. É uma suspeita a confirmar, não uma conclusão.
- No `--entropy`, veja **onde** está a entropia alta. No PuTTY, está só no **.rsrc** (ícones e recursos) e no
  **overlay** (a assinatura anexada ao fim do arquivo). O código (**.text**) fica normal, em torno de 6,4.
- Na prática, seção de código acima de **7,2** e quase sem strings é sinal forte de empacotamento.

### Seções

```bash
objdump -h putty.exe
```

Só o `.text` deve estar marcado como **CODE**. Nomes padrão do compilador da Microsoft (`.text`, `.rdata`, `.data`,
`.pdata`, `.rsrc`, `.reloc`) não são suspeitos, mas nomes estranhos (`UPX0`, `.vmp0`, aleatórios) merecem atenção.

### Importações

```bash
pedump --imports putty.exe | less    # q para sair
```

As importações mostram quais funções do Windows o programa pode usar. No PuTTY aparecem muitas da `GDI32.dll`
(desenhar janelas e texto), coerentes com um programa gráfico. O aviso `[?] can't find file_offset` é do pedump e não
interrompe a listagem.

### Assinatura digital

Se o osslsigncode não estiver instalado, rode `sudo apt update && sudo apt install -y osslsigncode`.

```bash
# Quem assinou?
osslsigncode verify -in putty.exe 2>&1 | grep -A 5 "Signer's certificate:" | head -n 6
# A assinatura é válida?
osslsigncode verify -in putty.exe 2>&1 | grep "^Signature verification:" | sort -u
```

Anote na ficha o **Subject** (quem assinou), o **Issuer** (a autoridade certificadora) e o **Serial** do certificado.
O serial será o ponto de partida do [pivô pelo certificado](pivo-certificado.md).

Para ver o mesmo certificado por dentro do arquivo, abra o **pe-tree** (no REMnux, `pe-tree putty.exe`) e expanda
`SECURITY_DIRECTORY`.

> Assinatura válida **não** é atestado de inocência. Certificados são roubados, obtidos com fraude ou usados para
> assinar malware. Em CTI, o certificado é um artefato que liga amostras da mesma campanha.

**Checkpoint 2.** A suspeita de packer veio de uma heurística, a entropia alta está só nos ícones e na assinatura,
seções e importações são coerentes e a assinatura é válida e do autor. A hipótese mais forte é o PuTTY legítimo.

---

## 3. Análise estática básica com strings

```bash
strings -a putty.exe -n 5 | grep -i http
floss putty.exe | less          # opcional, recupera também strings montadas em execução (demora mais)
```

No PuTTY aparecem o site do autor e as URLs da cadeia do certificado (Sectigo, USERTrust). Num malware, procure
URLs, IPs, domínios, caminhos de arquivo, comandos e nomes de navegadores ou carteiras.

**Checkpoint 3.** Strings compatíveis com o que o arquivo declara ser.

---

## 4. Inteligência

Pesquise o **SHA-256** (nunca envie o arquivo antes de pesquisar):

| Serviço | Onde | O que olhar |
|---|---|---|
| VirusTotal | https://www.virustotal.com, busca pelo hash | Aba **Detection** (quantos detectam), **Details** (assinatura, datas), **Behavior** (sandboxes) |
| Triage | https://tria.ge, aba **Reports**, busca `sha256:<hash>` | Nota de 0 a 10, família, comportamento, configuração extraída |
| Filescan | https://www.filescan.io, aba **Threat Hunting** | Veredito e indicadores |

Ou tudo de uma vez pelo terminal, com o script do guia [amostras-e-sandboxes.md](amostras-e-sandboxes.md):

```bash
python3 sandbox_api.py consultar <sha256>
```

**Conclusão esperada.** Binário legítimo, sem suspeitas. O valor do exercício está no método, e cada etapa responde a
uma pergunta, e só se avança quando a anterior não resolve.

---

## Modelo de ficha da amostra

```text
Arquivo:            putty.exe
Origem / data:      https://the.earth.li/~sgtatham/putty/latest/w64/putty.exe  ·  dd/mm/aaaa hh:mm
SHA-256:
MD5:
Tipo (file):
Tamanho (stat):
Compilação (exiftool):
Assinatura:         Subject / Issuer / Serial / válida?
Entropia:           total / seções acima de 7,2
Imports relevantes:
Strings relevantes:
Inteligência:       VirusTotal x/y · Triage nota · família
Conclusão (com grau de confiança):
```
