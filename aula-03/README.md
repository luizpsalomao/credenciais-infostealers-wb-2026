# Aula 03 · Infostealer Operations

10/12/2026 · Fundamentos de análise de malware · Análise guiada · Pivô pelo certificado · Fluxo do ecossistema,
aquisição e distribuição

Esta página segue a **ordem da aula**. Cada etapa diz qual guia abrir e o que executar no REMnux.

## Antes da aula

1. **Laboratório REMnux** montado e com snapshot **Limpa** ([aula-02/lab/lab-remnux.md](../aula-02/lab/lab-remnux.md)).
2. **Ferramentas conferidas.** No REMnux, rode o Passo 7 do guia do laboratório, que confere e instala tudo o que a aula
   usa.

   ```bash
   curl -LO https://raw.githubusercontent.com/luizpsalomao/credenciais-infostealers-wb-2026/main/aula-02/lab/preparar-remnux.sh && bash preparar-remnux.sh
   ```

3. **Contas gratuitas** no abuse.ch, Triage e VirusTotal, com as chaves no arquivo `.env` (passo a passo nas seções 1 e
   2 de [amostras-e-sandboxes.md](amostras-e-sandboxes.md)). Filescan e Hybrid Analysis são opcionais.
4. **Pasta do lab.** Copie para `~/Desktop/lab` os arquivos de [ferramentas/](ferramentas/), o `sandbox_api.py`, o
   `cert.sh` e o `env-exemplo.txt` (modelo do `.env`).

## Roteiro da aula, na ordem

| # | Etapa | Guia | O que você executa |
|---|---|---|---|
| 1 | Análise guiada do **putty.exe**, com o **redline.exe** lado a lado | [analise-guiada-putty.md](analise-guiada-putty.md), seções 0 a 3 | Baixa o PuTTY e o RedLine, e roda `sha256sum`, `file`, `stat`, `exiftool`, `diec`, `objdump` (ou `readpe`), `pedump`, `osslsigncode` e `strings` nos dois |
| 2 | Bônus · análise estática avançada do RedLine | [analise-guiada-putty.md, bônus](analise-guiada-putty.md#bônus--análise-estática-avançada-do-redline-opcional) | Descompila com `ilspycmd`, acha a configuração, extrai a DLL escondida e vê onde os dados roubados ficam |
| 3 | Inteligência sobre os dois arquivos | [analise-guiada-putty.md, seção 4](analise-guiada-putty.md#4-inteligência) | Pesquisa os hashes no VirusTotal, Triage e Filescan, ou `python3 sandbox_api.py consultar <hash>` |
| 4 | Baixar uma amostra do MalwareBazaar e consultar sandboxes pelo terminal | [amostras-e-sandboxes.md](amostras-e-sandboxes.md), seções 3 a 5 | Baixa o `adobe-updater.hta` pelo hash, confere o SHA-256 e roda o `sandbox_api.py` |
| 5 | Pivô pelo certificado | [pivo-certificado.md](pivo-certificado.md) | Roda `./cert.sh` e depois `./cert.sh 7ddfabe9705e22ac4f425f0f983d022d` |
| 6 | Fluxo do ecossistema e o script do ClickFix | [lendo-o-setup2.md](lendo-o-setup2.md) e [fluxo-aquisicao-distribuicao.md](fluxo-aquisicao-distribuicao.md) | Lê o `setup2.ps1` com `less -N`, sem executar |

## Hashes da aula

Para copiar quando precisar (no GitHub, o botão no canto de cada caixa copia o hash).

**putty.exe**, PuTTY 0.85 legítimo, amostra de treino da análise guiada

```text
d01fdb5aae8f112526040a39b0bfb9e27d813003178645e65f8d1cfdb2a26c87
```

**redline.exe**, RedLine Stealer, comparação lado a lado ([aula-03/amostras](amostras/LEIA-ME.md))

```text
f7856dc0d9a74e8bccfc47b55b24fe170f568b87feb7a8cb9c54fd81eee0f68d
```

**dll_escondida.bin**, a DLL extraída de dentro do RedLine no bônus

```text
9ac0f1863b43f2329c040bd084029a9ca63b7e6ef3aca16186b1b30627b8c0fe
```

**adobe-updater.hta**, primeiro estágio ligado ao Amadey, exercício de download do MalwareBazaar
([aula-04/amostras](../aula-04/amostras/LEIA-ME.md))

```text
7c0706ae79f3245afd7a6d3bdb81a38a7c91d9cd6a55584e480774a31088edfa
```

**Phemedrone Stealer**, exemplo do `sandbox_api.py consultar` (só consulta, não está no repositório)

```text
a4872844199c61e4e2090777825b26d876cb8876db6272f4b420e0c56e238fb1
```

**voicemail_987654334567.exe**, arquivo assinado com o certificado que destoa, no pivô pelo certificado (só consulta)

```text
da8cbb4fb4ba7c4fd60729d92b576add36db1a4a33ff260d1669d619d91acc34
```

**setup2.ps1**, loader entregue por ClickFix ([aula-03/amostras](amostras/LEIA-ME.md))

```text
89a5b3649ae6a64529731be665941ef5656a964ae91f9e52a265b3fc30f7310c
```

Índice de todas as amostras do curso em [amostras.md](../amostras.md).

## Todo o material da aula

| Material | Descrição |
|---|---|
| [analise-guiada-putty.md](analise-guiada-putty.md) | **Guia prático** da análise guiada, com o putty.exe e o redline.exe lado a lado em cada comando, o bônus de análise estática avançada e o modelo de ficha |
| [amostras-e-sandboxes.md](amostras-e-sandboxes.md) | **Guia prático** para criar as contas e chaves de API, baixar amostras do MalwareBazaar, conferir o hash e consultar várias sandboxes de uma vez pelo terminal |
| [pivo-certificado.md](pivo-certificado.md) | **Guia prático** que vai do certificado do PuTTY a um malware assinado com o nome do mesmo autor, com as consultas de API explicadas |
| [lendo-o-setup2.md](lendo-o-setup2.md) | **Guia prático** para ler, linha por linha, o script que o ClickFix baixa (pedido de administrador, exclusões no antivírus, data falsa) |
| [amostras/](amostras/LEIA-ME.md) | ⚠️ **Amostras reais**, em zip com senha `infected`, o `redline.exe` e o `setup2.ps1` |
| [ferramentas/](ferramentas/) | `sandbox_api.py`, `cert.sh` e `env-exemplo.txt` (modelo do arquivo de chaves) |
| [fluxo-aquisicao-distribuicao.md](fluxo-aquisicao-distribuicao.md) | Guia de consulta sobre a cadeia do crime, a aquisição (MaaS, painel, iscas vendidas como serviço) e a distribuição (ClickFix e variantes, o script setup2.ps1, crack e busca, repositórios e pacotes falsos) |
| [Glossário](../glossario.md) | Termos da aula |
| [Referências](../referencias/aula-03.md) | Referências da aula em ABNT, com link |

## Regras de ética e segurança

1. Amostras reais só no laboratório isolado. Os zips usam a senha `infected`.
2. Não execute amostras. A análise desta aula é estática. Para scripts, acrescente `.txt` ao nome depois de extrair.
3. Pesquise o hash antes de enviar qualquer arquivo a uma sandbox. Nunca envie arquivos com dados seus ou da empresa.
4. O arquivo `.env` guarda suas chaves de API. Não compartilhe nem publique.
5. Não acesse sites de vazamento, fóruns ou mercados criminosos. Compartilhamento em aula no máximo **TLP:GREEN**.
