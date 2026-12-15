# Aula 05 · CTF guiado de resposta a incidente

Nesta aula você investiga um incidente completo, do e-mail de extorsão até a infecção que começou tudo. O caso é o do
**Laboratório Vereda**, um laboratório de análises clínicas fictício que teve a base de pacientes anunciada num fórum.
São 20 etapas cronometradas, em ordem, e a resposta de cada uma é a pista da seguinte. Você usa painéis que imitam as
ferramentas reais (portal com trilha de auditoria, busca de stealer logs, EDR com KQL, firewall, laboratório de
análise) e, se quiser, os comandos do REMnux.

> **SIMULADO.** A empresa, as pessoas, as máquinas e os registros são fictícios. As amostras de malware, os apelidos,
> os sandboxes e a infraestrutura criminosa são reais. O relógio do caso fica parado em 08/12/2026.

| Material | Descrição |
|---|---|
| [ctf/](ctf/) | O CTF inteiro, pronto para rodar no seu computador com Docker ou com Python |
| [amostras/](amostras/LEIA-ME.md) | ⚠️ **Amostras reais**, em zip com senha `infected`, para as perguntas de análise. Só no REMnux |
| [CTFd da turma](https://ctf.osintecachaca.com.br/stealers/challenges) | O placar da turma, onde você cola os códigos que o CTF mostra a cada acerto. [Crie a sua conta aqui](https://ctf.osintecachaca.com.br/stealers/register) |

O CTF roda só no seu computador, no endereço `http://localhost:8080`. Ele não manda nada para a internet e não fica
visível para outras máquinas da rede.

> ⚠️ **Antes de começar, confira se a porta 8080 está livre.** O CTF usa a porta 8080 do seu computador. Se outro
> programa já estiver nela (outro container, um servidor de desenvolvimento, um proxy como o Burp), o CTF **não sobe**, e
> o Docker mostra `port is already allocated` ou `address already in use`. Para conferir, rode
>
> - no Windows (PowerShell), `netstat -ano | findstr :8080`
> - no Mac ou no Linux, `lsof -i :8080`
>
> Se não aparecer nada, a porta está livre e você segue o guia normalmente. Se aparecer alguma linha, use outra porta,
> como a 8081. Com Docker, abra o arquivo `ctf/compose.yaml` num editor de texto e troque `"127.0.0.1:8080:8080"` por
> `"127.0.0.1:8081:8080"` (só o primeiro 8080 muda). Sem Docker, rode `python servidor.py --porta 8081`. Depois, abra
> `http://localhost:8081` em vez de `http://localhost:8080`. Use sempre a mesma porta até o fim do exercício, porque o
> navegador guarda o progresso separado para cada endereço.

---

## Passo a passo com Docker

O Docker empacota o CTF com tudo de que ele precisa. Você não instala Python nem biblioteca nenhuma.

### Passo 1 · Instalar o Docker

**Windows 10 ou 11**

1. Baixe o **Docker Desktop** em https://www.docker.com/products/docker-desktop/ e rode o instalador.
2. Deixe marcada a opção **Use WSL 2**. Se o instalador pedir, reinicie o computador.
3. Abra o Docker Desktop pelo menu Iniciar e aceite os termos. Espere aparecer **Engine running** no canto inferior.
   Não precisa criar conta, dá para pular o login.
4. Abra o **PowerShell** e confira se os dois comandos respondem com um número de versão.

   ```powershell
   docker --version
   docker compose version
   ```

**Mac**

1. Baixe o **Docker Desktop** em https://www.docker.com/products/docker-desktop/. Escolha **Apple Silicon** (M1, M2,
   M3, M4) ou **Intel**, conforme o seu Mac (menu Apple, Sobre este Mac).
2. Arraste o Docker para Aplicativos, abra e espere aparecer **Engine running**.
3. No **Terminal**, confira com `docker --version` e `docker compose version`.

**Linux e REMnux**

O REMnux já vem com Docker. Em outra distribuição baseada em Ubuntu ou Debian, use o script oficial e dê ao seu usuário
permissão para usar o Docker. Depois, saia da sessão e entre de novo.

```bash
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER
```

Confira com `docker --version` e `docker compose version`. Se o segundo comando não existir, instale o plugin com
`sudo apt install -y docker-compose-plugin` (ou `docker-compose-v2`, conforme a versão do Ubuntu).

### Passo 2 · Baixar o CTF

Escolha um dos três jeitos.

**Com git** (atualizar depois fica mais fácil)

```bash
git clone https://github.com/luizpsalomao/credenciais-infostealers-wb-2026.git
cd credenciais-infostealers-wb-2026/aula-05/ctf
```

**Sem git, pelo navegador**

1. Abra https://github.com/luizpsalomao/credenciais-infostealers-wb-2026.
2. Clique no botão verde **Code** e depois em **Download ZIP**.
3. Extraia o zip numa pasta sua, por exemplo `Documentos`.
4. Entre na pasta `credenciais-infostealers-wb-2026-main`, depois em `aula-05` e depois em `ctf`.
5. Abra um terminal **dentro dessa pasta**. No Windows, clique com o botão direito num espaço vazio da pasta e escolha
   **Abrir no Terminal** (ou digite `powershell` na barra de endereço do Explorer e tecle Enter). No Mac, clique com o
   botão direito na pasta e escolha **Novo Terminal na Pasta**.

**Só o CTF, pela release**

1. Baixe o zip pelo link https://github.com/luizpsalomao/credenciais-infostealers-wb-2026/releases/latest/download/ctf-aula-05.zip
   (ou abra a página **Releases** do repositório e clique em `ctf-aula-05.zip`). Ele traz só a pasta do CTF, sem o
   resto do curso. Na página da release, **não** baixe os arquivos **Source code (zip)** ou **Source code (tar.gz)**.
   O GitHub coloca esses dois em toda release, e eles trazem o repositório inteiro. Se baixou um deles por engano, tudo
   bem, entre na pasta `aula-05/ctf` dele e siga do item 5 do jeito anterior.
2. Extraia o zip numa pasta sua, por exemplo `Documentos`.
3. Entre na pasta `ctf-aula-05` e abra um terminal dentro dela, como no item 5 acima.

Para conferir se está no lugar certo, rode `ls` (ou `dir` no Windows). Devem aparecer `compose.yaml`, `Dockerfile`,
`servidor.py` e as pastas `app`, `dados` e `privado`.

### Passo 3 · Subir o CTF

Na pasta `ctf`, rode

```bash
docker compose up -d --build
```

Na primeira vez o Docker baixa a imagem do Python (uns 50 MB) e monta o CTF. Leva um ou dois minutos. Nas próximas
vezes é quase instantâneo. Para conferir se está rodando, use `docker compose ps`. A linha do serviço `ctf` deve dizer
**running** (ou **Up**).

### Passo 4 · Abrir no navegador

Abra **http://localhost:8080** no Chrome, no Edge ou no Firefox. A primeira tela é a **Abertura do incidente**. Leia com
calma, sem cronômetro, e depois clique na primeira pergunta.

### Pontuar no CTFd da turma

As perguntas são respondidas aqui no app. A pontuação da turma fica no CTFd, em
https://ctf.osintecachaca.com.br/stealers/challenges.

1. Crie a sua conta em https://ctf.osintecachaca.com.br/stealers/register. O cadastro é livre e não pede código.
2. Quando você acerta uma pergunta dentro do prazo, o app mostra um código no formato `VEREDA{V1-xxxxxxxx}`. Clique nele
   para copiar.
3. No CTFd, abra o desafio com o mesmo número da pergunta, cole o código e envie. São no máximo 5 tentativas por desafio.

Se o tempo acabar ou você pedir para ver a resposta, não há código e a pergunta não pontua no CTFd. As dicas descontam
pontos só no placar do app. Os códigos também ficam na tabela do placar, no fim. Quem começou numa versão anterior do CTF
precisa atualizar e clicar em **Recomeçar do zero**, porque as respostas antigas não têm código.

### Passo 5 · Parar e continuar depois

```bash
docker compose stop      # para o CTF
docker compose start     # volta de onde parou
```

O seu progresso fica salvo **no navegador**, não no Docker. Volte sempre pelo mesmo navegador e pelo mesmo endereço
(`localhost:8080`). Fechar a aba ou desligar o computador não perde nada.

### Atualizar para a versão mais nova

Se o professor avisar que o CTF mudou, na pasta `ctf` rode

```bash
git pull
docker compose up -d --build
```

Quem baixou o zip, do repositório ou da release, baixa de novo e repete os passos 2 e 3. O link da release
sempre aponta para a versão mais nova.

### Passo 6 · Ao terminar, excluir o container

Quando acabar o exercício, na pasta `ctf`, rode

```bash
docker compose down --rmi local
```

Esse comando para o CTF, exclui o container e a rede que o Docker criou para ele e apaga a imagem `vereda-ctf`. Para
conferir, rode `docker ps -a` e `docker images`. Nem o container nem a imagem `vereda-ctf` devem aparecer.

Sobra a imagem base do Python, que o Docker baixou no passo 3 e que outros projetos podem usar. Se quiser apagá-la também,
rode

```bash
docker image rm python:3.12-alpine
```

Depois disso, a pasta do CTF pode ser apagada normalmente. O progresso no navegador não depende do Docker. Ele some quando
você limpa os dados do site, ou pelo botão **Recomeçar do zero**, no canto superior direito da tela.

---

## Sem Docker, só com Python

Se não puder instalar o Docker, o CTF também roda com **Python 3.8 ou mais novo**, sem nenhuma biblioteca extra. Faça o
passo 2 e, na pasta `ctf`, rode

```bash
python servidor.py
```

No Linux e no Mac pode ser `python3 servidor.py`. No Windows, dá para dar dois cliques em `INICIAR_sem_docker.bat`. O
navegador abre sozinho em `http://localhost:8080`. Para encerrar, feche a janela do terminal ou tecle `Ctrl+C`.

---

## Problemas comuns

| O que aparece | O que fazer |
|---|---|
| `Cannot connect to the Docker daemon` ou `error during connect ... dockerDesktopLinuxEngine` | O Docker Desktop está fechado. Abra e espere o **Engine running** |
| `port is already allocated` ou `address already in use` | Outro programa usa a porta 8080. Veja o alerta do início do guia. No `compose.yaml`, troque `"127.0.0.1:8080:8080"` por `"127.0.0.1:8081:8080"`, rode `docker compose down` e depois o passo 3 de novo, e abra `http://localhost:8081` |
| `permission denied while trying to connect to the Docker daemon socket` (Linux) | Faltou sair e entrar de novo depois do `usermod`. Até lá, use `sudo docker compose up -d --build` |
| `no configuration file provided: not found` | O terminal não está na pasta `ctf`. Volte ao passo 2 e confira com `ls` |
| `docker: 'compose' is not a docker command` | Docker antigo. Atualize o Docker Desktop ou instale o plugin, como no passo 1 |
| A página abre em branco ou com a versão antiga | Recarregue sem cache com `Ctrl+F5` (no Mac, `Cmd+Shift+R`) |
| Quero começar de novo | Clique em **Recomeçar do zero**, no canto superior direito da tela, e clique de novo para confirmar. O progresso inteiro some, inclusive o relatório escrito no placar |
| O progresso sumiu | Você abriu por outro navegador ou por outro endereço (`127.0.0.1` e `localhost` guardam progressos separados) |

---

## Como o CTF funciona

- A **Central** tem as perguntas, em ordem. A próxima só abre quando a anterior termina.
- A pergunta, as evidências e os painéis só aparecem quando você clica em **Iniciar**, e o cronômetro começa nessa hora.
- Resposta certa no prazo vale os pontos da pergunta. Errar não tira ponto. Cada dica custa 25% dos pontos.
- Se o tempo acabar ou você desistir, a resposta aparece e vale zero, para você seguir em frente.
- Em cada pergunta você escolhe fazer **sozinho** ou **guiado**. O guiado mostra o passo a passo e os comandos, sem
  perder pontos.
- Toda pergunta tem um caminho pelos painéis, sem comando. Os comandos do REMnux são o caminho alternativo.
- No fim aparecem o placar, com o tempo que você levou em cada etapa, e o relatório pós-incidente do caso.

## Regras de segurança

1. **Não acesse os IPs e domínios dos registros.** São endereços criminosos reais. Para saber mais de uma amostra, use
   só o Triage e o MalwareBazaar.
2. **As amostras reais só no REMnux**, dentro do laboratório isolado
   [da Aula 02](../aula-02/lab/README.md), com snapshot limpo. Nunca extraia no seu computador pessoal ou corporativo.
3. **Nada é executado.** A análise do CTF é estática (strings, imports, código descompilado) e de sandbox público.
4. O fórum do caso é simulado e fica dentro do CTF. Não procure fóruns reais.
