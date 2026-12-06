# Aula 03 · Infostealer Operations

10/12/2026 · Fundamentos de análise de malware · Análise guiada · Pivô pelo certificado · Fluxo do ecossistema:
aquisição e distribuição

| Material | Descrição |
|---|---|
| [analise-guiada-putty.md](analise-guiada-putty.md) | **Guia prático** para acompanhar a aula, com hash, tipo, strings e entropia e as quatro etapas da análise estática de um executável (putty.exe), com todos os comandos e o modelo de ficha |
| [amostras-e-sandboxes.md](amostras-e-sandboxes.md) | **Guia prático** para criar as contas e chaves de API, baixar amostras do MalwareBazaar, conferir o hash e consultar várias sandboxes de uma vez pelo terminal |
| [pivo-certificado.md](pivo-certificado.md) | **Guia prático** que vai do certificado do PuTTY a um malware assinado com o nome do mesmo autor |
| [lendo-o-setup2.md](lendo-o-setup2.md) | **Guia prático** para ler, linha por linha, o script que o ClickFix baixa (pedido de administrador, exclusões no antivírus, data falsa) |
| [amostras/](amostras/LEIA-ME.md) | ⚠️ **Amostra real**, em zip com senha `infected`, para análise e estudo, o `setup2.ps1` |
| [ferramentas/](ferramentas/) | `sandbox_api.py`, `cert.sh` e `env-exemplo.txt` (modelo do arquivo de chaves) |
| [fluxo-aquisicao-distribuicao.md](fluxo-aquisicao-distribuicao.md) | Guia de consulta sobre a cadeia do crime, a aquisição (MaaS, painel, iscas vendidas como serviço) e a distribuição (ClickFix e variantes, o script setup2.ps1, crack e busca, repositórios e pacotes falsos) |
| [Glossário](../glossario.md) | Termos da aula |
| [Referências](../referencias/aula-03.md) | Referências da aula em ABNT, com link |

## Antes de começar

- Laboratório **REMnux** montado e com snapshot limpo ([aula-02/lab/lab-remnux.md](../aula-02/lab/lab-remnux.md)). Para
  conferir e instalar de uma vez as ferramentas da aula, rode no REMnux o comando do Passo 7 do guia
  ([preparar-remnux.sh](../aula-02/lab/preparar-remnux.sh)).
- Contas gratuitas criadas no abuse.ch, Triage e VirusTotal (passo a passo em [amostras-e-sandboxes.md](amostras-e-sandboxes.md)).
  Filescan e Hybrid Analysis são opcionais.
- Atualize o repositório com `git pull` (ou baixe o ZIP de novo) e copie a pasta `ferramentas/` para `~/Desktop/lab`
  na VM.

## Regras de ética e segurança

1. Amostras reais só no laboratório isolado. Os zips do MalwareBazaar usam a senha `infected`.
2. Não execute amostras. A análise desta aula é estática. Para scripts, acrescente `.txt` ao nome depois de extrair.
3. Pesquise o hash antes de enviar qualquer arquivo a uma sandbox. Nunca envie arquivos com dados seus ou da empresa.
4. O arquivo `.env` guarda suas chaves de API. Não compartilhe nem publique.
5. Não acesse sites de vazamento, fóruns ou mercados criminosos. Compartilhamento em aula no máximo **TLP:GREEN**.
