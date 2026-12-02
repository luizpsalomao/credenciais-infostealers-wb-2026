# Laboratório para pesquisa *underground* (Whonix)

Roteiro da Aula 02 (Módulo 1, "Laboratório"), para montar ou refazer em casa.

## Para que serve

O laboratório *underground* é a máquina de onde o pesquisador visita fóruns, *marketplaces*, sites de vazamento e
canais onde stealers e logs são vendidos. Na Aula 02 ele só é montado e testado. O uso vem nas aulas seguintes, e a
preocupação central é a OPSEC (ver [etica-opsec.md](../etica-opsec.md)).

Os operadores desses mercados vigiam quem entra, banem contas suspeitas e, às vezes, investigam os pesquisadores de
volta. Um IP da universidade num log de acesso, um navegador com o mesmo perfil do dia a dia ou um nome de usuário
reaproveitado bastam para expor a pessoa e a instituição. Por isso o laboratório *underground* não é o REMnux
reaproveitado com outro nome. É outra máquina, com outro objetivo.

## Whonix ou Tails

Para iniciantes em investigação *underground*, o Whonix é interessante pela arquitetura pré-configurada, pela
persistência e pela facilidade de padronizar laboratórios no VirtualBox. O Tails é mais indicado para sessões pontuais
em que se deseja minimizar vestígios locais.

O Whonix tem duas VMs:
- o **Whonix-Gateway**, que se conecta ao Tor;
- a **Whonix-Workstation**, onde você trabalha e que só sai para a internet através do Gateway.

Assim, mesmo que algo na Workstation tente se conectar direto, não há caminho para a internet fora do Tor.

## Passo a passo

1. **Baixe o Whonix** para VirtualBox em https://www.whonix.org/wiki/VirtualBox. Confira a assinatura ou o *hash*
   conforme as instruções da página.
2. **Importe o Whonix no VirtualBox:** *Arquivo → Importar Appliance*. O pacote cria as duas VMs, Gateway e
   Workstation.
3. **Altere a RAM do Gateway** nas configurações da VM, de acordo com a memória disponível no seu computador.
4. **Ligue primeiro o Gateway e depois a Workstation.** A Workstation depende do Gateway para chegar à rede.
5. **Abra em modo manutenção e instale as atualizações nas duas VMs.**
6. **Selecione *dynamic resolution*** para a tela da VM acompanhar o tamanho da janela.
7. **Teste o Tor:** na Workstation, abra o Tor Browser e confirme que a conexão passa pela rede Tor.
   Acesse https://check.torproject.org. A página deve mostrar *"Congratulations. This browser is configured to use
   Tor."* Se mostrar outra coisa, não navegue e confira se o Gateway está ligado e conectado.

Depois de tudo atualizado e testado, tire um snapshot das duas VMs.

## Regras

- O Whonix não substitui a autorização. Só pesquise ambientes criminosos com requisito formal, autorização e registro
  (ver os princípios em [etica-opsec.md](../etica-opsec.md)).
- Nada de dados pessoais, contas pessoais ou senhas reais dentro da Workstation.
- Não baixe nem execute arquivos de ambientes criminosos.
