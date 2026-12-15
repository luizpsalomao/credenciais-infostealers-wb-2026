# Amostras da Aula 05 · CTF guiado

> ⚠️ **AMOSTRAS REAIS DE MALWARE, protegidas por senha, para análise e estudo.**
> Abra **somente** dentro do laboratório REMnux ([aula-02/lab/lab-remnux.md](../../aula-02/lab/lab-remnux.md)), com
> snapshot limpo. Nunca extraia no seu computador pessoal ou corporativo. Não execute.
> A senha dos zips é **`infected`**.

No CTF, a equipe de resposta do Laboratório Vereda coletou estes dois arquivos de dentro da máquina infectada
(FIN-NB02), pela função de coleta de arquivo do EDR, e guardou cada um num zip com senha. É o que acontece num caso
real: o analista recebe o arquivo da própria vítima, com o nome e a pasta que ele tinha lá. Os executáveis são reais e
foram publicados em sandboxes públicas. A empresa e a máquina são simuladas.

As famílias não aparecem aqui de propósito. Descobri-las faz parte do exercício.

| Arquivo zip | Conteúdo | Onde estava na FIN-NB02 | SHA-256 do conteúdo | Pergunta do CTF |
|---|---|---|---|---|
| `Office2024_Ativador.exe_d3b3a497.zip` | `Office2024_Ativador.exe` (PE32, 170 KB) | `C:\Users\paula.reis\Downloads\Office_2024_Ativador\` | `d3b3a4973f2513fc0513039eab279fc808fcb48ce4ce3a0bc5c3b734217cafaf` | 4 |
| `h0pK2fKQXKV.exe_c1665e2c.zip` | `h0pK2fKQXKV.exe` (PE32 .NET, 156 KB) | `C:\Users\paula.reis\AppData\Roaming\kCFEneDxh\` | `c1665e2c547eb253841cccfb8a63e8feb9d3a51a17771c4b0459c0615bf795cd` | 7 |

O índice de todas as amostras do curso está em [amostras.md](../../amostras.md).

## Como baixar e extrair com segurança

Dentro do REMnux. Também dá para baixar pelo navegador do REMnux, clicando no zip nesta pasta do GitHub.

```bash
cd ~/Desktop/lab && mkdir -p ctf && cd ctf
curl -LO https://github.com/luizpsalomao/credenciais-infostealers-wb-2026/raw/main/aula-05/amostras/Office2024_Ativador.exe_d3b3a497.zip
curl -LO https://github.com/luizpsalomao/credenciais-infostealers-wb-2026/raw/main/aula-05/amostras/h0pK2fKQXKV.exe_c1665e2c.zip
7z x Office2024_Ativador.exe_d3b3a497.zip -pinfected
7z x h0pK2fKQXKV.exe_c1665e2c.zip -pinfected
sha256sum *.exe        # confira com a tabela acima
```

Os comandos de análise de cada pergunta estão no painel do CTF, na caixa "Com comando". **Não** acesse os endereços
que aparecem nas strings.
