# Fluxo do ecossistema, aquisição e distribuição (guia de consulta)

Resumo da segunda parte da Aula 03. O fluxo continua na Aula 04 (vídeo e jogo, infecção, captura, exfiltração e
monetização). Referências completas em [referencias/aula-03.md](../referencias/aula-03.md).

## A cadeia

**Desenvolvedor → Assinante → Distribuidor → Vítima → Log → Broker → Operador.** Cada papel deixa rastros com dono
(fórum, Telegram, hospedagem, registrador, carteira), e é nesses rastros que a investigação trabalha.

| Elo | Rastros típicos |
|---|---|
| Aquisição (desenvolvedor e assinante) | apelido no fórum, conta no Telegram, carteira, domínio do painel |
| Distribuição | canal ou vídeo, hospedagem, site invadido, domínio recém-criado, repositório falso |

## Aquisição

- O stealer é vendido como produto, com **vitrine** em fórum, **planos** mensais ou vitalícios, **painel** para o
  assinante gerar o arquivo e receber os logs (inclusive direto no Telegram).
- Os produtos competem por funcionalidade (navegadores, carteiras, separação de logs de empresa) ou juntam tudo num
  pacote (stealer, controle remoto, **clipper**, que troca o endereço da carteira copiado pela vítima).
- O mercado cresce, com 7,4 milhões de dispositivos infectados no 1º semestre de 2026 (Flashpoint), e Vidar, StealC e Lumma
  são as famílias mais prolíficas. Derrubar uma família não fecha o mercado.
- A **isca também é produto**, com kits de ClickFix vendidos como serviço (ErrTraffic, Exvicy) e stealers que já entregam a
  isca pronta ao assinante.

## Distribuição

**ClickFix.** Um site legítimo invadido recebe um script, e a página mostra um falso "confirme que é humano", copia um
comando para a área de transferência e instrui a vítima a abrir o terminal, colar e apertar Enter. Não há exploit nem
anexo, porque **quem executa é a vítima**. Segundo a Microsoft, foi o acesso inicial mais comum nos incidentes que ela atendeu
entre jul/2024 e jun/2025 (47%).

| Variante | Atalho | Onde fica o rastro |
|---|---|---|
| Clássico | Win + R | registro `RunMRU` |
| Terminal | Win + X → I | histórico do PowerShell (`ConsoleHost_history.txt`) |
| FileFix | Ctrl + L no Explorador | navegador abrindo o prompt de comando |
| macOS | ⌘ + Espaço → Terminal | comando `curl … | bash` |

A mesma família de isca começou como **falsa atualização de navegador** (SocGholish, ClearFake) e hoje inclui páginas
falsas de instalação de ferramentas de IA, que mandam colar um comando no terminal.

**O que o comando baixa.** O caso `setup2.ps1` mostra um loader completo, que pede administrador pelo aviso normal do
Windows, cria exclusões no antivírus, instala os programas maliciosos, troca a data dos arquivos para enganar o perito
(a data verdadeira fica no `$FILE_NAME` da MFT) e busca o endereço do servidor numa blockchain.

**Crack, busca e nuvem.** A página do programa pirata aparece no topo da busca (SEO poisoning) ou num anúncio pago;
o arquivo fica no MediaFire ou em nuvem, num zip com senha, e a isca pede para desligar o antivírus.

**Repositórios e pacotes (coleta própria de 28/11/2026).**

- No urlscan, 19 downloads de releases do GitHub marcados como malware em 30 dias. Contas novas, um commit, cópias de
  ferramentas conhecidas (o "zapret", para contornar bloqueio de Discord e YouTube), com as notas de versão copiadas do
  projeto legítimo.
- Dos 15 arquivos consultados, 6 foram identificados como **SalatStealer** (Triage, nota 10), 1 como RustyStealer com
  etiqueta santastealer, o restante detectado sem família atribuída.
- Pacotes de programação também carregam stealer, e o OSV registra código malicioso na versão 4.2.11 do pacote npm
  `html-to-gutenberg` (MAL-2026-6359).

## O que observar

| Onde | Sinal |
|---|---|
| Sites | o mesmo script em vários sites, páginas que viram "verificação" de repente |
| Domínios | isca em domínio com dias de vida, parecido com marca conhecida |
| Repositórios e pacotes | conta nova com um commit, cópia de ferramenta conhecida, release com zip ou rar, pacote com script de instalação |
| Na vítima | terminal aberto pelo navegador ou pelo atalho de teclado, logo após visitar um site |

## Para refazer

- [Análise guiada do putty.exe](analise-guiada-putty.md)
- [Amostras e sandboxes](amostras-e-sandboxes.md)
- [Pivô pelo certificado](pivo-certificado.md)
