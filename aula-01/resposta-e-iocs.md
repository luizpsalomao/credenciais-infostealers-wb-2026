# Resposta a incidentes e indicadores · guia de consulta

Visão geral apresentada na Aula 01. O tratamento específico de credenciais comprometidas é aprofundado na Aula 04.
Referências completas em [referencias/aula-01.md](../referencias/aula-01.md).

## Evento, incidente e crime

- **Evento:** ocorrência observada que pode ter relevância para a segurança.
- **Incidente:** evento adverso, confirmado **ou sob suspeita**, com potencial de impacto e que exige resposta
  (CERT.br; Portaria GSI/PR nº 93/2021). A passagem de evento para incidente é uma **decisão** de triagem, e quem declara
  e com que critério faz parte da preparação.
- **Crime cibernético:** nem todo incidente é crime. Crimes **ciberdependentes** só existem com tecnologia (invasão,
  malware); crimes **ciberhabilitados** são crimes tradicionais com alcance ampliado (fraude eletrônica)
  (McGuire; Dowling, 2013).

Em casos de credencial, o incidente quase sempre começa como suspeita, com um login estranho, um aviso de terceiro, um log
à venda. Esperar a confirmação para agir dá ao atacante o tempo de que ele precisa.

## Fases da resposta (NIST SP 800-61 r2)

| Fase | Em uma frase | Pontos de atenção |
|---|---|---|
| **Preparação** | Ter capacidade de responder antes de precisar | contatos, ferramentas, conscientização, prevenção de malware |
| **Detecção e análise** | Separar evento, alerta e incidente, e entender o que está acontecendo | detecção automatizada (SIEM, IDS, WAF) ou manual (relato de usuário), e os logs são aliados. Credencial exposta é evidência de **exposição**, não prova de acesso indevido |
| **Contenção, erradicação e recuperação** | Parar o dano, remover a causa e voltar à normalidade | ver critérios abaixo |
| **Atividade pós-incidente** | Aprender e melhorar | lições aprendidas, ajustes de controles |

É um **ciclo**, e as lições aprendidas voltam para a preparação.

A revisão 3 do NIST SP 800-61 (2025) reorganiza a resposta em torno das funções do CSF 2.0, mas a lógica das fases continua
útil para o dia a dia.

**Priorização (detecção e análise):**
- impacto funcional, como afeta os serviços;
- impacto sobre a informação, que dados foram ou podem ser atingidos;
- recuperabilidade, o esforço para voltar ao normal.

Uma conta sem privilégios e sem sinal de uso indevido pede um tratamento diferente de uma conta administrativa usada
para consultar dados sensíveis.

**Escolha da estratégia de contenção:** dano possível, necessidade de preservar evidências, disponibilidade do serviço,
tempo de implementação, efetividade e duração.

## Indicadores de comprometimento (IoCs)

Um IoC é um indício, não uma confirmação. Um dado observável sem contexto não é um IoC.

| Indicador | O que representa | Possível uso |
|---|---|---|
| Hash | conteúdo do arquivo | buscar arquivos idênticos com nomes diferentes |
| IP | associação com infraestrutura | analisar conexões de entrada e saída |
| Domínio | nome associado à infraestrutura | correlacionar consultas DNS e acessos |
| Caminho do arquivo | localização do artefato | avaliar o contexto e buscar em outros dispositivos |
| Chave de registro | alteração ligada a comportamento | analisar persistência e buscar em outros dispositivos |

## Pirâmide da Dor

Modelo de [David Bianco (2013)](https://detect-respond.blogspot.com/2013/03/the-pyramid-of-pain.html). Quanto mais
alto o tipo de indicador (de hashes e IPs até ferramentas e TTPs), maior o custo para o adversário quando a defesa o
detecta e reage. Não mede a confiabilidade do indicador.

Identificar um indicador não causa dor nenhuma ao adversário. A dor surge quando a organização usa esse conhecimento
para detectar, interromper ou inviabilizar a atividade. **O objetivo não é só detectar o atacante, é aumentar o custo
da operação dele.**
