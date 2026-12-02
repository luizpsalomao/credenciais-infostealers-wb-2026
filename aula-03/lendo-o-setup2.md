# Guia prático · lendo o setup2.ps1 (o que o comando do ClickFix baixa)

Roteiro para acompanhar os slides da cadeia do `setup2.ps1` lendo o próprio script, na VM REMnux, com a tela dividida.
Ninguém executa nada. O script é texto, e a análise é **ler**.

**Tempo:** cerca de 20 minutos. **Amostra:** [amostras/setup2.ps1_89a5b364.zip](amostras/LEIA-ME.md) (amostra real,
senha `infected`).

## 0. Abrir

Extraia conforme o [LEIA-ME das amostras](amostras/LEIA-ME.md) e abra com números de linha:

```bash
less -N setup2.ps1.txt        # q para sair, /texto para buscar
```

(ou abra no editor de texto do REMnux, e nunca dê dois cliques em `.ps1`.)

## 1. O roteiro, linhas 1 a 7

| Linha | Variável | O que significa |
|---|---|---|
| 1 | `$PkgBase` | pasta no servidor de onde ele baixa os pacotes |
| 2 | `$OwnUrl` | o endereço do **próprio script** (serve para se reabrir como administrador) |
| 3 e 4 | `$App1`, `$App2` | os dois programas que ele instala, `DeskNotes.exe` e `stable.exe` |
| 6 | `$UA` | o User-Agent, em que o script se apresenta como **Chrome**, para o download parecer navegação comum |
| 7 | `$WorkTmp` | pasta de trabalho na pasta temporária |

**Linhas 9 a 22, `Get-VerifiedPackage`:** baixa cada pacote, baixa o `manifest.json` e só aceita o arquivo se o
SHA-256 bater com o da lista. Tenta 3 vezes.

> Pergunta para a turma. Por que um script colado na memória precisa de `$OwnUrl`?

## 2. O pedido de administrador, linhas 24 a 64

- **24 a 27:** verifica se está rodando como administrador.
- **30 a 39:** se não estiver, **baixa a si mesmo** (`$OwnUrl`) para um arquivo temporário. Ele precisa disso porque
  rodou na memória e não existe arquivo para reabrir.
- **44 e 45:** `Start-Process powershell.exe -Verb RunAs`, e o Windows mostra o aviso normal do UAC, com "Windows
  PowerShell" e editor Microsoft. A vítima clica Sim. O `-WindowStyle Hidden` esconde só a janela preta, não o aviso.
- **49 a 54:** se a vítima recusar, uma janela insiste com *"Please press Yes in the next prompt"* (até 3 vezes).
- **61:** desistindo, mostra *"Setup cancelled."*

## 3. A instalação, linhas 66 a 117

| Linhas | O que faz |
|---|---|
| 68 a 73 | cria `C:\Apps\DeskNotes` e manda o **Defender ignorar** as duas pastas e os dois programas (`Add-MpPreference`) |
| 77 a 79 | baixa o `pkg1.zip`, confere o hash e extrai na pasta |
| 81 a 85 | **troca a data** dos arquivos para um dia entre 45 e 90 dias atrás (*timestomp*) |
| 87 a 91 | executa o `DeskNotes.exe` e espera ele aparecer na lista de processos |
| 93 a 98 | baixa o `pkg2.zip` e executa o `stable.exe` |
| 106 a 109 | se houver, executa também o `AppStart.exe` |
| 111 a 115 | quando o `stable.exe` termina, apaga a pasta de trabalho e **retira as exclusões dele**, mas **mantém as do DeskNotes** |
| 117 | apaga a si mesmo, se existir um arquivo do script no disco |

> Na leitura, o `DeskNotes.exe` é o que deve **ficar** na máquina (pasta fixa, exclusão permanente no antivírus, data
> falsa). O `stable.exe` é de uso único.

## 4. O que tirar daqui (para a ficha)

| Tipo | Indicador | Onde procurar na vítima |
|---|---|---|
| Rede | `82.25.63[.]25`, caminho `/f/d40f6d9e1233aa80/` | proxy, firewall, DNS |
| Disco | `C:\Apps\DeskNotes\`, `%TEMP%\dnwork\`, `%TEMP%\dnrun_*.ps1` | EDR, varredura de arquivos |
| Configuração | exclusões do Defender para essas pastas e processos | `Get-MpPreference`, log do Defender (evento 5007) |
| Comportamento | PowerShell pedindo elevação logo após o usuário colar um comando | histórico do PowerShell (`ConsoleHost_history.txt`) |
| Perícia | datas dos arquivos 45 a 90 dias no passado | comparar `$STANDARD_INFORMATION` com `$FILE_NAME` na MFT |

Na aula, os slides seguintes mostram o mesmo script **na rede** (PCAP do Triage) e onde fica a **data verdadeira**.
