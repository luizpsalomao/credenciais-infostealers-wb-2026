# Laboratório 2 · Whonix no VirtualBox

Este guia mostra, clique a clique, como montar o laboratório de pesquisa *underground*, a máquina usada para navegar
pela rede Tor sem expor o seu computador. Faça depois do [Laboratório 1](lab-remnux.md), porque o VirtualBox já estará
instalado e você já terá visto como importar uma VM.

- **Tempo.** Cerca de 40 minutos.
- **Nesta etapa.** O Whonix só é montado e testado. Ele é usado na segunda parte do [exercício de PGP](../atividade-pgp.md).

## Como o Whonix funciona

O Whonix são **duas VMs que trabalham juntas**.

| VM | Para que serve |
|---|---|
| **Whonix-Gateway** | Faz a conexão com a rede Tor. Você quase não mexe nela, só precisa deixá-la ligada. |
| **Whonix-Workstation** | É onde você trabalha e navega. Ela só chega à internet passando pelo Gateway. |

Assim, mesmo que algum programa na Workstation tente sair direto para a internet, não existe caminho fora do Tor. Por
isso a ordem importa, e **o Gateway liga sempre primeiro**.

**Ligue um laboratório de cada vez.** Desligue o REMnux antes de ligar o Whonix, para não faltar memória.

## Passo 1 · Baixe o Whonix

1. Acesse https://www.whonix.org/wiki/VirtualBox.
2. Deixe selecionado **stable LXQt**.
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

Com pouca memória, o Gateway demora para conectar ao Tor.

1. Selecione **Whonix-Gateway-LXQt** na lista e clique em **Configurações**.
2. Clique em **Sistema**.
3. Em **Memória Base**, digite `2500` (MB).
4. Clique em **OK**.

![Gateway com 2500 MB de memória](img/13_whonix_gateway_ram.webp)

**Deu certo se**, na tela de detalhes do Gateway, aparece **Memória Principal 2500 MB**.

## Passo 4 · Ligue o Gateway e depois a Workstation

1. Selecione **Whonix-Gateway-LXQt** e clique em **Iniciar**. Espere a área de trabalho aparecer.
2. Na primeira vez abre o **Whonix Setup Wizard**. Clique em **OK** e espere a checagem terminar. Ela confere se o Tor
   conectou.
3. Só então selecione **Whonix-Workstation-LXQt** e clique em **Iniciar**.
4. O assistente aparece de novo na Workstation. Clique em **OK** outra vez.

![Whonix Setup Wizard](img/14_whonix_setup_wizard.webp)

O usuário padrão das duas VMs é `user` e não tem senha.

## Passo 5 · Atualize as duas VMs no modo de manutenção

O Whonix só instala atualizações num modo especial, chamado modo de manutenção (*SYSMAINT*). Faça primeiro no Gateway e
depois na Workstation, repetindo os mesmos passos em cada uma.

1. Na VM ligada, clique no menu do canto inferior esquerdo e escolha **Leave → Reboot** para reiniciar.
2. Logo que ela religar, aparece uma tela preta com opções de inicialização. Ela fica pouco tempo na tela. Use as setas do
   teclado para escolher a linha **PERSISTENT Mode | SYSMAINT Session** e aperte `Enter`. Se a tela passar antes,
   reinicie de novo e aperte uma seta assim que ela aparecer.
3. Abre o **System Maintenance Panel**. Clique em **Check for Updates** e espere terminar.
4. Clique em **Install Updates** e espere terminar.
5. **Só na Workstation**, clique também em **Dynamic Resolution**. Assim a tela acompanha o tamanho da janela.
6. Clique em **Reboot**. Na tela de opções, deixe a primeira linha selecionada e aperte `Enter` para voltar ao uso
   normal.

![System Maintenance Panel](img/15_whonix_maintenance_panel.webp)

## Passo 6 · Teste o Tor

1. Confira que o Gateway está ligado.
2. Na Workstation, abra o **Tor Browser**. Fica no menu do canto inferior esquerdo, em **Internet**.
3. Acesse https://check.torproject.org.

A página precisa mostrar, em verde, **"Congratulations. This browser is configured to use Tor."** O IP que aparece é o de
um servidor da rede Tor, não o seu.

![Teste do Tor com sucesso](img/16_tor_check.webp)

Se aparecer outra mensagem, não navegue. Confira se o Gateway está ligado, espere um minuto para ele conectar e recarregue
a página.

## Passo 7 · Tire um snapshot das duas VMs

Em cada VM, clique em **Máquina → Criar Snapshot**, digite o nome `Limpa` e clique em **OK**, como no Laboratório 1.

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
| A tela da Workstation fica pequena | Faça o item 5 do Passo 5 (**Dynamic Resolution**). |
| Erro ao ligar falando em VT-x, AMD-V ou virtualização | Veja "Antes de começar" no [Laboratório 1](lab-remnux.md). |

## Regras

- O Whonix não substitui a autorização. Pesquisa em ambiente criminoso só com requisito formal, autorização e registro
  (ver [etica-opsec.md](../etica-opsec.md)).
- Nada de dados pessoais, contas pessoais ou senhas reais dentro da Workstation.
- Não baixe nem execute arquivos de ambientes criminosos.
