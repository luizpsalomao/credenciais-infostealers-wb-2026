# Laboratório do curso · REMnux no VirtualBox

Guia clique a clique para montar o laboratório de análise de malware. Não é preciso ter experiência com Linux nem com
máquinas virtuais. Siga os passos na ordem e confira cada print.

- **Antes.** Leia a [página do laboratório](README.md) e faça a checagem "Prepare o computador".
- **Tempo.** Cerca de uma hora, quase toda esperando download e atualização.
- **Prazo.** Pronto até a **Aula 03 (10/12)**, porque o exercício de PGP da Aula 02 e a análise guiada da Aula 03 são
  feitos nele.

## Para que serve

É a máquina onde as amostras de malware são abertas para análise. A regra não tem exceção, **amostra só entra numa VM
isolada**, que pode ser destruída e restaurada a qualquer momento. O seu computador nunca recebe uma amostra, nem
compactada.

O sistema é o **REMnux**, um Linux montado para análise de malware, com as ferramentas já instaladas. Usar Linux pode
parecer estranho, já que as amostras do curso são feitas para Windows, mas é justamente essa a vantagem. Dentro de um
Linux, um `.exe`, um `.bat` ou um `.hta` são só arquivos inertes, que não rodam nem com clique duplo. No curso a análise é
**estática**, o arquivo é examinado por dentro sem ser executado, e para isso o Windows não é necessário. Ele só entraria
numa análise **dinâmica**, em que o malware é posto para rodar e observado, e essa parte o curso faz com relatórios de
sandboxes públicas.

A VM sai para a internet em modo **NAT** (o padrão do VirtualBox), para baixar ferramentas e consultar serviços de
análise. Não há anonimato nesse modo, por isso o REMnux não é usado para visitar ambientes criminosos. Esse papel é do
[Whonix](lab-whonix.md), um guia opcional no curso.

## Passo 1 · Instale o VirtualBox

O VirtualBox é o programa que cria e liga as máquinas virtuais.

1. Acesse https://www.virtualbox.org/wiki/Downloads.
2. Em **VirtualBox Platform Packages**, clique em **Windows hosts** (ou **macOS / Intel hosts**, ou **Linux
   distributions**, conforme o seu sistema). *Host* é o seu computador de verdade. O download começa.

![Página de download do VirtualBox](img/01_virtualbox_download.webp)

3. Abra o arquivo baixado (fica na pasta **Downloads**).
4. Clique em **Next** em todas as telas, sem mudar nenhuma opção.
5. Se aparecer um aviso de que a rede vai cair por alguns segundos, clique em **Yes**. O VirtualBox está criando as placas
   de rede virtuais das VMs, e a internet volta sozinha.
6. Se aparecer um aviso de que falta Python ou Microsoft Visual C++, clique em **Yes** para seguir. Se o Visual C++
   impedir a instalação, baixe pelo link que a própria mensagem mostra, instale e abra de novo o instalador do VirtualBox.
7. Clique em **Install** e, no fim, em **Finish**.

**Deu certo se** o VirtualBox abre e mostra a tela **Get started with VirtualBox**.

## Passo 2 · Baixe o REMnux

O REMnux é distribuído como *virtual appliance*, uma VM já instalada e empacotada num arquivo `.ova`. Assim você não
precisa instalar o Linux do zero.

1. Acesse https://docs.remnux.org/install-distro/get-virtual-appliance.
2. Confira que a aba **Intel or AMD (amd64)** está selecionada. *amd64* é o tipo de processador da maioria dos
   computadores com Windows, Intel ou AMD.
3. Clique em **Download VirtualBox OVA**. Atenção, é o botão do VirtualBox, não o do VMware.

![Página de download do REMnux](img/02_remnux_download.webp)

O arquivo se chama `remnux-noble-amd64-virtualbox.ova` e tem cerca de 8 GB. O download pode levar um bom tempo, e você
pode seguir lendo o guia enquanto espera.

## Passo 3 · Importe o REMnux no VirtualBox

Importar é abrir o pacote `.ova` e transformá-lo numa VM dentro do VirtualBox.

1. No VirtualBox, clique em **Arquivo → Importar Appliance**.
2. Clique no ícone de pasta ao lado do campo **Arquivo**.
3. Ache o `remnux-noble-amd64-virtualbox.ova` (normalmente na pasta **Downloads**), selecione e clique em **Abrir**.
4. Clique em **Próximo** e depois em **Finalizar**.

![Importar Appliance com o arquivo do REMnux](img/03_importar_appliance.webp)

A importação leva alguns minutos. **Deu certo se** aparece uma VM chamada **remnux-noble-amd64-virtualbox** na lista da
esquerda, com o status **Desligada**. Depois de importado, o `.ova` pode ser apagado para liberar espaço.

## Passo 4 · Desligue as pontes com o seu computador

O VirtualBox oferece atalhos entre a VM e o seu computador, como copiar e colar e arrastar arquivos de uma janela para a
outra. No dia a dia são práticos, mas no laboratório de malware são justamente o caminho por onde uma amostra sairia da
VM. Por isso ficam desligados. Faça este passo com a VM desligada.

1. Selecione o REMnux na lista e clique em **Configurações** (a engrenagem laranja).
2. No topo da janela, clique em **Expert** para ver todas as opções.
3. Em **Geral**, na aba **Features**, deixe **Área de Transferência Compartilhada** como **Desabilitado** e
   **Drag-and-Drop** (arrastar e soltar) como **Desabilitado**.
4. No menu da esquerda, clique em **Pastas Compartilhadas** e confira que a lista está vazia. Uma pasta compartilhada
   seria uma pasta do seu computador visível dentro da VM.
5. Clique em **OK**.

![Compartilhamento desabilitado nas configurações da VM](img/04_desligar_compartilhamento.webp)

## Passo 5 · Ligue e atualize o REMnux

O arquivo baixado foi montado há algum tempo. O comando `remnux install` atualiza o sistema e todas as ferramentas de
análise para as versões mais recentes.

1. Com o REMnux selecionado, clique em **Iniciar** (a seta verde). Uma janela nova abre, e o Linux carrega dentro dela.
2. Se pedir login, o usuário é `remnux` e a senha é `malware`. É a senha padrão do REMnux, igual para todo mundo.
3. Abra o **Terminal**, a janela onde se digitam comandos. Clique em **Activities** (ou nos tracinhos do canto superior
   esquerdo), digite `Terminal` e aperte `Enter`.
4. Digite o comando abaixo e aperte `Enter`.

```bash
sudo su
```

O `sudo su` transforma o terminal num terminal de administrador (no Linux, o usuário **root**), que é quem pode instalar
programas. Se pedir senha, digite `malware` e aperte `Enter`. A senha não aparece enquanto você digita, nem como
asteriscos, e isso é normal. O início da linha muda de `remnux@remnux` para `root@remnux`.

5. Agora digite o comando de atualização e aperte `Enter`.

```bash
remnux install
```

![remnux install em andamento](img/05_remnux_install.webp)

A atualização demora de 20 a 60 minutos e mostra muitas linhas passando, inclusive algumas marcadas como `WARN` (aviso),
que podem ser ignoradas. Não feche a janela. **Terminou quando** as linhas param e o terminal volta a mostrar
`root@remnux` esperando um comando. Se a letra estiver pequena demais, digite `set-scaling auto` e aperte `Enter`.

## Passo 6 · Instale o osslsigncode

Programas de Windows podem trazer uma **assinatura digital**, um selo que diz quem os publicou. Criminosos às vezes assinam
os seus stealers com certificados roubados ou comprados, para parecerem legítimos. O `osslsigncode` lê essa assinatura
dentro do Linux. Vamos usá-lo na Aula 03.

1. No mesmo terminal, digite `exit` e aperte `Enter`. Isso sai do modo administrador, e a linha volta a começar com
   `remnux@remnux`.
2. Digite o comando abaixo e aperte `Enter`. O `apt install` é o instalador de programas do Linux, e o `sudo` na frente pede
   permissão de administrador só para esse comando. Se pedir senha, é `malware`.

```bash
sudo apt install osslsigncode
```

3. Quando perguntar se deseja continuar, digite `y` (de *yes*) e aperte `Enter`.

![Instalação do osslsigncode](img/06_osslsigncode.webp)

**Deu certo se**, ao digitar `osslsigncode --version` e apertar `Enter`, aparece um número de versão.

## Passo 7 · Confira as ferramentas do curso

Este passo confere, de uma vez, se todas as ferramentas usadas nas Aulas 02 e 03 estão no REMnux, e instala sozinho as
que faltarem. Ele baixa do repositório do curso o script [preparar-remnux.sh](preparar-remnux.sh) e o executa. Pode ser
rodado quantas vezes quiser, porque o que já está instalado não é mexido.

1. No terminal (a linha começando com `remnux@remnux`), copie o comando abaixo inteiro, cole no terminal com
   `Ctrl + Shift + V` e aperte `Enter`. É uma linha só.

```bash
curl -LO https://raw.githubusercontent.com/luizpsalomao/credenciais-infostealers-wb-2026/main/aula-02/lab/preparar-remnux.sh && bash preparar-remnux.sh
```

2. Se pedir senha, é `malware`.
3. Leia o resultado. Cada ferramenta aparece com **OK** (verde) ou **FALTA** (vermelho), e o que faltava é instalado na
   hora e conferido de novo.

| O script termina com | O que fazer |
|---|---|
| **Tudo pronto.** | Siga para o Passo 8. |
| **Faltam ferramentas do próprio REMnux** | Algumas ferramentas (`diec`, `floss`, `pedump`) só vêm com o REMnux. Rode `sudo remnux install` (Passo 5) e depois o script de novo. |
| **Não consegui instalar tudo** | Confira a internet da VM e rode de novo. Se continuar, leve um print da tela para a próxima aula. |

O `curl -LO` baixa o arquivo, e o `bash` executa. Antes de rodar, você pode ler o que o script faz abrindo o link
[preparar-remnux.sh](preparar-remnux.sh) no GitHub. É um bom hábito com qualquer script baixado da internet.

## Passo 8 · Tire o snapshot "Limpa"

O snapshot é uma foto da VM. Agora ela está pronta e ainda não recebeu nenhuma amostra, e é esse estado que vamos
guardar. Depois de cada análise, você volta para ele, e tudo o que entrou na VM desaparece.

1. Na janela da VM, clique no menu **Máquina → Criar Snapshot**.
2. Digite o nome `Limpa` e clique em **OK**.

![Menu Máquina, Criar Snapshot](img/07_criar_snapshot.webp)

**Para voltar a esse estado depois de uma análise**, desligue a VM, selecione o REMnux na lista do VirtualBox, clique em
**Snapshots**, escolha **Limpa** e clique em **Restaurar**.

## Pronto quando

- [ ] O REMnux liga e o `remnux install` terminou.
- [ ] O `osslsigncode --version` mostra um número.
- [ ] O `preparar-remnux.sh` termina com **Tudo pronto**.
- [ ] Área de transferência e arrastar e soltar estão desabilitados, e não há pasta compartilhada.
- [ ] Existe um snapshot chamado **Limpa**.

## Se algo der errado

| O que aparece | O que fazer |
|---|---|
| Erro ao ligar a VM falando em VT-x, AMD-V ou virtualização | A virtualização está desligada no processador. Veja "Prepare o computador" na [página do laboratório](README.md). |
| A VM fica muito lenta e aparece uma tartaruga verde no canto da janela | O Windows está usando o próprio hipervisor dele, o Hyper-V (ligado pelo WSL2 ou pelo Docker), e o VirtualBox roda por cima. Funciona assim mesmo, só mais devagar. |
| A importação falha no meio | O download veio incompleto. Apague o `.ova` e baixe de novo. |
| O computador trava com a VM ligada | Falta memória. Feche outros programas. Com a VM desligada, em **Configurações → Sistema**, baixe a **Memória Base** para 4096 MB. |
| O `remnux install` termina com erro | Confira se a internet está funcionando e rode `remnux install` de novo, ainda como root. Ele continua de onde parou. |
| Aparece `Permission denied` ou pede para ser root | Faltou o `sudo su` (Passo 5) ou o `sudo` na frente do comando (Passo 6). |
| A tela da VM ficou preta | O Linux apagou a tela por inatividade. Clique dentro da janela ou aperte uma tecla. |
| O mouse ficou preso dentro da VM | Aperte a tecla **Ctrl da direita** uma vez. É a "tecla do hospedeiro" do VirtualBox, que devolve o mouse ao seu computador. |

## Regras

- Amostras só entram no REMnux, nunca no seu computador.
- Os `.zip` de amostras usam a senha `infected` e só são abertos dentro da VM.
- Não execute amostras. No curso, a análise é estática e com relatórios de sandboxes públicas.
- Depois de cada análise, volte ao snapshot **Limpa**.
