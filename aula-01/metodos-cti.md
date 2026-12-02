# Métodos de CTI · guia de consulta

Ferramentas de análise apresentadas na Aula 01 e usadas em todo o curso. Referências completas em
[referencias/aula-01.md](../referencias/aula-01.md).

## 1. Do dado à inteligência

| | Exemplo |
|---|---|
| **Dado** | `89.36.78[.]75` |
| **Informação** | Esse IP é de uma VPN e acessou a conta de um engenheiro às 2h da manhã. |
| **Inteligência** | Revogue as sessões dessa conta agora e procure o mesmo IP no login das outras contas. |

Inteligência é conhecimento produzido para **apoiar uma decisão em condições de incerteza**. Um bom produto de
inteligência é:
- **verdadeiro:** sustentado por evidências, e explícito quando a conclusão é probabilística;
- **oportuno:** chega enquanto ainda dá para usar;
- **útil:** responde à decisão de quem o recebe;
- **rastreável:** dá para reconstruir o caminho das fontes até a conclusão.

Fontes · Joint Publication 2-0 (EUA, 2013) e Doutrina da Atividade de Inteligência (ABIN, 2023).

## 2. Ciclo de inteligência

| Etapa | Pergunta | Exemplo (credenciais corporativas aparecendo em logs de infostealer) |
|---|---|---|
| **Requisito** | O que precisamos descobrir? | Quais dessas credenciais podem levar a um comprometimento? |
| **Coleta** | Onde estão as evidências? | Externas, como plataformas de CTI e relatórios, e internas, como logs de autenticação e inventário de ativos. |
| **Processamento** | Como deixar os dados utilizáveis? | Padronizar formatos, remover duplicados, separar o que se relaciona com a pergunta. |
| **Análise** | O que os dados significam? | Comparar hipóteses, buscar explicações alternativas, avaliar a confiabilidade das evidências. |
| **Disseminação** | Quem precisa saber, e quando? | Entregar a quem decide enquanto a decisão ainda é possível. |
| **Avaliação** | Foi útil? | Verificar se orientou a decisão e que novas perguntas surgiram. |

A coleta segue o requisito, nunca o contrário.

## 3. Níveis de inteligência

O nível é definido pela **pergunta e pelo destinatário**, não pela complexidade técnica. A trilha abaixo usa
documentos públicos sobre o mesmo ator (Volt Typhoon) para mostrar os quatro níveis.

| Nível | Pergunta | Destinatário | Exemplo para ler |
|---|---|---|---|
| **Estratégica** | Quais ameaças devem orientar nossas prioridades? | alta gestão | [M-Trends 2026 (Mandiant)](https://cloud.google.com/security/resources/m-trends) |
| **Operacional** | Há uma campanha específica que exige mobilização? | gestores de segurança | [CISA AA23-144A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-144a) |
| **Tática** | Como o adversário atua (TTPs)? | defesa, *threat hunting* | [CISA AA24-038A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-038a) |
| **Técnica** | Quais artefatos e indicadores (IoCs)? | SOC | [CISA AR24-038A](https://www.cisa.gov/news-events/analysis-reports/ar24-038a) |

## 4. Fontes e ambientes de coleta

- **OSINT:** fontes públicas ou comercialmente disponíveis. Estar acessível não basta, porque base vazada e log de
  infostealer não viram OSINT por estarem na internet.
- **HUMINT:** fontes humanas. No CTI corporativo, aparece na troca entre CSIRTs e pares de confiança.
- **VHUMINT:** inteligência humana em ambientes virtuais, com interação direta. Exige autorização e protocolo e **não é
  praticada no curso**.
- **DARKINT:** termo de mercado para coleta em ambientes clandestinos.

## 5. Avaliação de fontes pelo sistema Admiralty

Dois eixos, avaliados **separadamente**, quem informa e o que é informado. Uma fonte confiável pode trazer uma
informação falsa, e uma fonte desconhecida pode trazer uma informação verdadeira.

| Confiabilidade da fonte | Critério |
|---|---|
| **A** Completamente confiável | Fonte autenticada ou com histórico impecável |
| **B** Geralmente confiável | Histórico predominantemente correto, com poucas ressalvas |
| **C** Razoavelmente confiável | Histórico misto, maioria das informações válida |
| **D** Geralmente não confiável | Acerta apenas ocasionalmente |
| **E** Não confiável | Histórico de inconsistências recorrentes |
| **F** Não é possível avaliar | Sem elementos para julgar |

| Credibilidade da informação | Critério |
|---|---|
| **1** Confirmada | Corroborada por fontes independentes |
| **2** Provavelmente verdadeira | Consistente, mas sem confirmação completa |
| **3** Possivelmente verdadeira | Plausível, sem evidência suficiente |
| **4** Duvidosa | Há indícios de contradição |
| **5** Improvável | Incompatível com fatos conhecidos |
| **6** Não é possível avaliar | Não há como verificar |

Exemplo de notação: **B2** = fonte geralmente confiável, informação provavelmente verdadeira.

**Regras de uso:**
- as categorias são padronizadas, mas cada organização precisa definir **critérios** para aplicá-las (histórico,
  autenticidade, competência, consistência) e registrá-los;
- **independência:** duas matérias que repetem o mesmo relatório são uma fonte só. Antes de marcar "1", confira se as
  fontes chegaram à informação por caminhos próprios.

Fontes · [Hanson, 2015](https://ijlter.org/index.php/ijlter/article/view/494),
[CERT-EU, Cyber Threat Intelligence Framework, 2026](https://cert.europa.eu/publications/threat-intelligence/cyber-threat-intelligence-framework/).

**Na prática (CERT-EU, 2026):** a tabela de credibilidade × confiabilidade do CERT-EU só aceita como suficiente
("Yes") as combinações **A1, A2, B1 e B2**. Todas as outras pedem mais apuração.

**Duas aparições não são duas confirmações.** Exemplos vistos em aula:
- o mesmo coletor e o mesmo canal publicando dois arquivos, e o segundo pode ser só uma recompilação do primeiro;
- o mesmo log indexado duas vezes numa plataforma (mesmo Hardware ID, mesma máquina, mesmo usuário e mesmo horário de
  indexação), que é **um** evento, não dois.

## 6. Exemplo para refazer, do dado ao produto técnico

Parte de um dado solto, `erorblackday`, e chega a um produto de inteligência técnica. Só consulta passiva:
**não acesse o domínio**.

1. Consulte o domínio no VirusTotal, em https://www.virustotal.com/gui/domain/erorblackday.xyz. Anote quantos
   fornecedores o marcam como malicioso e com quais rótulos. Rótulos genéricos (phishing, malicious, malware) ainda
   não dizem o que o domínio é.
2. Busque no Google o mesmo domínio do passo 1, **entre aspas**. Procure relatórios de empresas de segurança e
   rastreadores de C2. Em aula, apareceram a Silent Push (set. 2023, IOCs de C2 do **Lumma Stealer**) e o ViriBack
   C2 Tracker (painel do Lumma em `erorblackday[.]xyz/login`, 29/09/2023).
3. Avalie cada fonte (Admiralty) e registre fonte, data de acesso e trecho.
4. Monte a ficha:

| Campo | Resultado da aula |
|---|---|
| Tipo | Domínio |
| Ameaça associada | Lumma Stealer |
| Função avaliada | C2 |
| Observação pública | 28/09/2023 |
| Confiança | Alta (associação histórica) |
| Recomendação | Consultar telemetria DNS/proxy e avaliar bloqueio |

O indicador sozinho é dado. Indicador, contexto e **ação recomendada** formam o produto de inteligência técnica.
