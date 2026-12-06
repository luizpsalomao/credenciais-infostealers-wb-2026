# Laboratório opcional · Whonix no VirtualBox

> **Este guia é opcional.** No curso, todos os exercícios são feitos no [REMnux](lab-remnux.md), inclusive o de PGP. O
> Whonix fica para quem quiser montar o ambiente usado em pesquisas *underground* reais.

Guia clique a clique para montar o laboratório de pesquisa *underground*. Faça depois do [REMnux](lab-remnux.md), porque o
VirtualBox já estará instalado e você já terá visto como importar uma VM.

- **Antes.** Leia a [página do laboratório](README.md), principalmente o que é Tor e OPSEC.
- **Tempo.** Cerca de 40 minutos.

## Para que serve

É a máquina de onde o pesquisador visita fóruns, mercados, sites de vazamento e canais onde stealers e logs são vendidos.
Aqui a ameaça não é o malware, é **ser identificado**. Os operadores desses mercados vigiam quem entra, banem contas
suspeitas e às vezes investigam o pesquisador de volta. Um IP institucional num registro de acesso, o navegador de todo dia
ou um apelido reaproveitado bastam para expor a pessoa e a instituição. O cuidado com isso se chama **OPSEC**.

Por isso este laboratório não é o REMnux com outro nome. O REMnux sai para a internet com o seu IP normal. O Whonix manda
**todo** o tráfego pela rede **Tor**, que esconde de onde vem a conexão, e foi montado para que nenhum programa consiga
sair por fora dela.

Existe outra opção conhecida, o **Tails**, um sistema que roda a partir de um pendrive e apaga tudo ao desligar. É bom para
sessões pontuais. O curso usa o Whonix porque ele roda no mesmo VirtualBox, guarda as configurações entre um uso e outro e
fica igual para todos os alunos.

## Como o Whonix funciona

O Whonix são **duas VMs que trabalham juntas**.

| VM | Para que serve |
|---|---|
| **Whonix-Gateway** | É a "porta de saída". Ela se conecta à rede Tor e repassa o tráfego. Você quase não mexe nela, só precisa deixá-la ligada. |
| **Whonix-Workstation** | É onde você trabalha e navega. Ela não tem acesso direto à internet, só a uma rede interna que leva ao Gateway. |

Imagine a Workstation numa sala sem janela, cuja única porta dá para o Gateway. Mesmo que um programa na Workstation tente
sair direto para a internet, ou que um site tente descobrir o seu IP real, não há caminho fora do Tor, porque a
Workstation nem conhece o seu IP. Por isso a ordem importa, e **o Gateway liga sempre primeiro**.

**Ligue um laboratório de cada vez.** Desligue o REMnux antes de ligar o Whonix, para não faltar memória.

## Passo 1 · Baixe o Whonix

1. Acesse https://www.whonix.org/wiki/VirtualBox.
2. Deixe selecionado **stable LXQt**. *Stable* é a versão estável, já testada. *LXQt* é o nome da interface gráfica, a
   área de trabalho com janelas e menus.
3. Clique em **Download Whonix LXQt (VirtualBox) (stable) (FREE!)**.

![Página de download do Whonix](img/11_whonix_download.webp)

O item **Optional: Digital signature verification** pode ser pulado. O arquivo baixado termina em `.ova`, como o do
REMnux, e traz as duas VMs dentro dele.

## Passo 2 · Importe o Whonix no VirtualBox

1. No VirtualBox, clique em **Arquivo → Importar Appliance**.
2. Clique no ícone de pasta, escolha o arquivo do Whonix (normalmente na pasta **Downloads**) e clique em **Abrir**.
3. Clique em **Próximo** e depois em **Finalizar**.
4. O VirtualBox mostra o acordo de licença **duas vezes**, uma para o Gateway e outra para a Workstation. Clique em
   **Concordo** nas duas.

![Importação do Whonix e acordo de licença](img/12_whonix_importar.webp)

**Deu certo se** aparecem duas VMs novas na lista, **Whonix-Gateway-LXQt** e **Whonix-Workstation-LXQt**.

## Passo 3 · Aumente a memória do Gateway

O Gateway vem com 2048 MB de memória. Com isso ele pode ficar lento para conectar ao Tor, e um pouco mais resolve.

1. Selecione **Whonix-Gateway-LXQt** na lista e clique em **Configurações**.
2. Clique em **Sistema**.
3. Em **Memória Base**, digite `2500` (MB).
4. Clique em **OK**.

![Gateway com 2500 MB de memória](img/13_whonix_gateway_ram.webp)

**Deu certo se**, nos detalhes do Gateway, aparece **Memória Principal 2500 MB**.

## Passo 4 · Ligue o Gateway e depois a Workstation

1. Selecione **Whonix-Gateway-LXQt** e clique em **Iniciar**. Espere a área de trabalho aparecer.
2. Na primeira vez abre o **Whonix Setup Wizard**, o assistente de primeira configuração. Clique em **OK**. Ele roda uma
   checagem do sistema e da conexão com o Tor. Espere terminar.
3. Só então selecione **Whonix-Workstation-LXQt** e clique em **Iniciar**.
4. O assistente aparece de novo na Workstation. Clique em **OK** outra vez.

![Whonix Setup Wizard](img/14_whonix_setup_wizard.webp)

O usuário padrão das duas VMs é `user` e não tem senha. O sistema entra sozinho.

## Passo 5 · Atualize as duas VMs no modo de manutenção

Por segurança, o usuário comum do Whonix (`user`) não tem permissão para instalar nada. Assim, se algo der errado durante a
navegação, o estrago fica limitado. As atualizações são feitas num modo à parte, o **modo de manutenção** (*SYSMAINT*, de
*system maintenance*), escolhido ao ligar a VM. Faça primeiro no Gateway e depois na Workstation, repetindo os mesmos
passos em cada uma.

1. Na VM ligada, clique no menu do canto inferior esquerdo e escolha **Leave → Reboot** para reiniciar.
2. Logo que ela religar, aparece uma tela preta com opções de inicialização. Ela fica pouco tempo na tela. Use as setas do
   teclado para escolher a linha **PERSISTENT Mode | SYSMAINT Session** e aperte `Enter`. *PERSISTENT* quer dizer que as
   mudanças ficam gravadas, e *SYSMAINT Session* é a sessão de manutenção. Se a tela passar antes, reinicie de novo e
   aperte uma seta assim que ela aparecer.
3. Abre o **System Maintenance Panel**, o painel de manutenção. Clique em **Check for Updates** (procura atualizações) e
   espere terminar.
4. Clique em **Install Updates** (instala as atualizações) e espere terminar.
5. **Só na Workstation**, clique também em **Dynamic Resolution**. Isso faz a tela acompanhar o tamanho da janela quando
   você a redimensiona.
6. Clique em **Reboot**. Na tela de opções, deixe a primeira linha selecionada (a sessão normal de uso) e aperte `Enter`.

![System Maintenance Panel](img/15_whonix_maintenance_panel.webp)

## Passo 6 · Teste o Tor

O teste confirma que a Workstation está mesmo saindo pelo Tor.

1. Confira que o Gateway está ligado.
2. Na Workstation, abra o **Tor Browser**, o navegador do Tor. Fica no menu do canto inferior esquerdo, em **Internet**.
3. Acesse https://check.torproject.org, a página do próprio projeto Tor que verifica a conexão.

A página precisa mostrar, em verde, **"Congratulations. This browser is configured to use Tor."** O IP que aparece é o do
último servidor da rede Tor por onde a conexão passou, não o seu. Cada vez que você testar, ele pode ser outro.

![Teste do Tor com sucesso](img/16_tor_check.webp)

Se aparecer outra mensagem, não navegue. Confira se o Gateway está ligado, espere um minuto para ele conectar e recarregue
a página.

## Passo 7 · Tire um snapshot das duas VMs

Como no REMnux, guarde o estado limpo. Em cada VM, clique em **Máquina → Criar Snapshot**, digite o nome `Limpa` e
clique em **OK**.

## Pronto quando

- [ ] As duas VMs ligam, com o Gateway primeiro.
- [ ] As duas foram atualizadas no modo de manutenção.
- [ ] O check.torproject.org mostra "Congratulations" na Workstation.
- [ ] Cada VM tem um snapshot **Limpa**.

## Se algo der errado

| O que aparece | O que fazer |
|---|---|
| O Tor Browser não abre página nenhuma | O Gateway está desligado ou ainda conectando. Ligue o Gateway, espere um minuto e tente de novo. |
| O computador fica muito lento | Desligue o REMnux e feche outros programas. As duas VMs do Whonix ligadas juntas usam bastante memória. |
| Não consegui escolher a linha SYSMAINT | A tela de opções passa rápido. Reinicie e aperte uma seta do teclado assim que ela aparecer, para ela parar. |
| Não aparece o botão para instalar atualizações | A VM foi ligada na sessão normal. Repita o Passo 5 escolhendo a linha **SYSMAINT Session**. |
| A tela da Workstation fica pequena | Faça o item 5 do Passo 5 (**Dynamic Resolution**). |
| O mouse ficou preso dentro da VM | Aperte a tecla **Ctrl da direita** uma vez. |
| Erro ao ligar falando em VT-x, AMD-V ou virtualização | Veja "Prepare o computador" na [página do laboratório](README.md). |

## Regras

- O Whonix protege a identidade, não substitui a autorização. Pesquisa em ambiente criminoso só com requisito formal,
  autorização e registro (ver [etica-opsec.md](../etica-opsec.md)).
- Nada de dados pessoais, contas pessoais ou senhas reais dentro da Workstation.
- Não baixe nem execute arquivos de ambientes criminosos.
