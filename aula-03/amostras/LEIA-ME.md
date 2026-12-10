# Amostras da Aula 03

> ⚠️ **AMOSTRA REAL DE MALWARE, protegida por senha, para análise e estudo.**
> Abra **somente** dentro do laboratório REMnux ([aula-02/lab/lab-remnux.md](../../aula-02/lab/lab-remnux.md)), com
> snapshot limpo. Nunca extraia no seu computador pessoal ou corporativo. Não execute.
> A senha dos zips é **`infected`**.

| Arquivo zip | Conteúdo | SHA-256 do conteúdo | Família / papel | Origem pública |
|---|---|---|---|---|
| `redline.exe_f7856dc0.zip` | `redline.exe` (executável .NET de 64 bits, 321 KB) | `f7856dc0d9a74e8bccfc47b55b24fe170f568b87feb7a8cb9c54fd81eee0f68d` | RedLine Stealer (Metastealer), infostealer. Comparação lado a lado com o PuTTY | MalwareBazaar (RedLineStealer, visto em 19/10/2026); Triage 261019-lygj2sttex (nota 10) |
| `setup2.ps1_89a5b364.zip` | `setup2.ps1` (script PowerShell, 5 KB) | `89a5b3649ae6a64529731be665941ef5656a964ae91f9e52a265b3fc30f7310c` | Loader entregue por ClickFix (sem família atribuída) | MalwareBazaar (etiquetas ClickFix, dropper, powershell; visto em 13/11/2026), URLhaus 4065546, urlscan.io (varredura de 14/11/2026) |

Guias de uso em [analise-guiada-putty.md](../analise-guiada-putty.md) (RedLine) e [lendo-o-setup2.md](../lendo-o-setup2.md)
(setup2). Índice de todas as amostras do curso em [amostras.md](../../amostras.md).

O exercício de download do MalwareBazaar usa o `adobe-updater.hta` (SHA-256 `7c0706ae79f3245afd7a6d3bdb81a38a7c91d9cd6a55584e480774a31088edfa`),
baixado do próprio MalwareBazaar. Uma cópia fica em [aula-04/amostras](../../aula-04/amostras/LEIA-ME.md), porque a
amostra volta na Aula 04. Todos os hashes da aula, prontos para copiar, estão no [README da Aula 03](../README.md#hashes-da-aula).

## Como baixar e extrair com segurança

Os comandos baixam o zip direto do repositório público, dentro do REMnux. Também dá para baixar pelo navegador do
REMnux, pelos links [redline.exe_f7856dc0.zip](https://github.com/luizpsalomao/credenciais-infostealers-wb-2026/raw/main/aula-03/amostras/redline.exe_f7856dc0.zip) e
[setup2.ps1_89a5b364.zip](https://github.com/luizpsalomao/credenciais-infostealers-wb-2026/raw/main/aula-03/amostras/setup2.ps1_89a5b364.zip).

**RedLine** (análise guiada, na mesma pasta do PuTTY):

```bash
mkdir -p ~/Desktop/lab/putty && cd ~/Desktop/lab/putty
curl -LO https://github.com/luizpsalomao/credenciais-infostealers-wb-2026/raw/main/aula-03/amostras/redline.exe_f7856dc0.zip
7z x redline.exe_f7856dc0.zip -pinfected
mv f7856dc0*.exe redline.exe
sha256sum redline.exe                              # tem de dar f7856dc0...0f68d
```

**setup2.ps1**:

```bash
cd ~/Desktop/lab && mkdir -p setup2 && cd setup2
curl -LO https://github.com/luizpsalomao/credenciais-infostealers-wb-2026/raw/main/aula-03/amostras/setup2.ps1_89a5b364.zip
7z x setup2.ps1_89a5b364.zip -pinfected
mv 89a5b3649ae6a645*.ps1 setup2.ps1.txt          # renomear para .txt evita execução acidental
sha256sum setup2.ps1.txt                           # tem de dar 89a5b364...310c
```

O script baixava os próximos estágios de `82.25.63[.]25`. **Não** acesse esse endereço, porque tudo o que se precisa saber está
no próprio texto do script e nos relatórios públicos.
