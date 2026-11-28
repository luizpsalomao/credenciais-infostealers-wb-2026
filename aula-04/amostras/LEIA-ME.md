# Amostras da Aula 04

> ⚠️ **AMOSTRA REAL DE MALWARE, protegida por senha, para análise e estudo.**
> Abra **somente** dentro do laboratório REMnux ([aula-02/lab/lab-remnux.md](../../aula-02/lab/lab-remnux.md)), com
> snapshot limpo. Nunca extraia no seu computador pessoal ou corporativo. Não execute.
> Senha dos zips: **`infected`**.

| Arquivo zip | Conteúdo | SHA-256 do conteúdo | Família / papel | Origem pública |
|---|---|---|---|---|
| `adobe-updater.hta_7c0706ae.zip` | `adobe-updater.hta` (aplicativo HTML do Windows, 3,5 KB) | `7c0706ae79f3245afd7a6d3bdb81a38a7c91d9cd6a55584e480774a31088edfa` | Primeiro estágio em script; MalwareBazaar atribui ao Amadey (loader) | MalwareBazaar; Triage 261020-pa5thshs8y (nota 7) |

Índice de todas as amostras do curso: [amostras.md](../../amostras.md).

## Como extrair com segurança

```bash
cd ~/Desktop/lab && mkdir -p hta && cd hta
cp <caminho do repositório>/aula-04/amostras/adobe-updater.hta_7c0706ae.zip .
7z x adobe-updater.hta_7c0706ae.zip -pinfected
mv 7c0706ae*.hta adobe-updater.hta.txt           # renomear para .txt evita execução acidental
sha256sum adobe-updater.hta.txt                    # tem de dar 7c0706ae...edfa
less -N adobe-updater.hta.txt                      # é texto: leia
```

O que procurar na leitura (confira com os slides da aula): o teste de administrador (`net session`), a remoção da
marca de arquivo baixado (`Zone.Identifier`), a espera com `ping`, a página aberta no Edge como distração e o `curl`
baixando um `.msi`. **Não** acesse os endereços que aparecem no arquivo.
