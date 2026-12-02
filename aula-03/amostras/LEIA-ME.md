# Amostras da Aula 03

> ⚠️ **AMOSTRA REAL DE MALWARE, protegida por senha, para análise e estudo.**
> Abra **somente** dentro do laboratório REMnux ([aula-02/lab/lab-remnux.md](../../aula-02/lab/lab-remnux.md)), com
> snapshot limpo. Nunca extraia no seu computador pessoal ou corporativo. Não execute.
> A senha dos zips é **`infected`**.

| Arquivo zip | Conteúdo | SHA-256 do conteúdo | Família / papel | Origem pública |
|---|---|---|---|---|
| `setup2.ps1_89a5b364.zip` | `setup2.ps1` (script PowerShell, 5 KB) | `89a5b3649ae6a64529731be665941ef5656a964ae91f9e52a265b3fc30f7310c` | Loader entregue por ClickFix (sem família atribuída) | MalwareBazaar (etiquetas ClickFix, dropper, powershell; visto em 13/11/2026), URLhaus 4065546, urlscan.io (varredura de 14/11/2026) |

Guia de uso em [lendo-o-setup2.md](../lendo-o-setup2.md). Índice de todas as amostras do curso:
[amostras.md](../../amostras.md).

## Como extrair com segurança

```bash
cd ~/Desktop/lab && mkdir -p setup2 && cd setup2
cp <caminho do repositório>/aula-03/amostras/setup2.ps1_89a5b364.zip .
7z x setup2.ps1_89a5b364.zip -pinfected
mv 89a5b3649ae6a645*.ps1 setup2.ps1.txt          # renomear para .txt evita execução acidental
sha256sum setup2.ps1.txt                           # tem de dar 89a5b364...310c
```

O script baixava os próximos estágios de `82.25.63[.]25`. **Não** acesse esse endereço, porque tudo o que se precisa saber está
no próprio texto do script e nos relatórios públicos.
