# Ecossistema *underground*, dark web, Telegram e fóruns

Guia de consulta da Aula 02 (Módulo 1, "Ecossistema underground, vocabulário e análise segura").

> Este guia não traz domínios de fóruns, mercados nem canais de atores. Em aula, o professor mostra os exemplos reais.
> Não tente acessá-los.

## 1. Dark web

### As camadas da internet

É comum achar que o crime está todo na *deep* ou na *dark web*, mas essa é uma leitura viciada. As camadas são
definidas por critérios diferentes:
- **Surface web** e **deep web** se distinguem pela **indexação**. A *surface web* é o que os buscadores indexam. A
  *deep web* é o que não é indexado, como páginas atrás de login, bancos de dados, áreas internas. O seu e-mail está na
  *deep web*.
- **Dark web** se define pela **tecnologia**. São serviços que só se acessam com um software específico. A mais
  acessada é a rede Tor.

### Tor

**O problema.** Na internet comum, mesmo quando o conteúdo está cifrado com HTTPS, quem está no caminho da conexão (o
seu provedor, a rede da empresa, o Wi-Fi do café) consegue ver com quem você está falando. E o site que você visita
vê de onde você vem, porque recebe o seu endereço IP. O Tor foi desenhado para separar essas duas informações, de modo
que ninguém no caminho saiba, ao mesmo tempo, quem é você e com quem você fala.

**A solução é o *onion routing*.** O conceito foi publicado em 2004 pela Marinha dos EUA. Ao abrir o Tor Browser, ele
escolhe três servidores voluntários da rede, chamados ***relays***, a partir de uma lista pública com alguns milhares
deles, e monta com eles um circuito. Cada *relay* conhece só o anterior e o seguinte. A estatística pública dos
*relays* está no [Tor Metrics](https://metrics.torproject.org/).

### Sites `.onion`

Um site `.onion` (*onion service*) só é acessível pela rede Tor. O endereço é derivado de uma chave criptográfica. Há
quem gere endereços com um prefixo escolhido, chamado *vanity onion address*.

**Apreensão do domínio.** O site criminoso da dark web pode estar num servidor comum e legítimo. A apreensão do
`.onion` depende de se localizar a chave privada do criminoso. Se ele tiver uma cópia, pode iniciar o serviço em outro
servidor.

### Mitos

- **"Dark web é sinônimo de crime."** Veículos de imprensa como a BBC e o New York Times mantêm versões `.onion` para
  leitores em países com censura, assim como o Facebook e o Proton Mail.
- **"A dark web é gigante."** Segundo as estatísticas do Tor Project, a rede tem centenas de milhares de endereços
  Onion v3 estimados diariamente, mas esse número não equivale à quantidade de sites efetivamente acessíveis. Compare
  com o volume de domínios da internet comum (DNIB).
- **"Na dark web ninguém é identificado."** Na maioria das vezes, a identificação de um criminoso acontece por erros
  de segurança operacional (OPSEC) ou por outras ações de inteligência. Isso não significa que a rede Tor seja
  completamente anônima, porque existe o *traffic correlation attack*, que compara o tráfego que entra e o que sai da rede
  para ligar as duas pontas.

### *Mirrors*

***Mirror*** é uma cópia do mesmo serviço acessível por outro endereço. Na *surface web*, é comum em sites legítimos
de *download*. Na dark web, pode representar:
- **conveniência:** acesso pela *surface web* e pelo `.onion`;
- **resiliência:** se um endereço cai, outro continua no ar;
- **golpe:** um *mirror* falso que imita o original para roubar credenciais ou dinheiro.

Fóruns publicam listas de "endereços oficiais", às vezes assinadas com PGP. Essas listas não garantem que quem as
publica hoje é o mesmo administrador de antes. O [exercício de PGP](atividade-pgp.md) mostra o que uma assinatura
prova e o que ela não prova. O [RansomLook](https://www.ransomlook.io/urls) é um exemplo de índice público que
acompanha endereços de sites de grupos criminosos.

## 2. Onde está o ouro?

Quem compra um log avulso, uma *combolist* ou o acesso a uma "*cloud* de logs" é, em geral, um comprador de massa e
pouco técnico, que quer rapidez e usa o celular. Exigir dele o Tor Browser reduz as vendas. A Kaspersky resume a
divisão de trabalho que resulta disso. O Telegram favorece produtos de alto volume, baixo preço e baixa
qualificação, enquanto os negócios de alto valor, como informações sobre vulnerabilidades *zero-day*, continuam em
fóruns fechados por reputação.

## 3. Telegram

### A praça do crime

- **DarkGram (USENIX Security 2025):** Roy e colegas analisaram 339 canais de atividade criminosa no Telegram, que
  somavam mais de 23,8 milhões de assinantes, com publicações coletadas pela API oficial entre fevereiro e maio de 2024.
  Uma das categorias estudadas é exatamente a de credenciais comprometidas.
  - **Distribuição:** 38% dos executáveis compartilhados em canais de software pirata e de "recursos *blackhat*" eram
    maliciosos, e 28,1% dos links levavam a *phishing*.
  - **Moderação:** depois de denunciados pelos pesquisadores, apenas 19% dos canais foram removidos, e os canais mais antigos e
    maiores foram os que mais resistiram.
- **Flare (2026):** mais de 90% dos *stealer logs* identificados no monitoramento da empresa estão no Telegram.
- **Check Point (março de 2026):** cerca de 3 milhões de links de convite do Telegram compartilhados em ambientes
  criminosos em três meses. O Discord, segundo colocado, ficou abaixo de 6% desse volume, e Signal, SimpleX e Matrix
  quase nada.

### Moderação

Em agosto de 2024, o fundador do Telegram foi detido na França. Pouco depois, o Telegram anunciou as primeiras medidas
para melhorar a moderação (TechCrunch, set. 2024). A plataforma publica os números de bloqueio em
[telegram.org/safety](https://telegram.org/safety). Num período de um ano, a moderação parece ter desacelerado e se
estabilizado na mesma média da época de melhoria após a detenção.

### Burlando a moderação

Bloquear um canal não significa interromper uma operação criminosa. Com atitudes simples, o atacante tenta
constantemente burlar a moderação. Exemplos vistos em aula:
- canal que exige solicitação (*request*) para entrar;
- repositório de links, com possível uso como contingência (*backup*);
- aviso de conformidade na descrição do canal, voltado à moderação;
- um mesmo ator de ameaça com diversos canais.

### O ecossistema é híbrido

O crime de hoje monta um ecossistema híbrido em que cada peça cumpre uma função:
- o **fórum fechado** concentra a reputação e os negócios grandes;
- o ***mirror*** na *clear web* serve de porta de entrada;
- o **Telegram** cuida do varejo, da automação e dos avisos;
- os **mensageiros cifrados** guardam o contato sensível;
- a **infraestrutura comum**, escondida atrás de uma CDN, hospeda os painéis e as lojas.

## 4. Anatomia dos fóruns

### Para que serve um fórum?

Se o Telegram ou outro mensageiro pode fazer o papel de praça central do crime, por que os fóruns continuam existindo?
Porque têm funções que o Telegram não exerce:
- **Escola:** o iniciante encontra tutoriais, faz perguntas e aprende o *modus operandi*. Por exemplo, como configurar
  o painel de um stealer, como espalhar o malware em vídeos do YouTube, como separar os logs que valem dinheiro.
- **Tribunal:** há arbitragem contra golpes, como o do comprador que pagou por um *crypter* e não o recebeu.
- **Confiança:** *escrow* e guarda de depósitos.
- **Agência de emprego:** operadores recrutam afiliados, programadores e *traffers*, as equipes que distribuem o
  malware.
- **Vitrine:** a principal função hoje. O ator precisa de um lugar para mostrar seus serviços, ganhar reputação e
  alcançar compradores.

### Tipos de fórum

Para agir e monitorar com eficácia, o analista precisa saber o que está procurando. Há diferentes tipos de fórum, e o
monitoramento depende da necessidade da organização:
- **Fóruns de língua russa:** considerados a elite. Costumam manter resiliência de longa data.
- **Fóruns de língua inglesa:** entrada fácil, público jovem e internacional, foco em bases vazadas, *combolists* e
  logs. São instáveis, caem e voltam com frequência.
- **Fóruns de *cracking*:** vendem contas, *configs* para ferramentas de *credential stuffing*, *combolists* e logs.
  São a porta de entrada de muitos jovens no crime.
- **Lojistas independentes:** sites que tentam concentrar logs.
- **Fóruns de debate:** focados em comunidades.

### Seções de um fórum

- **Cabeçalho:** nome, logotipo e menu, muitas vezes com um *banner* pago por um anunciante (*crypter*, hospedagem
  *bulletproof*, *escrow*). O *banner* é o anúncio mais caro do fórum e, por isso, diz ao analista quem tem dinheiro ali.
- **Avisos da administração:** regras, novos endereços, alertas sobre golpistas e, às vezes, comunicados sobre
  operações policiais.
- **Corpo:** as categorias, como publicação de *stealer logs*, de corretores de acesso (IABs) e de softwares e
  serviços em geral.
- **Rodapé:** estatísticas do fórum e, muitas vezes, um botão de contato que leva à página da equipe (em fóruns MyBB, o
  *endpoint* `showteam.php`). É uma área relevante para OSINT, porque, quando disponível,, identifica os administradores num
  único passo.

Muitos fóruns usam MyBB ou XenForo como plataforma, e também Invision, Discourse e phpBB. Saber qual é a plataforma
ajuda a mapear minimamente usuários e administradores.

### Reputação, *escrow* e *arbitration*

- **Reputação:** número de *posts*, data de registro, pontos de reputação e *tags* compradas ajudam a construir a
  reputação de um usuário.
- ***Escrow*:** a reputação diz quem provavelmente é honesto, mas não protege uma transação específica. Para isso
  existe o *escrow*, o depósito de garantia em que um terceiro de confiança segura o dinheiro até a entrega ser
  confirmada. Quem já comprou num *marketplace* legítimo conhece o princípio. A plataforma retém o pagamento e só o
  libera ao vendedor quando o comprador confirma o recebimento. Nos fóruns de língua russa, quem faz esse papel é o
  ***guarantor***.
- ***Arbitration*:** todo fórum relevante tem uma sala de arbitragem, e o procedimento lembra um processo comum. Quem
  se considera vítima abre um tópico com a acusação e anexa as provas (prints, conversas, comprovantes, trechos de
  código). O acusado é chamado a responder, um moderador examina o caso e decide. A punição típica é o banimento.

### O ciclo natural do vendedor

1. **Entrada:** o vendedor cria a conta, se apresenta e faz os primeiros *posts* técnicos. É a fase em que ele está
   menos cuidadoso. Os rastros são os primeiros *posts*, o estilo de escrita, o idioma e os horários de atividade. O
   *handle* já foi visto em outro fórum?
2. **Credibilidade:** acontecem as primeiras negociações ou postagens, e o usuário passa a receber pontos e *tags*.
   Quem são os primeiros contatos e clientes?
3. **Crescimento:** com o negócio andando, surgem os *bots* e o preço começa a subir.
4. **Verticalização:** o anunciante deixa de terceirizar parte do trabalho e cria a própria estrutura, com painel,
   loja etc.
5. **Saída:** pode ser uma simples aposentadoria ou a prisão. Também pode acontecer de o vendedor sumir com o
   dinheiro dos clientes (*exit scam*).

## Referências

As referências completas estão em [referencias/aula-02.md](../referencias/aula-02.md).
