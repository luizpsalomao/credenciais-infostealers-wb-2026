# Laboratório do curso · comece por aqui

Nesta pasta estão os guias para montar, no seu computador, os dois laboratórios usados no curso. A montagem foi
demonstrada na Aula 02 e fica para casa. Esta página explica **para que serve cada laboratório**, os **termos técnicos**
que aparecem nos guias e os **cuidados** que valem para os dois. Leia antes de começar, leva uns dez minutos.

| Ordem | Guia | Tempo | Prazo |
|---|---|---|---|
| 1 | [Laboratório 1 · REMnux](lab-remnux.md), para análise de malware | cerca de 1 hora | pronto até a **Aula 03 (10/12)** |
| 2 | [Laboratório 2 · Whonix](lab-whonix.md), para pesquisa *underground* | cerca de 40 minutos | antes da parte 2 do [exercício de PGP](../atividade-pgp.md) |

## Por que montar um laboratório

Quem investiga infostealers lida com dois riscos que não existem no trabalho de escritório. O primeiro é o próprio
malware. Um clique duplo errado num arquivo `.exe`, `.bat` ou `.hta` basta para infectar o computador, e um stealer leva
as senhas salvas no navegador em segundos. O segundo é ser visto. Os fóruns e mercados onde os logs são vendidos são
vigiados pelos próprios criminosos, e um IP institucional, o navegador de todo dia ou um apelido reaproveitado bastam para
ligar a pesquisa à pessoa e à instituição.

A resposta aos dois riscos é a mesma ideia, **separar**. Em vez de trabalhar no computador de todo dia, o pesquisador usa
uma máquina à parte, que pode ser descartada e restaurada a qualquer momento. Essa máquina é o laboratório.

## Dois laboratórios, dois objetivos

Os dois laboratórios são máquinas virtuais separadas do seu dia a dia, mas **protegem coisas opostas**. Por isso o curso
usa dois, e não um só reaproveitado.

| Aspecto | Laboratório 1 · malware | Laboratório 2 · *underground* |
|---|---|---|
| O que protege | O seu computador e a sua rede, contra a amostra | A identidade do pesquisador, contra quem está sendo observado |
| Ameaça principal | Abrir a amostra sem querer, a amostra escapar da VM, o tráfego do malware sair pela rede | Vazar o IP real, contas e hábitos que ligam a pesquisa à pessoa |
| Sistema no curso | REMnux | Whonix |
| Como sai para a internet | NAT, sem anonimato | Tudo pelo Tor |
| O que entra nele | Amostras, sempre em `.zip` com senha | Navegação e anotações, nunca arquivos para abrir |

**Laboratório 1 (REMnux).** É onde as amostras são abertas para análise. No curso a análise é **estática**, ou seja, o
arquivo é examinado por dentro (textos, assinatura, estrutura) sem ser executado. O REMnux é um Linux, e isso é uma
vantagem. As amostras são feitas para Windows, então dentro de um Linux um `.exe` é só um arquivo inerte, que não roda nem
com clique duplo. As ferramentas de análise estática também são gratuitas e já vêm instaladas.

**Laboratório 2 (Whonix).** É de onde o pesquisador visita fóruns, mercados e canais. A preocupação aqui não é o malware, é
a **OPSEC** (*operations security*), cuidar para que nada do que você faz revele quem você é. Todo o tráfego passa pelo Tor,
e o sistema foi montado para que nenhum programa consiga sair por fora dele. Nesta etapa do curso o Whonix só é montado e
testado.

## Termos que aparecem nos guias

**Máquina virtual (VM).** Um computador simulado, que roda dentro de uma janela no seu computador. Ela tem disco, memória e
sistema próprios. O que acontece dentro dela fica nela, desde que as "pontes" com o seu computador estejam desligadas (ver
"Cuidados gerais").

**Hospedeiro e convidado.** O seu computador de verdade é o **hospedeiro** (*host*). A VM é o **convidado** (*guest*). Os
menus do VirtualBox usam esses nomes, por exemplo "Tipo de Sistema Operacional Convidado".

**VirtualBox.** O programa gratuito que cria, liga e guarda as VMs. Programas desse tipo se chamam **hipervisores**.

**Virtualização (VT-x, AMD-V, SVM).** Um recurso do processador que permite rodar VMs com velocidade. Vem desligado em
alguns computadores e se liga na BIOS, a tela de configuração que aparece antes do Windows. A seção "Prepare o computador"
mostra como conferir.

**Appliance e arquivo `.ova`.** Uma VM já instalada e configurada, empacotada num único arquivo `.ova`. Em vez de instalar o
sistema do zero, você só **importa** o arquivo no VirtualBox. REMnux e Whonix são distribuídos assim.

**Snapshot.** Uma foto da VM num momento. Tudo o que acontecer depois pode ser desfeito voltando à foto. No curso, o
snapshot se chama **Limpa** e é tirado antes de a VM receber qualquer amostra.

**Terminal e comandos.** O terminal é a janela onde se digitam comandos de texto. Você digita, aperta `Enter` e o sistema
executa. Os guias trazem cada comando pronto para copiar, com a explicação do que ele faz.

**NAT.** É o modo de rede padrão do VirtualBox. A VM navega na internet "por trás" do seu computador, como um aparelho
ligado no seu roteador. Os sites veem o seu IP normal, por isso o REMnux não serve para visitar ambientes criminosos.

**Tor.** Uma rede que esconde de onde vem a conexão. O tráfego passa por três servidores voluntários, embaralhado em
camadas, e o site visitado só vê o IP do último servidor, nunca o seu. É também por ela que se acessam os sites `.onion`.

**OPSEC.** Do inglês *operations security*. É o hábito de pensar no que cada ação sua revela a quem está do outro lado (IP,
horário, idioma, contas, navegador) e de reduzir isso. Está detalhada em [etica-opsec.md](../etica-opsec.md).

## Prepare o computador

Faça esta checagem uma vez, antes do primeiro guia.

**Use o computador pessoal.** Em computador da empresa, só com autorização da TI, porque a instalação de programas de
virtualização costuma ser bloqueada.

**Espaço e memória.** Reserve cerca de **40 GB livres** em disco para os dois laboratórios. Com 8 GB de memória dá para
fazer o curso, ligando um laboratório de cada vez e fechando os outros programas. Com 16 GB fica confortável.

**Virtualização ligada (Windows).**

1. Aperte `Ctrl + Shift + Esc` para abrir o Gerenciador de Tarefas.
2. Clique em **Desempenho** e depois em **CPU**.
3. No canto inferior direito, procure o campo **Virtualização**. Se disser **Habilitado**, está tudo certo.

Se disser **Desabilitado**, ligue na BIOS.

1. Reinicie o computador e, logo que ele ligar, aperte várias vezes a tecla da BIOS. Costuma ser `F2`, `Del` ou `F10`, e a
   tela de abertura do fabricante geralmente mostra qual é.
2. Procure **Intel Virtualization Technology** (computadores Intel) ou **SVM Mode** (computadores AMD). Costuma ficar nas
   abas **Advanced** ou **CPU Configuration**.
3. Mude para **Enabled**, salve com `F10` e confirme com **Yes**. O computador reinicia sozinho.

**Mac com chip Apple (M1 ou mais novo).** Os guias são para computadores Intel e AMD. A página do REMnux tem uma aba **ARM
(arm64)** com a versão para Mac e o programa de virtualização indicado. Se tiver dificuldade, acompanhe as práticas pela
tela e fale com o professor.

## Cuidados gerais

Valem para os dois laboratórios.

1. **Use o VirtualBox.** É gratuito, roda em Windows, Mac Intel e Linux, e é nele que os guias e os prints foram feitos.
2. **Mantenha o VirtualBox atualizado.** Falhas que deixam um programa "escapar" da VM para o computador existem e são
   corrigidas nas atualizações. Quando o VirtualBox avisar que há versão nova, instale.
3. **Tire um snapshot chamado "Limpa".** Com a VM pronta e antes de qualquer amostra ou navegação. Depois de cada uso,
   volte a ele.
4. **Desligue as pontes com o computador real.** Área de transferência compartilhada (copiar e colar), arrastar e soltar e
   pastas compartilhadas ficam desligados. São os caminhos por onde um arquivo sairia da VM.
5. **Não repasse dispositivos USB.** O menu **Dispositivos → USB** da VM permite ligar um pendrive direto nela. Não faça
   isso. Um pendrive que passou pelo laboratório pode levar uma amostra para fora.
6. **Ligue um laboratório de cada vez.** Por memória e por separação. O REMnux e o Whonix nunca ficam ligados juntos.

## Regras de ética e segurança

- Amostras só entram no REMnux, nunca no seu computador. Os `.zip` usam a senha `infected` e só são abertos dentro da VM.
- Não execute amostras. No curso, a análise é estática e com relatórios de sandboxes públicas.
- Pesquisa em ambiente criminoso só com requisito formal, autorização e registro (ver [etica-opsec.md](../etica-opsec.md)).
  O Whonix protege a identidade, não substitui a autorização.
- Nada de dados pessoais, contas pessoais ou senhas reais dentro dos laboratórios.

## Travou em algum passo?

Cada guia tem uma tabela "Se algo der errado" no fim. Se não resolver, anote em qual passo parou, tire um print da mensagem
e leve para o início da próxima aula.
