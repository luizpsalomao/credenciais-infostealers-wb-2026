# Guia prático · obter amostras e consultar sandboxes (inclusive por API)

Roteiro para executar junto com a aula, na VM REMnux. Ensina a achar uma amostra pelo hash, ler o que já se sabe
sobre ela e consultar várias bases de uma vez com o script [`ferramentas/sandbox_api.py`](ferramentas/sandbox_api.py).

**Tempo:** cerca de 30 minutos (mais o tempo de criar as contas). **Onde:** VM REMnux, com internet.

> **Regras.** Amostras reais só no laboratório isolado. O zip do MalwareBazaar tem sempre a senha `infected`. Não
> execute nada. Para scripts, acrescente `.txt` ao nome depois de extrair, para não rodar por engano. **Sempre
> consulte antes de enviar**. Se a amostra já foi analisada, não gaste cota nem exponha arquivos.

---

## 1. Criar as contas e pegar as chaves de API (uma vez só)

Todas têm plano gratuito. A chave fica na página de perfil ou de API de cada serviço.

| Serviço | Para que serve | Onde criar e pegar a chave | Nome no `.env` |
|---|---|---|---|
| abuse.ch (MalwareBazaar, ThreatFox, URLhaus) | Repositório de amostras, com família, etiquetas e download | https://auth.abuse.ch (a mesma conta vale para os três, e ali se gera a **Auth-Key**) | `ABUSE_AUTH_KEY` |
| Recorded Future Triage | Sandbox com nota, família, configuração extraída e PCAP | https://tria.ge, crie a conta e copie a chave em *Account* | `TRIAGE_API_KEY` |
| VirusTotal | Agregador de antivírus | https://www.virustotal.com, perfil › *API key* (4 consultas por minuto no plano gratuito) | `API_KEY_VT` |
| Filescan (OPSWAT) | Sandbox e reputação | https://www.filescan.io, perfil › *API Key* | `API_KEY_FILESCAN` |
| Hybrid Analysis | Sandbox | https://hybrid-analysis.com, perfil › *API key* | `HYBRID_ANALYSIS_API` |

Nenhuma chave é obrigatória para o `consultar`. O serviço sem chave aparece como erro e os outros seguem.
Para o [pivô pelo certificado](pivo-certificado.md), a do abuse.ch é obrigatória.

---

## 2. Montar a pasta do lab

```bash
mkdir -p ~/Desktop/lab && cd ~/Desktop/lab
```

Copie para essa pasta o [`sandbox_api.py`](ferramentas/sandbox_api.py) (pelo `git pull` do repositório ou colando o
conteúdo no `nano sandbox_api.py`). Depois crie o arquivo de chaves a partir do modelo
[`env-exemplo.txt`](ferramentas/env-exemplo.txt):

```bash
nano .env
```

```text
ABUSE_AUTH_KEY=sua_chave_abuse_ch
TRIAGE_API_KEY=sua_chave_triage
API_KEY_VT=sua_chave_virustotal
API_KEY_FILESCAN=sua_chave_filescan
HYBRID_ANALYSIS_API=sua_chave_hybrid_analysis
```

Confira que os dois arquivos estão lado a lado e proteja o `.env`:

```bash
ls -la
chmod 600 .env
```

> O `.env` guarda segredos. Nunca o envie a ninguém nem o coloque em repositório.

O script usa a biblioteca `requests`, que já vem no REMnux. Em outra máquina, rode `pip install requests`.

---

## 3. Achar e baixar uma amostra pelo navegador

A amostra do exercício (a mesma dos slides) é o **`adobe-updater.hta`**, um aplicativo HTML do Windows (HTA) de 3,5 KB
que finge ser atualização da Adobe. É um primeiro estágio de infecção, ligado ao Amadey segundo o MalwareBazaar.

```text
7c0706ae79f3245afd7a6d3bdb81a38a7c91d9cd6a55584e480774a31088edfa
```

1. Acesse https://bazaar.abuse.ch e pesquise `sha256:7c0706ae79f3245afd7a6d3bdb81a38a7c91d9cd6a55584e480774a31088edfa`.
2. **Antes de baixar, leia a página**, com tipo do arquivo, família atribuída, etiquetas, quem enviou, regras YARA e
   links para os relatórios das sandboxes. Muitas vezes a página já responde metade das perguntas.
3. Clique em **Download sample** e virá um `.zip` com senha `infected`.
4. Mova o zip para uma pasta do lab e extraia.

   ```bash
   mkdir -p ~/Desktop/lab/amostra && cd ~/Desktop/lab/amostra
   mv ~/Downloads/7c0706ae*.zip .
   7z x 7c0706ae*.zip -pinfected
   mv 7c0706ae*.hta adobe-updater.hta.txt     # script com .txt no fim evita execução acidental
   ```

5. **Confira o hash antes de qualquer outra coisa.** O resultado tem de ser igual ao que você pesquisou.

   ```bash
   sha256sum adobe-updater.hta.txt            # tem de dar 7c0706ae...edfa
   ```

Se o download do MalwareBazaar falhar, a mesma amostra está no repositório do curso, em
[aula-04/amostras](../aula-04/amostras/LEIA-ME.md), e volta na Aula 04.

---

## 4. Ver se alguém já analisou

- **Triage:** aba **Reports**, busca pelo hash.
- **Filescan:** aba **Threat Hunting**, busca pelo hash.

Se já existe relatório, leia-o, porque é tempo e cota poupados.

---

## 5. Tudo de uma vez pelo terminal

```bash
cd ~/Desktop/lab
python3 sandbox_api.py                       # sem argumentos: mostra a ajuda
python3 sandbox_api.py consultar <sha256>    # o hash em todas as bases
```

Exemplo com um Phemedrone Stealer público:

```bash
python3 sandbox_api.py consultar a4872844199c61e4e2090777825b26d876cb8876db6272f4b420e0c56e238fb1
```

| Linha | O que ler |
|---|---|
| MalwareBazaar | família, tipo, etiquetas e link |
| Triage | nota (0 a 10), família e, quando houver, o **C2** extraído da configuração |
| VirusTotal | detecções (x de y) e rótulo sugerido |
| Filescan / Hybrid Analysis | veredito |

Outros comandos:

```bash
python3 sandbox_api.py baixar <sha256> [pasta]               # baixa o zip do MalwareBazaar (senha infected), sem extrair
python3 sandbox_api.py pcap <id do Triage> [pasta]           # baixa o tráfego de rede capturado pelo Triage
python3 sandbox_api.py enviar <arquivo> [triage|vt|filescan] # só se ninguém analisou antes
```

**Problemas comuns**

| Mensagem | Causa provável |
|---|---|
| `FileNotFoundError: ... .env` | o `.env` não está na mesma pasta do script |
| `401` ou `Unauthorized` | chave errada, com espaço sobrando ou ainda não ativada |
| `429` | cota estourada (no VirusTotal, espere um minuto) |
| `erro: 'API_KEY_VT'` (ou outro nome) | falta essa linha no `.env`, e o serviço fica de fora e os outros seguem |
| `não encontrado` | a base não conhece aquele hash, e não é erro |
