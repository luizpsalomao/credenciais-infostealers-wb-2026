# Delimitação conceitual e mapeamento · guia de consulta

Conceitos do Módulo 2 da Aula 01, ou seja, o que é malware, onde o infostealer se encaixa e como mapeá-lo nos modelos de
ataque. Referências completas em [referencias/aula-01.md](../referencias/aula-01.md).

## 1. Malware, o conceito que usamos no curso

| Fonte | Definição (resumo) |
|---|---|
| CERT.br | Programas desenvolvidos para executar **ações danosas e atividades maliciosas** em um computador. |
| NIST SP 800-83 r1 | Programa inserido **de forma encoberta** em outro, para destruir dados ou comprometer confidencialidade, integridade ou disponibilidade. |
| NIST SP 800-12 r1 | Software ou firmware para um **processo não autorizado** com impacto adverso. Cita expressamente o *spyware* como exemplo. |
| GSI/PR (Portaria nº 93/2021) | Código malicioso atenta contra a segurança, e artefato malicioso provoca danos, **obtém informações não autorizadas** ou interrompe sistemas. |

**Síntese:** malware é um programa, ou parte dele, executado **sem autorização** e em geral de forma encoberta, para
**causar dano, interromper sistemas ou obter informações**, comprometendo a confidencialidade, a integridade ou a
disponibilidade. Como "obter informações sem autorização" já está no conceito, spyware e infostealer são malware.

## 2. Categorias clássicas

| Categoria | O que caracteriza |
|---|---|
| **Vírus** | Copia-se para outros programas e precisa de um hospedeiro (um arquivo) e de execução humana. |
| **Worm** | Autorreplica-se e se propaga sozinho pela rede, sem hospedeiro. |
| **Trojan** | Apresenta-se como algo legítimo para ser executado pela vítima. |
| **Spyware** | Monitora as atividades do sistema e coleta informações que podem ser enviadas a terceiros. É legítimo com consentimento e malicioso sem ele. |

Os tipos de spyware vistos em aula são **keylogger** (teclas digitadas, credenciais), **screenlogger** (tela, cliques,
captura visual) e **adware com monitoramento** (hábitos de navegação, anúncios, rastreamento).

As categorias **não são exclusivas**, e um mesmo malware pode se propagar como worm, baixar componentes e roubar
credenciais (Bálik; Jureček; Stamp, 2025). Por isso convém separar a **funcionalidade** da **família**.

**Três caminhos até a credencial:**
- **keylogger:** registra o que se digita;
- **RAT:** dá controle remoto da máquina, em tempo real;
- **infostealer:** entra, coleta o que está guardado e sai.

Na prática, os produtos misturam as categorias. Um anúncio de RAT pode trazer *stealer*, *keylogger* e *reverse proxy*
no mesmo pacote.

## 3. Infostealer é spyware?

Depende da fonte. Cada uma usa um critério diferente.

| Fonte | Classificação documentada | Quem contém quem |
|---|---|---|
| Fortinet (Cyberglossary) | Um dos tipos de spyware. | infostealer ⊂ spyware |
| ESET (glossário) | Spyware malicioso cuja função principal é roubar informações (mas que não tenta espionar o usuário, por exemplo, pela câmera). | infostealer ⊂ spyware |
| ESET (Threat Report T1 2021 e T1 2022) | Categoria guarda-chuva das detecções, que inclui spyware, malware bancário, backdoors e cryptostealers. | spyware ⊂ infostealer |
| F-Secure (2023) | Enquadra-se como trojan, pela forma enganosa de se apresentar. | infostealer ⊂ trojan |
| ASD/ACSC (Austrália) | Definido pela finalidade de roubar informações, sem impor spyware nem trojan. | pela finalidade |

Em vez de escolher um rótulo, o curso descreve o infostealer em **cinco dimensões verificáveis**:

| Dimensão | Delimitação |
|---|---|
| **Tipo de malware** | Onde entra na taxonomia, como spyware, trojan ou categoria própria. As classificações não são excludentes. |
| **Objeto** | Credenciais e senhas, cookies, tokens e sessão, dados financeiros e de preenchimento automático, carteiras de criptomoedas, credenciais de VPN, FTP e aplicativos, documentos, chaves e segredos, além de dados de reconhecimento do sistema. |
| **Modo de obtenção** | Leitura de arquivos e bases locais, repositórios de credenciais, dados de navegadores, conteúdo protegido por criptografia, captura de teclas ou de tela. |
| **Finalidade operacional** | Obter, consolidar e transferir as informações ao operador, em logs, arquivos ou outros formatos. |
| **Finalidade criminosa** | Monetização por fraude, roubo de identidade, tomada de contas, revenda de credenciais, acesso inicial, espionagem, ransomware e extorsão. |

## 4. Mapeamento, onde o infostealer entra no ataque

### Lockheed Martin Cyber Kill Chain

| Fase | Nome | O que acontece |
|---|---|---|
| 1 | Reconnaissance | Coleta de e-mails, dados de conferências etc. |
| 2 | Weaponization | Exploit e backdoor acoplados num payload entregável |
| 3 | Delivery | Entrega por e-mail, web, USB etc. |
| 4 | Exploitation | Exploração de uma vulnerabilidade para executar código |
| 5 | Installation | Instalação do malware no ativo |
| 6 | Command & Control (C2) | Canal para manipular a vítima remotamente |
| 7 | Actions on Objectives | Com acesso "hands on keyboard", o invasor cumpre o objetivo |

**Onde o infostealer entra:**
- **Delivery e Installation:** em geral, a própria vítima executa o arquivo (crack, instalador falso, anúncio, e-mail);
- **Command & Control e Actions on Objectives:** o stealer coleta e envia os dados ao operador em minutos;
- **depois:** o log vendido vira o acesso inicial de outra cadeia, a do ransomware.

Fonte: [Lockheed Martin, Cyber Kill Chain](https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html).

### MITRE ATT&CK

Na [matriz Enterprise](https://attack.mitre.org/matrices/enterprise/), o roubo de credenciais fica na tática
[Credential Access (TA0006)](https://attack.mitre.org/tactics/TA0006/). As técnicas citadas em aula:

| ID | Técnica | Link |
|---|---|---|
| T1555 | Credentials from Password Stores | https://attack.mitre.org/techniques/T1555/ |
| T1555.003 | Credentials from Web Browsers | https://attack.mitre.org/techniques/T1555/003/ |
| T1539 | Steal Web Session Cookie | https://attack.mitre.org/techniques/T1539/ |
| T1005 | Data from Local System (tática Collection) | https://attack.mitre.org/techniques/T1005/ |

**Como consultar:** abra o link da técnica e role até **Procedure Examples**. A tabela lista os malwares e grupos
documentados usando aquela técnica, cada um com a fonte.
