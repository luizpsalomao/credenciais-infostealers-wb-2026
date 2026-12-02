# Laboratório para análise de malware (REMnux)

Roteiro da Aula 02 (Módulo 1, "Laboratório"), para montar ou refazer em casa.

## Por que um laboratório

A análise de malware começa antes de abrir qualquer arquivo, com a escolha de onde ele será aberto. A regra é simples e
não tem exceção. Amostras só entram numa máquina virtual isolada, que pode ser destruída e restaurada a qualquer
momento. Mesmo que neste curso ninguém execute nada, um clique duplo errado num arquivo `.bat` ou `.hta` basta para
infectar a máquina, e um stealer leva as senhas salvas no navegador em segundos. Por isso o computador pessoal do aluno
nunca recebe uma amostra.

## Por que Linux

O laboratório desta aula é Linux. Pode parecer estranho, já que todas as amostras são feitas para Windows, mas é
justamente essa a vantagem. Como o curso não executa nenhuma amostra, não é preciso um Windows para analisá-las. Um
`.exe`, um `.bat` ou um `.hta` são apenas arquivos inertes dentro de um Linux, e um clique duplo errado não infecta
nada. Além disso, as principais ferramentas de análise estática rodam no Linux, são gratuitas e se instalam com um
comando. O Windows só se torna necessário na análise dinâmica, quando se quer ver o malware rodando.

O REMnux é uma distribuição Linux mantida pela comunidade e feita para análise de malware, com as ferramentas já
instaladas.

## Dois laboratórios, objetivos opostos

Um laboratório de análise de malware e um laboratório para pesquisar a dark web parecem a mesma coisa, porque os dois
são máquinas virtuais separadas do computador do dia a dia. Mas eles protegem coisas opostas. O de malware protege a
sua máquina e a sua rede **do arquivo**. O *underground* protege a sua **identidade** de quem está do outro lado. Por
isso são duas máquinas diferentes. O segundo está em [lab-whonix.md](lab-whonix.md).

Não existe uma arquitetura única. Quanto mais a análise se aproxima de executar a amostra, mais peças o laboratório
precisa ter. Esta aula adota a montagem mais simples, com uma VM Linux isolada, sem execução de amostras.

## Passo a passo

1. **Baixe o VirtualBox** em https://www.virtualbox.org/wiki/Downloads e instale.
2. **Baixe o REMnux** (*virtual appliance*, arquivo `.ova`) em
   https://docs.remnux.org/install-distro/get-virtual-appliance. Confira o *hash* do arquivo com o publicado na página.
3. **Importe o REMnux no VirtualBox:** menu *Arquivo → Importar Appliance*, escolha o `.ova` e conclua.
4. **Atualize o REMnux.** Com a VM ligada, abra o terminal e rode:
   ```bash
   remnux install
   ```
   O comando atualiza as ferramentas e o sistema e pode demorar. Se pedir senha, use a indicada na página de download.
5. **Evite compartilhamento** entre a VM e a sua máquina. Nas configurações da VM, deixe desativadas as pastas
   compartilhadas, a área de transferência compartilhada e o arrastar e soltar.
6. **Instale o osslsigncode**, usado para examinar a assinatura digital de executáveis Windows:
   ```bash
   sudo apt install osslsigncode
   ```
7. **Tire um snapshot LIMPO:** com tudo instalado e antes de receber qualquer amostra, *Máquina → Tirar Snapshot*.
   É para esse estado que você volta depois de cada análise.

## Cuidados gerais

- Amostras nunca saem da VM, e a sua máquina pessoal ou corporativa nunca recebe uma amostra.
- Os arquivos `.zip` com amostras usam a senha `infected`. Só extraia dentro da VM.
- Não execute amostras. O curso trabalha com análise estática e com relatórios de *sandbox* públicas.
- Depois de cada sessão, volte ao snapshot limpo.
