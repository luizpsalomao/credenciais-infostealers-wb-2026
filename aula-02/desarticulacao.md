# Técnicas de desarticulação

Guia de consulta da Aula 02 (bloco de abertura, "Técnicas de desarticulação").

## Derrubar adianta?

Em 21 de maio de 2025, uma coalizão liderada pela Microsoft e pelo Departamento de Justiça dos EUA (DOJ) derrubou a
infraestrutura do Lumma, o infostealer mais usado naquele momento. Foi uma das maiores ações contra um stealer até
então. A Microsoft conseguiu, com ordem judicial, fazer um *sinkhole* no nível do DNS, com cerca de 1.300 domínios de
comando e controle passaram a mandar tráfego para servidores da Microsoft. Em julho de 2025, a Trend Micro publicou
telemetria mostrando a infraestrutura do Lumma voltando a crescer em poucas semanas.

Um *takedown* de infraestrutura pode parecer insignificante para quem não entende as regras do jogo. Mas **desarticular
não é só prender**.

**Sinkholing** é uma técnica de defesa cibernética que redireciona as comunicações destinadas a uma infraestrutura
maliciosa para um destino controlado por uma entidade defensiva. Esse destino, o ***sinkhole***, pode ser um servidor
preparado para receber as conexões ou um endereço controlado que interrompe a comunicação.

## Fundamentos

### O que é desarticular

A mercantilização do cibercrime promove a especialização e cria dependências entre fornecedores e operadores. Essas
dependências são pontos frágeis que operações de desarticulação podem explorar, comprometendo cadeias criminosas
inteiras (Thomas et al., 2015).

O objetivo é **aumentar o esforço, aumentar o risco percebido e reduzir o benefício** do crime. Três teorias sustentam
isso:
1. **Teoria da escolha racional:** o criminoso busca maximizar a satisfação e reduzir custos e perdas, e a decisão pesa
   esforço, risco e recompensa. Por exemplo, "devo comprar esse painel, e onde vou hospedá-lo?"
2. **Teoria das atividades rotineiras** (Cohen e Felson, 1979). Um crime acontece quando três elementos convergem no
   tempo e no espaço.
   - **Ofensor motivado**, disposto a cometer o crime, como o operador em busca de senhas e *cookies* para vender
     em massa.
   - **Alvo adequado**, vulnerável ou valioso, como a pessoa disposta a baixar um programa pirata para não pagar a
     assinatura.
   - **Ausência de guardião capaz**, ou seja, de alguém ou algo que possa evitar o crime, como o próprio usuário
     disposto a desativar o antimalware.
3. **Teoria da prevenção situacional do crime:** um crime pode ser evitado modificando o ambiente e as circunstâncias
   que o facilitam. É a tradução prática das duas anteriores. Cornish e Clarke (2003) organizaram 25 técnicas em cinco
   grupos, que são aumentar o esforço, aumentar os riscos, reduzir as recompensas, reduzir as provocações e remover as
   desculpas.

### Quem age

O Estado não é o único responsável pelo controle do crime. Polícias e Ministério Público, empresas de tecnologia,
provedores, registradores, CSIRTs, empresas de CTI e a academia atuam juntos, cada um com seus instrumentos.

### Legitimidade

As pessoas cumprem a lei e cooperam com a polícia não só por medo da punição (dissuasão), mas porque consideram a
autoridade legítima. E a legitimidade depende muito de **como** a autoridade age, não só do resultado. Duas perguntas
ajudam. Há supervisão, judicial por exemplo? Quão transparente é a ação?

- **Microsoft × No-IP (2014):** a Microsoft obteve uma liminar judicial para assumir o controle de mais de 20 domínios
  da No-IP e bloquear servidores que comandavam *botnets*. A ideia era filtrar só as conexões criminosas, mas a
  infraestrutura da Microsoft não suportou as consultas, e milhões de clientes legítimos ficaram sem acesso.
- **DOJ × QakBot (2023):** na Operação Duck Hunt, o FBI assumiu parte da infraestrutura da *botnet* QakBot. Com
  autorização judicial fundamentada na Rule 41 do processo penal federal, usou os próprios mecanismos de comunicação do
  malware para enviar um desinstalador aos computadores infectados nos EUA.

### Onde mirar, os pontos de dependência (*chokepoints*)

Um elo é um bom ponto de estrangulamento (*chokepoint*) quando reúne quatro características:
1. **é compartilhado:** muitas operações dependem dele;
2. **é difícil de substituir:** não há alternativa equivalente pronta, ou trocar custa caro em dinheiro, tempo ou
   reputação;
3. **está ao alcance:** está numa jurisdição que coopera, ou depende de uma empresa que coopera;
4. **guarda informação:** derrubá-lo entrega dados sobre os clientes.

Um exemplo é o Russian Market, uma das principais lojas de credenciais capturadas por infostealers, ativa desde 2020
(Sophos e ReliaQuest).

### O mapa, quatro alvos e uma régua

| Alvo | O que é |
|---|---|
| Atacar a infraestrutura | o que mantém o crime funcionando |
| Seguir o dinheiro | o que motiva o crime |
| Atacar a confiança | o que permite a negociação |
| Reduzir o dano | o efeito do crime sobre as vítimas |
| Avaliar o deslocamento (a régua) | verifica se o crime acabou ou migrou |

## 1. Atacar a infraestrutura

A estrutura é tudo o que mantém um infostealer funcionando depois que o código foi escrito. Atacá-la é a forma mais
visível de desarticulação. Uma operação de stealer pode envolver:
- **servidor com o painel do cliente**, onde o afiliado se autentica e monta o arquivo malicioso (em algumas
  famílias, montar o servidor é tarefa de cada cliente);
- **servidor de coleta (C2)**, preparado para receber os dados capturados;
- **servidores de *staging* e de *payload***, onde os arquivos maliciosos ficam armazenados.

### Apreender o domínio

Duas instituições participam do registro de um domínio. O **operador de registro** (*registry*) administra o TLD (o
NIC.br para o `.br`). O **registrador** (*registrar*) é a empresa credenciada para vender o registro (por exemplo,
Namecheap e GoDaddy). Com ordem judicial, pode-se suspender o registro ou redirecioná-lo. **Atenção:** apreender um
domínio não significa apreender fisicamente o servidor criminoso.

- O Cybercrime Information Center publica a atividade de *phishing* por registrador, por TLD e por rede de
  hospedagem.
- **CryptBot (2023):** o Google obteve autorização judicial para suspender domínios associados ao CryptBot em qualquer
  lugar do mundo, inclusive domínios **novos**, não listados na petição, sem nova autorização judicial.

### Apreender o servidor

- **LeakBase (2026):** em março de 2026, uma operação coordenada pela Europol, com o FBI e autoridades de 14 países,
  desarticulou o LeakBase, fórum de venda de credenciais comprometidas e bases roubadas. Houve apreensão de domínios,
  interrupção da hospedagem e obtenção da base de dados do fórum, com contas, mensagens privadas e registros de IP.
  Segundo a polícia dos Países Baixos, a investigação começou em 2023 e contou com a Malaysian Anti-Corruption
  Commission, que cumpriu mandados de busca e apreensão em servidores na Malásia.

### Assumir a *botnet*

A polícia toma o comando e usa o próprio canal do malware para mandar uma ordem. No caso QakBot, o C2 distribuiu um
arquivo para desinstalar o malware.

### A complexidade da infraestrutura

- **VPS legítimo com *proxy*:** o servidor real fica escondido atrás de intermediários.
- **VPS em jurisdição difícil:** a Hunt.io identificou, em 2026, 1.252 servidores C2 em ambientes de hospedagem
  russos, distribuídos entre 165 provedores.
- ***Infrastructure laundering*:** uso de provedores legítimos, por meio de revendas e empresas de fachada, para
  esconder infraestrutura criminosa (Silent Push).
- ***Bulletproof hosting*:** hospedagem que ignora denúncias de abuso, pedidos da polícia e notificações.

### A base de dados é o prêmio

Em maio de 2024, a Operação Endgame desarticulou parte da infraestrutura do SmokeLoader e apreendeu uma base de
clientes. Em abril de 2025, a Europol anunciou novas ações contra compradores do serviço, identificados a partir dos
dados apreendidos.

## 2. Seguir o dinheiro

O dinheiro é o que motiva o crime, e rastreá-lo leva a quem está por trás. A troca de criptoativos (*swap*) e as
moedas com foco em privacidade dificultam o caminho. Segundo a TRM Labs, cerca de 50% dos mercados da dark web
aceitavam exclusivamente Monero (XMR).

## 3. Atacar a confiança

### *The market for lemons*

A ideia central de George Akerlof (1970) é que um mercado pode funcionar mal não porque faltam compradores ou
vendedores, mas porque os compradores não conseguem avaliar a qualidade do que compram. Os vendedores de carros bons
se retiram, os compradores percebem que a chance de levar um carro ruim é alta e passam a pagar menos. Isso se chama
**seleção adversa**. Mercados criminosos vivem esse problema o tempo todo, e minar a confiança entre os participantes
os empurra para ele.

- **Sybil:** criação de muitas identidades falsas para inflar transações e calotes e semear desconfiança.
- **Slander:** difamação de vendedores com avaliações falsas.

(Franklin et al., 2007, Hutchings e Holt, 2017, Sebagh et al., 2022.)

### Operações psicológicas

**Conceito:** ações deliberadas e planejadas que usam informações, mensagens e outros meios de influência para
modificar percepções, atitudes ou comportamentos de públicos específicos, a favor de objetivos estratégicos ou
operacionais. As operações policiais de desarticulação passaram a explorar não só as vulnerabilidades técnicas da
infraestrutura criminosa, mas também as vulnerabilidades psicológicas, sociais e econômicas das pessoas que dependem
dela.

Operações de influência e de desestabilização da confiança formam uma categoria ampla, e as operações psicológicas
(PSYOP) são uma abordagem específica dentro dela. Para ser considerada operação psicológica, a ação precisa ter
finalidade, planejamento, público-alvo, contexto institucional e relação com objetivos operacionais (Bakir et al.,
2019).

Entre os exemplos vistos em aula estão o site apreendido do LockBit que "voltou à vida" para anunciar novidades policiais (2024), o
site da Operation Endgame na ação contra o StealC (2026) e o anúncio da derrubada do LeakBase (2026).

### O caso BreachForums

Depois da derrubada do RaidForums (2022), o BreachForums passou por uma sucessão de versões e domínios entre 2023 e
2024. Em 2026, a fragmentação é total, com várias versões disputando o título e a pergunta de sempre, **qual é o fórum
verdadeiro, e quem o controla?** O [exercício de PGP](atividade-pgp.md) mostra por que uma assinatura válida não
responde, sozinha, a essa pergunta.

### Influenciar quem está chegando

De dezembro de 2017 a junho de 2018, a NCA (Reino Unido) comprou anúncios no Google, com a marca da agência, exibidos
só para usuários do Reino Unido de 16 a 24 anos que buscavam termos ligados a serviços de DDoS. As mensagens,
desenhadas com psicólogos, diziam que aquilo é crime e levavam a textos publicados em sites de *games*.

### Operações encobertas

Em 2017, a derrubada do AlphaBay foi coordenada com a operação contra o Hansa, *marketplace* que a polícia dos Países
Baixos já controlava às escondidas. Os usuários que fugiram do AlphaBay migraram justamente para um mercado sob controle
policial (Europol, 2017).

## 4. Reduzir o dano

A remediação é o cuidado com as vítimas, em três frentes:
1. **Desinfectar:** depois de tomar a infraestrutura, a polícia pode criar um código para remover o malware. Não se
   aplica a infostealers.
2. **Notificar** é fazer o usuário infectado saber do fato. O caminho típico é *sinkhole* ou servidor apreendido → lista
   de IPs infectados → Shadowserver → CSIRT nacional (no Brasil, o CERT.br) → provedor ou organização dona do IP →
   usuário. Outro caminho é o Have I Been Pwned, que recebeu dados da Operation Endgame.
3. **Invalidar:** tirar o valor do dado capturado pelo malware.

A operação interrompe o canal entre o malware e o criminoso, mas **o log já roubado continua valendo até alguém trocar
a senha e matar a sessão**. Essa parte é da organização.

## 5. Avaliar o deslocamento

Depois de uma operação, é preciso saber se o crime acabou ou se mudou de lugar. O **deslocamento** (*displacement*)
ocorre quando o roteiro do crime muda por causa da intervenção (Hutchings e Holt, 2017).

Para avaliar o deslocamento, são necessários no mínimo:
1. **Hipóteses**, formuladas antes de olhar os dados. Por exemplo, a operação interrompeu a atividade, os clientes
   migraram para outra família, a mesma família voltou com outra infraestrutura ou nada mudou.
2. **Indicadores e evidências** para cada hipótese, sempre com a mesma fonte e a mesma regra de contagem antes e
   depois, como amostras e indicadores por família por semana (abuse.ch), ranking de famílias em relatórios
   periódicos, C2 ativos.
3. ***Baseline***, a medição de um período anterior suficiente para conhecer a variação normal. Só então se compara
   com a medição posterior.

Conclua em linguagem de estimativa, com o grau de confiança (ver [metodos-cti.md](../aula-01/metodos-cti.md)).

## Referências

As referências completas, com links para os comunicados oficiais, estão em
[referencias/aula-02.md](../referencias/aula-02.md).
