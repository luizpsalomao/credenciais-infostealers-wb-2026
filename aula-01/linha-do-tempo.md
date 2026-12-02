# Linha do tempo, do vírus ao infostealer

Marcos vistos na Aula 01 (Módulo 2). Cada linha traz o que mudou e onde ler a fonte original. Referências completas
em [referencias/aula-01.md](../referencias/aula-01.md).

**A ideia central:** as capacidades de roubo de dados apareceram cedo, ainda nos spywares e trojans. O que transformou
o infostealer no que ele é hoje foi o **modelo de negócio**. O malware virou produto, a infecção virou serviço e o
dado roubado virou mercadoria.

## Primeiros programas, replicação e propagação

| Ano | Marco | O que mudou | Fonte |
|---|---|---|---|
| 1971 | **Creeper** | Experimento na ARPANET, um programa que se movia sozinho entre computadores ("I'm the Creeper, catch me if you can!"). Sem finalidade maliciosa. Mostrou que um código pode se deslocar pela rede | [Thomas, 2016](https://rst41.weebly.com/memories/creeper-and-reaper) |
| 1982 | **Elk Cloner** | Brincadeira de um estudante, para Apple II. Um dos primeiros vírus de microcomputador a circular fora do laboratório, por disquetes | [The Register, 2012](https://www.theregister.com/2012/12/14/first_virus_elk_cloner_creator_interviewed/) |
| 1983–1987 | **Fred Cohen** formaliza o "vírus de computador" | Experimentos com programas que infectam outros programas. A característica que define o vírus é infectar outro programa | [Cohen, 1987](https://www.cnsr.ictas.vt.edu/QEpaper/cohen.pdf) |
| 1986 | **Brain** | Primeiro vírus conhecido para IBM PC, no setor de inicialização de disquetes. Trazia nome e endereço dos autores | [Centre for Computing History](https://www.computinghistory.org.uk/det/6303/Brain%2C%20the%20first%20PC%20virus%2C%20is%20released) |
| 1988 | **Morris Worm** | Propagação autônoma pela internet explorando falhas em serviços Unix. Cerca de 6 mil máquinas afetadas, o que levou à criação do CERT/CC | [Spafford, 1988](https://docs.lib.purdue.edu/cstech/702) |
| 1989 | **AIDS Trojan** | Primeiro caso amplamente reconhecido de malware de resgate, distribuído por disquetes pelo correio | [Bates, 1990](https://www.virusbulletin.com/uploads/pdf/magazine/1990/199001.pdf) |

## Internet comercial, worms globais e spyware

| Ano | Marco | O que mudou | Fonte |
|---|---|---|---|
| 1995 | Primeiro uso conhecido de **"spyware"** | Post satírico na Usenet (16/10/1995) com um arquivo fictício `spyware.h`. O termo ainda não era uma categoria de malware | [Usenet, republicação de 21/10/1995](https://groups.google.com/g/rec.games.programmer/c/hqQmsBR0ltg) |
| 1999 | **Gator eWallet** | Carteira digital que guardava senhas e dados de formulário e trazia um módulo de publicidade (OfferCompanion) que monitorava a navegação | [Newitz, 2005](https://www.wired.com/2005/12/spyware/); [Karunaratne, 2003](https://www.giac.org/paper/gsec/3473/understanding-gator-introduction-spyware/105681) |
| 1999–2000 | **RealJukebox e RealDownload** | Software legítimo enviando dados de uso com identificador único sem informar o usuário. A empresa lançou correções, e parte das conclusões foi contestada por ela | [The Guardian, 1999](https://www.theguardian.com/technology/1999/nov/04/onlinesupplement3); [Gibson, 2000](https://www.grc.com/downloaders.htm) |
| 2000 | **ILOVEYOU** | Worm por e-mail que se espalhou pelo mundo em horas. Pouco lembrado, ele tentava baixar um trojan para roubar senhas | [Sophos, 2020](https://www.sophos.com/en-us/blog/iloveyou-the-love-bug-virus-20-years-on-could-it-happen-again) |
| 2004 | Spyware medido em escala | Estudo na Universidade de Washington mostrou que 69% das unidades tinham ao menos um computador com spyware | [Saroiu; Gribble; Levy, 2004](https://www.usenix.org/conference/nsdi-04/measurement-and-analysis-spyware-university-environment) |
| 2005 | **US-CERT descreve o spyware** | Captura de teclas, telas, área de transferência e senhas armazenadas (Windows Protected Store). Boa parte das capacidades de um infostealer já estava documentada | [US-CERT, 2005](https://www.cisa.gov/sites/default/files/publications/spywarehome_0905.pdf) |

## Crime organizado, trojans bancários e stealers comerciais

| Ano | Marco | O que mudou | Fonte |
|---|---|---|---|
| 2007 | **Zeus (Zbot)** | Trojan bancário vendido como **kit**, com construtor do executável e painel de C2 em PHP. Keylogger e captura de formulários no navegador | [ESET, 2009](https://www.welivesecurity.com/la-es/2009/04/27/botnets-dentro-zeus/) |
| 2011 | **GameOver Zeus** | Versão em rede P2P, com injeção no navegador, roubo de IDs de sessão e uso de "mulas" para sacar o dinheiro. Derrubado em 2014, junto com a infraestrutura do ransomware CryptoLocker | [FBI, 2014](https://www.fbi.gov/news/stories/gameover-zeus-botnet-disrupted) |
| 2011 | **Pony (Fareit)** | Stealer e loader no mesmo binário, mirando navegadores, FTP, e-mail e carteiras, mais de 100 programas. Código vazado em 2013, e uma única botnet guardava cerca de 2 milhões de credenciais | [Lake, 2018](https://www.acunetix.com/blog/articles/pony-malware-credential-theft/); [Trustwave, 2013](https://www.levelblue.com/blogs/spiderlabs-blog/look-what-i-found-moar-pony) |
| 2018 | **Vidar** | Derivado do Arkei. Ajudou a consolidar o infostealer como serviço. O cliente distribui o executável e acompanha os resultados num painel, e o fornecedor mantém o produto | — |
| 2025 | **Vidar 2.0** | Reescrito de C++ para C, multithread, com contorno da proteção App-Bound do Chrome. Os ganhos de desempenho são alegações do desenvolvedor | [Trend Micro, 2025](https://www.trendmicro.com/en/research/25/j/how-vidar-stealer-2-upgrades-infostealer-capabilities.html) |

## Famílias relevantes, o infostealer como produto

Destaques da aula, com o que cada família trouxe de marcante. Datas de surgimento ou de popularização.

| Ano | Família | O que marcou |
|---|---|---|
| 2019 | **Raccoon** | MaaS acessível, com painel gerenciado e venda por aluguel |
| 2020 | **RedLine** | Painel de gestão e comercialização de logs |
| 2022 | **Lumma** | Ofuscação avançada e distribuição multivetorial |
| 2022 | **Rhadamanthys** | Plugins e módulos executáveis próprios |
| 2022 | **RisePro** | Distribuição *pay-per-install* via PrivateLoader |
| 2023 | **StealC** | Reaproveitamento de técnicas e baixo custo |
| 2025 | **Acreed** | C2 indireto, via serviços legítimos |
| 2026 | **Warden** | Polimorfismo e roubo de segredos de IA |
| 2026 | **Remus** | Arquitetura x64 e C2 via Ethereum |

Os anúncios desses produtos em fóruns seguem a lógica de qualquer software comercial, com **aluguel** mensal, **suporte**
24/7, lista de funções como ficha técnica e taxa de sucesso ("knock") como argumento de venda.

## A motivação mudou junto

**Curiosidade** (experimentos dos anos 1970 e 1980, como Creeper, Elk Cloner e Brain) → **vandalismo** (worms em massa,
como o ILOVEYOU) → **lucro** (malware como produto, vendido e alugado, o MaaS). É nesta última fase que o infostealer
ganha escala.

## Para pensar

- As categorias (vírus, worm, trojan, spyware) não são exclusivas, e um malware moderno combina comportamentos
  ([Bálik; Jureček; Stamp, 2025](https://doi.org/10.48550/arXiv.2506.23909)).
- O roubo de senhas existe desde os anos 1990. A virada está na **escala** e no **mercado**, com assinatura de malware,
  painel, suporte e venda dos logs.
