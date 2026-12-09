# Índice de amostras do curso

> ⚠️ **Amostras reais de malware, protegidas por senha, para análise e estudo.** Cada amostra fica na pasta
> `amostras/` da aula em que é usada, num `.zip` com a senha **`infected`**, acompanhada de um `LEIA-ME`. Manipule
> somente no laboratório isolado da Aula 02 ([lab-remnux.md](aula-02/lab/lab-remnux.md)); nunca extraia na máquina
> pessoal ou corporativa e não execute.

| Aula | Amostra | Tipo | Família / papel | SHA-256 do conteúdo | Zip | Guia |
|---|---|---|---|---|---|---|
| 03 | `redline.exe` | executável .NET de 64 bits | RedLine Stealer (Metastealer), comparação lado a lado com o PuTTY | `f7856dc0d9a74e8bccfc47b55b24fe170f568b87feb7a8cb9c54fd81eee0f68d` | [aula-03/amostras](aula-03/amostras/LEIA-ME.md) | [analise-guiada-putty.md](aula-03/analise-guiada-putty.md) |
| 03 | `setup2.ps1` | script PowerShell | loader entregue por ClickFix | `89a5b3649ae6a64529731be665941ef5656a964ae91f9e52a265b3fc30f7310c` | [aula-03/amostras](aula-03/amostras/LEIA-ME.md) | [lendo-o-setup2.md](aula-03/lendo-o-setup2.md) |
| 04 | `adobe-updater.hta` | aplicativo HTML (HTA) | primeiro estágio; Amadey segundo o MalwareBazaar | `7c0706ae79f3245afd7a6d3bdb81a38a7c91d9cd6a55584e480774a31088edfa` | [aula-04/amostras](aula-04/amostras/LEIA-ME.md) | no LEIA-ME |

## Amostras consultadas só pelo hash (não estão no repositório)

Usadas em aula por consulta pública (MalwareBazaar, Triage, VirusTotal), sem download.

| Aula | Hash (SHA-256) | O que é | Onde aparece |
|---|---|---|---|
| 03 | `d01fdb5aae8f112526040a39b0bfb9e27d813003178645e65f8d1cfdb2a26c87` | `putty.exe` 0.85, **legítimo** (baixe do site oficial) | [analise-guiada-putty.md](aula-03/analise-guiada-putty.md) |
| 03 | `da8cbb4fb4ba7c4fd60729d92b576add36db1a4a33ff260d1669d619d91acc34` | `voicemail_*.exe`, assinado com certificado em nome do autor do PuTTY | [pivo-certificado.md](aula-03/pivo-certificado.md) |
| 03 | `a4872844199c61e4e2090777825b26d876cb8876db6272f4b420e0c56e238fb1` | Phemedrone Stealer (exemplo do `sandbox_api.py`) | [amostras-e-sandboxes.md](aula-03/amostras-e-sandboxes.md) |
| 03 | `261035900f4a14899133183e22ff1738c03e21d10537322b7dbf6706116f34bc` | release falso no GitHub, SalatStealer | [fluxo-aquisicao-distribuicao.md](aula-03/fluxo-aquisicao-distribuicao.md) |

## Regras

1. Confira o SHA-256 do conteúdo logo depois de extrair.
2. Renomeie scripts para `.txt` antes de abrir.
3. Não acesse os endereços que aparecem dentro das amostras.
4. Pesquise o hash antes de enviar qualquer arquivo a uma sandbox.
