# Atividade: hipótese de acesso inicial em um caso de ransomware

Atividade da Aula 01 (Módulo 1, "Causando impacto"), para refazer em casa.

**Objetivo:** a partir de fontes públicas, avaliar se o uso de **credencial válida** é uma hipótese plausível para o
acesso inicial de um grupo de ransomware.

**Ferramentas:** [ransomware.live](https://www.ransomware.live/) e [MITRE ATT&CK](https://attack.mitre.org/).

**Tempo:** cerca de 15 minutos.

## Passo a passo

**Parte 1: ransomware.live**

1. Acesse https://www.ransomware.live/.
2. Na busca do site, pesquise por `gentlemen` e abra a página do grupo **The Gentlemen**.
3. Veja as ferramentas e TTPs listadas para o grupo. Existe ferramenta de *credential access* (acesso a credenciais)
   relevante para o nosso contexto?
4. Na lista de vítimas do grupo, abra a página da **AnMed**. Procure o bloco **"Infostealer activity detected by
   Hudson Rock"** e anote quantos usuários, funcionários e credenciais de terceiros aparecem comprometidos.
5. Veja também a página geral de [Infostealer intelligence](https://www.ransomware.live/infostealer): em quantos
   grupos a maioria das vítimas tinha dados de infostealer antes do ataque?

**Parte 2: MITRE ATT&CK**

6. Acesse a página do grupo: https://attack.mitre.org/groups/G1058/ (ou pesquise `Gentlemen` na caixa **Search** do
   site). O ransomware do grupo tem página própria: https://attack.mitre.org/software/S9051/.
7. Na tabela **Techniques Used**, existe alguma técnica da tática *Credential Access* (TA0006)? E alguma ligada a
   acesso inicial (*Initial Access*, como T1078 Valid Accounts)?

**Parte 3: conclusão**

8. Você consideraria plausível a hipótese de uso de credencial válida para o acesso inicial? Qual seria o vetor de
   acesso inicial?

## O que anotar

- Para cada achado: **fonte, data de acesso e o trecho** que sustenta a afirmação.
- A avaliação de cada fonte no sistema Admiralty (ver [metodos-cti.md](metodos-cti.md)).
- A conclusão em linguagem de estimativa ("é provável que...", "não há evidência suficiente para..."), com o grau de
  confiança.
- Hipóteses alternativas de acesso inicial (exploração de vulnerabilidade, phishing, acesso comprado) e o que faria
  cada uma ganhar ou perder força.
- Atenção: no bloco da Hudson Rock, **users** e **employees** não são a mesma coisa. *Users* tende a ser quem usa os
  serviços da organização (clientes, pacientes); *employees*, os funcionários. Pense em qual dos dois pesaria para o
  acesso inicial à rede.
- Atenção: a **ausência** de uma técnica no ATT&CK não prova que ela não foi usada. Só mostra que não foi documentada
  nas fontes que o MITRE reuniu.

## Regras

- Só consulta passiva a sites públicos de pesquisa. Não acesse sites de vazamento (.onion), fóruns ou mercados
  criminosos.
- Não baixe dados de vítimas.
