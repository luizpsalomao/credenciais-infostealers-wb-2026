# Laboratório 1 · REMnux no VirtualBox

Este guia mostra, clique a clique, como montar no seu computador o laboratório de análise de malware do curso. Não é
preciso ter experiência com Linux nem com máquinas virtuais. Siga os passos na ordem e confira cada print.

- **Tempo.** cerca de uma hora, quase toda esperando download e atualização.
- **Prazo.** pronto até a **Aula 03 (10/12)**, porque a análise guiada daquela aula é feita nele.
- **Depois deste guia.** monte o [Laboratório 2 (Whonix)](lab-whonix.md).

## Palavras que aparecem no guia

| Palavra | O que é |
|---|---|
| **Máquina virtual (VM)** | Um computador simulado que roda dentro de uma janela no seu computador. O que acontece nela fica nela. |
| **VirtualBox** | O programa gratuito que cria e liga as máquinas virtuais. |
| **REMnux** | Um Linux pronto para análise de malware, com as ferramentas já instaladas. É ele que roda dentro da VM. |
| **Arquivo `.ova`** | Uma VM inteira empacotada num único arquivo, pronta para ser importada no VirtualBox. |
| **Snapshot** | Uma "foto" da VM num momento. Você pode voltar a ela quando quiser, como um desfazer geral. |
| **Terminal** | A janela onde se digitam comandos. Você digita, aperta `Enter` e o computador executa. |

Por que usar uma VM? Porque amostra de malware nunca deve tocar o seu computador de verdade. Dentro da VM, se algo der
errado, basta voltar ao snapshot.

## Antes de começar

**1. Use o computador pessoal.** Em computador da empresa, só com autorização da TI, porque a instalação de programas de
virtualização costuma ser bloqueada.

**2. Confira o espaço e a memória.** Você vai precisar de cerca de **30 GB livres** no disco (o download tem 8 GB e a VM
cresce depois de atualizada). A VM usa cerca de 6 GB de memória. Se o seu computador tem 8 GB, feche os outros programas
enquanto ela estiver ligada.

**3. Veja se a virtualização está ligada (Windows).**

1. Aperte `Ctrl + Shift + Esc` para abrir o Gerenciador de Tarefas.
2. Clique em **Desempenho** e depois em **CPU**.
3. No canto inferior direito, procure o campo **Virtualização**. Se disser **Habilitado**, pule para o passo 1.

Se disser **Desabilitado**, é preciso ligar a virtualização na BIOS, a tela de configuração que aparece antes do Windows.

1. Reinicie o computador e, logo que ele ligar, aperte várias vezes a tecla da BIOS. Costuma ser `F2`, `Del` ou `F10`, e
   a tela de abertura do fabricante geralmente mostra qual é.
2. Procure a opção **Intel Virtualization Technology** (computadores Intel) ou **SVM Mode** (computadores AMD). Ela
   costuma ficar nas abas **Advanced** ou **CPU Configuration**.
3. Mude para **Enabled**, salve com `F10` e confirme com **Yes**. O computador reinicia sozinho.

**4. Mac com chip Apple (M1 ou mais novo).** Este guia é para computadores Intel e AMD. A página do REMnux tem uma aba
**ARM (arm64)** com a versão para Mac e o programa de virtualização indicado. Se tiver dificuldade, acompanhe a Aula 03
pela tela e fale com o professor.

## Passo 1 · Instale o VirtualBox

1. Acesse https://www.virtualbox.org/wiki/Downloads.
2. Em **VirtualBox Platform Packages**, clique em **Windows hosts** (ou **macOS / Intel hosts**, ou **Linux
   distributions**, conforme o seu sistema). O download começa.

![Página de download do VirtualBox](img/01_virtualbox_download.webp)

3. Abra o arquivo baixado (fica na pasta **Downloads**).
4. Clique em **Next** em todas as telas, sem mudar nenhuma opção.
5. Se aparecer um aviso de que a rede vai cair por alguns segundos, clique em **Yes**. É normal.
6. Se aparecer um aviso de que falta Python ou Microsoft Visual C++, clique em **Yes** para seguir. Se o Visual C++
   impedir a instalação, baixe pelo link que a própria mensagem mostra, instale e abra de novo o instalador do VirtualBox.
7. Clique em **Install** e, no fim, em **Finish**.

**Deu certo se** o VirtualBox abre e mostra a tela **Get started with VirtualBox**.

## Passo 2 · Baixe o REMnux

1. Acesse https://docs.remnux.org/install-distro/get-virtual-appliance.
2. Confira que a aba **Intel or AMD (amd64)** está selecionada.
3. Clique em **Download VirtualBox OVA**. Atenção, é o botão do VirtualBox, não o do VMware.

![Página de download do REMnux](img/02_remnux_download.webp)

O arquivo se chama `remnux-noble-amd64-virtualbox.ova` e tem cerca de 8 GB. Enquanto ele baixa, você já pode adiantar o
download do [Laboratório 2](lab-whonix.md).

## Passo 3 · Importe o REMnux no VirtualBox

Importar é colocar a VM do arquivo `.ova` dentro do VirtualBox.

1. No VirtualBox, clique em **Arquivo → Importar Appliance**.
2. Clique no ícone de pasta ao lado do campo **Arquivo**.
3. Ache o `remnux-noble-amd64-virtualbox.ova` (normalmente na pasta **Downloads**), selecione e clique em **Abrir**.
4. Clique em **Próximo** e depois em **Finalizar**.

![Importar Appliance com o arquivo do REMnux](img/03_importar_appliance.webp)

A importação leva alguns minutos. **Deu certo se** aparece uma VM chamada **remnux-noble-amd64-virtualbox** na lista da
esquerda, com o status **Desligada**.

## Passo 4 · Desligue o compartilhamento com o seu computador

O VirtualBox pode deixar copiar, colar e arrastar arquivos entre a VM e o seu computador. No laboratório de malware isso
precisa ficar desligado, para que nada saia da VM. Faça este passo com a VM desligada.

1. Selecione o REMnux na lista e clique em **Configurações** (a engrenagem laranja).
2. No topo da janela, clique em **Expert** para ver todas as opções.
3. Em **Geral**, na aba **Features**, deixe **Área de Transferência Compartilhada** como **Desabilitado** e
   **Drag-and-Drop** como **Desabilitado**.
4. No menu da esquerda, clique em **Pastas Compartilhadas** e confira que a lista está vazia.
5. Clique em **OK**.

![Compartilhamento desabilitado nas configurações da VM](img/04_desligar_compartilhamento.webp)

## Passo 5 · Ligue e atualize o REMnux

1. Com o REMnux selecionado, clique em **Iniciar** (a seta verde). Uma janela nova abre, e o Linux carrega dentro dela.
2. Se pedir login, o usuário é `remnux` e a senha é `malware`. É a senha padrão do REMnux, igual para todo mundo.
3. Abra o **Terminal**. Clique em **Activities** (ou nos tracinhos do canto superior esquerdo), digite `Terminal` e
   aperte `Enter`.
4. Digite o comando abaixo e aperte `Enter`. Ele dá poderes de administrador ao terminal. Se pedir senha, digite `malware`
   e aperte `Enter`. A senha não aparece enquanto você digita, e isso é normal.

```bash
sudo su
```

5. Agora digite o comando de atualização e aperte `Enter`.

```bash
remnux install
```

![remnux install em andamento](img/05_remnux_install.webp)

A atualização demora de 20 a 60 minutos e mostra muitas linhas passando. Não feche a janela. **Terminou quando** as linhas
param e o terminal volta a mostrar `root@remnux` esperando um comando. Se a letra estiver pequena demais, digite
`set-scaling auto` e aperte `Enter`.

## Passo 6 · Instale o osslsigncode

O osslsigncode lê a assinatura digital de programas do Windows. Vamos usá-lo na Aula 03.

1. No mesmo terminal, digite `exit` e aperte `Enter` para sair do modo administrador.
2. Digite o comando abaixo e aperte `Enter`. Se pedir senha, é `malware`.

```bash
sudo apt install osslsigncode
```

3. Quando perguntar se deseja continuar, digite `y` e aperte `Enter`.

![Instalação do osslsigncode](img/06_osslsigncode.webp)

**Deu certo se**, ao digitar `osslsigncode --version` e apertar `Enter`, aparece um número de versão.

## Passo 7 · Tire o snapshot "Limpa"

Agora a VM está pronta e ainda não recebeu nenhuma amostra. É esse estado que vamos guardar.

1. Na janela da VM, clique no menu **Máquina → Criar Snapshot**.
2. Digite o nome `Limpa` e clique em **OK**.

![Menu Máquina, Criar Snapshot](img/07_criar_snapshot.webp)

**Para voltar a esse estado depois de uma análise**, desligue a VM, selecione o REMnux na lista do VirtualBox, clique em
**Snapshots**, escolha **Limpa** e clique em **Restaurar**.

## Pronto quando

- [ ] O REMnux liga e o `remnux install` terminou.
- [ ] O `osslsigncode --version` mostra um número.
- [ ] Área de transferência e arrastar e soltar estão desabilitados, e não há pasta compartilhada.
- [ ] Existe um snapshot chamado **Limpa**.

## Se algo der errado

| O que aparece | O que fazer |
|---|---|
| Erro ao ligar a VM falando em VT-x, AMD-V ou virtualização | A virtualização está desligada. Veja o item 3 de "Antes de começar". |
| A VM fica muito lenta e aparece uma tartaruga verde no canto da janela | O Windows está usando o Hyper-V (por causa do WSL2 ou do Docker). Funciona assim mesmo, só mais devagar. |
| A importação falha no meio | O download veio incompleto. Apague o `.ova` e baixe de novo. |
| O computador trava com a VM ligada | Falta memória. Feche outros programas. Com a VM desligada, em **Configurações → Sistema**, baixe a **Memória Base** para 4096 MB. |
| O `remnux install` termina com erro | Confira se a internet está funcionando e rode `remnux install` de novo. Ele continua de onde parou. |
| A tela da VM ficou preta | O Linux apagou a tela por inatividade. Clique dentro da janela ou aperte uma tecla. |

## Regras

- Amostras só entram no REMnux, nunca no seu computador.
- Os `.zip` de amostras usam a senha `infected` e só são abertos dentro da VM.
- Não execute amostras. No curso, a análise é estática e com relatórios de sandboxes públicas.
- Depois de cada análise, volte ao snapshot **Limpa**.
