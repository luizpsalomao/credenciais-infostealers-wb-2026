# Glossário

Termos do curso em ordem alfabética, com a aula em que aparecem pela primeira vez. As definições são resumos
didáticos, e quando há definição oficial, a fonte vem indicada e a referência completa está em [referencias](referencias/).
Termos novos entram a cada aula.

| Termo | Definição | Aula |
|---|---|---|
| **Admiralty Code (sistema Admiralty)** | Sistema de avaliação que separa dois eixos: a **confiabilidade da fonte** (A a F, pelo histórico de quem informa) e a **credibilidade da informação** (1 a 6, pela confirmação independente e pela coerência com outras evidências). Criado para a inteligência naval britânica e adotado por agências de inteligência e equipes de CTI (Hanson, 2015). | 01 |
| **AiTM (adversary-in-the-middle)** | Técnica de phishing em que um servidor intermediário fica entre a vítima e o serviço legítimo, repassando o login em tempo real. Captura a senha e o cookie de sessão gerado depois do MFA, o que permite usar a conta mesmo após a troca de senha, se as sessões não forem revogadas (Microsoft, Tycoon2FA, 2026). | 01 |
| **Arbitration (arbitragem)** | Procedimento dos fóruns criminosos para resolver disputas: a suposta vítima abre um tópico com a acusação e as provas, o acusado responde e um moderador decide. A punição típica é o banimento. | 02 |
| **Assinatura de código (Authenticode)** | Assinatura digital que liga um executável a um certificado. Garante integridade e o vínculo com a chave privada, não que o arquivo seja seguro: certificados são roubados ou obtidos com fraude. O que identifica o certificado é o número de série com o emissor, não o nome do titular. | 03 |
| **Atividades rotineiras (teoria das)** | Teoria de Cohen e Felson (1979): o crime acontece quando convergem, no tempo e no espaço, um ofensor motivado, um alvo adequado e a ausência de um guardião capaz. | 02 |
| **Baseline (linha de base)** | Medição de um indicador num período anterior à intervenção, longa o bastante para mostrar a variação normal. Sem ela, não dá para dizer se uma queda depois da operação é efeito da operação ou oscilação de sempre. | 02 |
| **Botnet** | Rede de computadores infectados controlados remotamente por um operador por meio de um servidor de comando e controle (C2). | 02 |
| **Bulletproof hosting** | Hospedagem que ignora denúncias de abuso, pedidos da polícia e notificações. | 02 |
| **C2 (comando e controle)** | Infraestrutura usada pelo operador para mandar ordens ao malware e, no caso dos infostealers, para receber os dados capturados (servidor de coleta). | 02 |
| **CaaS (Cybercrime-as-a-Service)** | Modelo de negócio em que ferramentas, infraestrutura e capacidades criminosas são vendidas ou alugadas como serviço. Não é um tipo de crime, e sim uma forma de organizar o mercado: especialização, comercialização, modularidade, acessibilidade e interdependência. Inclui MaaS, RaaS, PhaaS, DDoS sob encomenda, venda de acesso inicial e hospedagem *bulletproof*. | 01 |
| **Chokepoint (ponto de estrangulamento)** | Elo da cadeia criminosa que é compartilhado por muitas operações, difícil de substituir, ao alcance (jurisdição ou empresa que coopera) e que guarda informação sobre os clientes. | 02 |
| **Ciclo de inteligência** | Processo contínuo de produção de inteligência: requisito (o que precisamos saber), coleta, processamento, análise, disseminação e avaliação. Começa sempre por uma necessidade de decisão (JP 2-0, 2013; ABIN, 2023). | 01 |
| **Clearsign** | Modo de assinatura PGP (`gpg --clearsign`) que mantém o texto legível e acrescenta um bloco de assinatura no fim. É o formato usado em comunicados e *canaries* de fóruns. | 02 |
| **ClickFix** | Isca em que uma página falsa ("confirme que é humano") copia um comando para a área de transferência e instrui a vítima a abri-lo no terminal. Quem executa o malware é a própria vítima. Variantes: Win+R, Win+X (Terminal), FileFix e macOS. | 03 |
| **Combolist** | Lista de pares usuário e senha (ou e-mail e senha), em geral montada a partir de vazamentos e logs, usada em *credential stuffing*. | 02 |
| **Confiabilidade da fonte** | Eixo do sistema Admiralty que avalia quem informa, pelo histórico de acertos: de A (completamente confiável) a E (não confiável), e F quando não há como avaliar. | 01 |
| **Cookie de sessão** | Dado que o site grava no navegador depois do login para reconhecer o usuário nas próximas requisições. Quem o copia pode entrar na conta sem senha e sem MFA enquanto a sessão estiver válida. É um dos principais alvos dos infostealers. | 01 |
| **Credential stuffing** | Ataque que testa em massa pares de usuário e senha vazados em outros serviços, aproveitando a reutilização de senhas. | 02 |
| **Credibilidade da informação** | Eixo do sistema Admiralty que avalia o conteúdo: de 1 (confirmada por fontes independentes) a 5 (improvável), e 6 quando não há como avaliar. | 01 |
| **Crime cibernético impróprio (ciberhabilitado)** | Crime tradicional cuja escala ou alcance cresce com o uso da tecnologia, como a fraude eletrônica. Pode existir sem computador, mas a tecnologia multiplica o alcance (McGuire; Dowling, 2013). | 01 |
| **Crime cibernético próprio (ciberdependente)** | Crime que só pode ser cometido com computadores, redes ou outras tecnologias da informação, como invasão e disseminação de malware (McGuire; Dowling, 2013). | 01 |
| **CTI (Cyber Threat Intelligence)** | Inteligência de ameaças cibernéticas: coletar, processar e analisar informações sobre ameaças, seus atores, capacidades, intenções e comportamentos, para produzir conhecimento acionável que oriente decisões de prevenção, detecção e resposta. | 01 |
| **Cyber Kill Chain** | Modelo da Lockheed Martin que divide uma intrusão em sete fases: reconhecimento, armamento (*weaponization*), entrega, exploração, instalação, comando e controle e ações no objetivo. Interromper qualquer fase quebra a cadeia. | 01 |
| **Dark web** | Serviços que só se acessam com software específico, como a rede Tor. Define-se pela tecnologia, não pela indexação, e não é sinônimo de crime. | 02 |
| **DARKINT** | Termo de mercado para a coleta e análise de informações de ambientes clandestinos, especialmente a dark web, como fóruns e mercados criminosos. | 01 |
| **Dead drop** | Recado deixado num lugar público (perfil do Telegram, da Steam, artigo, blockchain) com o endereço do servidor do criminoso. O malware lê o recado; se o servidor cair, basta trocar o recado. | 03 |
| **Deep web** | Parte da web não indexada por buscadores: páginas atrás de login, bancos de dados, áreas internas. Distingue-se da *surface web* pela indexação, não pela tecnologia. | 02 |
| **Deslocamento (displacement)** | Mudança no roteiro do crime causada por uma intervenção: o crime muda de lugar, momento, alvo, método, tipo ou autor, em vez de acabar (Hutchings; Holt, 2017). | 02 |
| **Entropia** | Medida, de 0 a 8, de quão aleatórios são os bytes de um arquivo. Texto e código ficam entre 4 e 6; dados comprimidos ou criptografados, perto de 8. Seção de código acima de 7,2 e quase sem strings sugere empacotamento. | 03 |
| **Escolha racional (teoria da)** | Teoria segundo a qual o criminoso decide pesando esforço, risco e recompensa. Base das alavancas da desarticulação: aumentar o esforço e o risco percebido, reduzir o benefício. | 02 |
| **Escrow** | Depósito de garantia: um terceiro de confiança segura o dinheiro até a entrega ser confirmada. Nos fóruns de língua russa, quem faz esse papel é o *guarantor*. | 02 |
| **Evento (de segurança)** | Ocorrência observada em um sistema, rede ou serviço que pode ter relevância para a segurança, sem que isso signifique, por si só, um incidente. | 01 |
| **Exit node** | Último *relay* de um circuito Tor, por onde o tráfego sai para a internet comum. | 02 |
| **Exit scam** | Golpe de saída: o vendedor ou o administrador de um mercado some com o dinheiro dos clientes. | 02 |
| **Fingerprint (de chave PGP)** | Sequência de 40 caracteres hexadecimais que identifica uma chave PGP. É o que se compara para saber se duas chaves são a mesma. | 02 |
| **Fingerprinting (de navegador)** | Identificação de um usuário pelas características do navegador e do sistema (fontes, resolução, extensões, fuso horário), mesmo sem *cookies* e com IP trocado. | 02 |
| **Fonte independente** | Fonte que chegou à informação por um caminho próprio. Duas matérias que repetem o mesmo relatório não são duas fontes: são uma fonte replicada. A confirmação no sistema Admiralty exige independência real. | 01 |
| **Form grabbing** | Captura dos dados de um formulário web (usuário, senha, cartão) no momento do envio, dentro do navegador da vítima. Popularizada por trojans bancários como o Zeus; funciona mesmo com teclado virtual ou preenchimento automático. | 01 |
| **Guarantor** | Nome dado, nos fóruns de língua russa, ao terceiro de confiança que faz o *escrow* das transações. | 02 |
| **Hash** | Impressão digital de um arquivo, calculada a partir de todos os seus bytes (SHA-256, MD5). Mudar um único byte muda o hash por completo; hash igual significa o mesmo arquivo. | 03 |
| **HUMINT** | Inteligência de fontes humanas. Na doutrina tradicional, envolve métodos próprios de obtenção com pessoas; no CTI corporativo, aparece na colaboração entre CSIRTs e pares de confiança. | 01 |
| **Incidente cibernético** | Evento adverso, confirmado ou sob suspeita, relacionado à segurança de sistemas ou redes (CERT.br). O GSI o define como ocorrência que pode comprometer, real ou potencialmente, a disponibilidade, a integridade, a confidencialidade ou a autenticidade da informação (Portaria GSI/PR nº 93/2021). Em resumo: evento com potencial de impacto que exige resposta. | 01 |
| **Infostealer** | Malware feito para capturar senhas, cookies, tokens e outros dados do dispositivo infectado e enviá-los ao operador; hoje vendido principalmente no modelo MaaS. Definição de trabalho do curso, aprofundada na Aula 01, Módulo 2. | 01 |
| **Infrastructure laundering** | Uso de provedores legítimos de nuvem e hospedagem, por meio de contas de fachada e revendas, para esconder infraestrutura criminosa atrás de IPs de empresas conhecidas (Silent Push). | 02 |
| **Inteligência** | Atividade de produção de conhecimento para apoiar decisões em condições de incerteza. O produto deve ser verdadeiro (sustentado por evidências), oportuno, útil e rastreável (JP 2-0, 2013; ABIN, 2023). | 01 |
| **Inteligência estratégica** | Nível que responde quais ameaças devem orientar as prioridades da organização. Destinatário típico: alta gestão. | 01 |
| **Inteligência operacional** | Nível que trata de campanhas ou ataques específicos e iminentes e do que exige mobilização. Destinatário típico: gestores de segurança. | 01 |
| **Inteligência tática** | Nível que descreve como o adversário atua (táticas, técnicas e procedimentos, TTPs). Destinatário típico: equipes de defesa e *threat hunting*. | 01 |
| **Inteligência técnica** | Nível dos artefatos e indicadores associados ao adversário (IoCs), prontos para uso em ferramentas. Destinatário típico: SOC. | 01 |
| **IoC (indicador de comprometimento)** | Artefato técnico ou elemento observável (hash, IP, domínio, caminho de arquivo, chave de registro) que sugere que um ataque está prestes a acontecer, está em andamento ou já ocorreu. É um indício, não uma confirmação (NIST). | 01 |
| **Keylogger** | Programa que registra as teclas digitadas. Foi uma das primeiras técnicas de roubo de senhas e segue presente em spywares, trojans bancários e RATs. | 01 |
| **Keyring (chaveiro)** | Conjunto de chaves PGP guardado pelo gpg. Com `--homedir`, cria-se um chaveiro separado para não misturar chaves de terceiros com as próprias. | 02 |
| **Kill switch** | Recurso da VPN que bloqueia toda a conexão se o túnel cair, para o tráfego não sair pela rede comum. | 02 |
| **Loader** | Programa cujo papel é baixar e instalar o malware seguinte. Muitas vezes é vendido como serviço, e o cliente escolhe o que instalar. | 03 |
| **MaaS (Malware-as-a-Service)** | Venda ou aluguel de malware como serviço, em geral por assinatura: o cliente recebe o executável e um painel, e o fornecedor mantém, atualiza e dá suporte. É o modelo dominante dos infostealers. | 01 |
| **Malware** | Programa ou parte de programa criado para executar ações não autorizadas que afetam a confidencialidade, a integridade ou a disponibilidade de um sistema ou de seus dados (CERT.br; NIST SP 800-83 r1; NIST SP 800-12 r1; GSI). | 01 |
| **Market for lemons** | Teoria de Akerlof (1970): quando o comprador não consegue avaliar a qualidade do que compra, os bons vendedores saem e o preço cai (seleção adversa). Minar a confiança empurra mercados criminosos para essa situação. | 02 |
| **MFA (autenticação multifator)** | Login que exige mais de um fator (algo que se sabe, se tem ou se é). Protege a senha roubada, mas não protege uma sessão já autenticada que tenha sido roubada (ver *cookie de sessão* e *AiTM*). | 01 |
| **Mirror** | Cópia do mesmo serviço acessível por outro endereço. Na dark web, pode representar conveniência, resiliência ou golpe. | 02 |
| **MITRE ATT&CK** | Base pública do MITRE que cataloga táticas e técnicas de adversários a partir de casos reais, com ID para cada técnica (ex.: T1555, credenciais armazenadas; T1539, roubo de cookie de sessão). É a referência comum para descrever TTPs. | 01 |
| **Onion routing** | Técnica do Tor: o tráfego passa por um circuito de três *relays*, e cada um conhece só o anterior e o seguinte. Ninguém no caminho sabe, ao mesmo tempo, quem é o usuário e com quem ele fala. | 02 |
| **Onion service (site .onion)** | Serviço acessível só pela rede Tor, com endereço derivado de uma chave criptográfica. Quem tem a chave privada pode subir o serviço em outro servidor. | 02 |
| **OPSEC (operations security)** | Processo sistemático de identificação e proteção de informações críticas, mediante a análise de ameaças, vulnerabilidades e riscos, para impedir que adversários obtenham ou correlacionem informações capazes de revelar atividades, capacidades ou intenções de uma operação (NIST). Cinco passos: informações críticas, ameaças, vulnerabilidades, riscos e contramedidas. | 02 |
| **OSINT** | Inteligência de fontes abertas: derivada de informações públicas ou comercialmente disponíveis. Estar acessível na internet não basta: dados vazados e logs de infostealers não são OSINT só por estarem disponíveis. | 01 |
| **Packer (empacotador)** | Ferramenta que comprime ou cifra o executável e o desempacota na memória. Usada por software legítimo e, muito, por malware para esconder o código. | 03 |
| **PGP (Pretty Good Privacy)** | Tecnologia de criptografia que usa um par de chaves (pública e privada), assinaturas digitais e *hashes* para garantir confidencialidade, integridade e origem das mensagens. Uma assinatura válida prova o controle da chave privada, não a identidade real de quem a usa. | 02 |
| **PhaaS (Phishing-as-a-Service)** | Kits e plataformas de phishing vendidos como serviço, com modelos de página, hospedagem, redirecionamento e painel de vítimas. Exemplo: Tycoon2FA. | 01 |
| **Pirâmide da Dor** | Modelo de David Bianco (2013) que ordena os tipos de indicador pelo custo que impõe ao adversário quando a defesa os detecta e reage: de hashes (trivial de trocar) até TTPs (difícil de mudar). Não mede a confiabilidade do indicador. | 01 |
| **Prevenção situacional do crime** | Abordagem que evita o crime modificando o ambiente e as circunstâncias que o facilitam. Cornish e Clarke (2003) organizaram 25 técnicas em cinco grupos. | 02 |
| **PSYOP (operação psicológica)** | Ação deliberada e planejada que usa informações e mensagens para modificar percepções, atitudes ou comportamentos de um público específico. Exige finalidade, planejamento, público-alvo, contexto institucional e relação com objetivos operacionais. | 02 |
| **RaaS (Ransomware-as-a-Service)** | Modelo em que o desenvolvedor do ransomware fornece o malware e a infraestrutura a afiliados, que fazem as invasões e dividem o resgate. | 01 |
| **RAT (Remote Access Trojan)** | Trojan que dá ao operador controle remoto do dispositivo. Muitos RATs também roubam credenciais, o que borra a fronteira com os infostealers. | 01 |
| **Registry e registrar** | O *registry* (operador de registro) administra um TLD, como o NIC.br para o `.br`. O *registrar* (registrador) é a empresa credenciada que vende o registro do domínio. Com ordem judicial, o registro pode ser suspenso ou redirecionado. | 02 |
| **Relay** | Servidor voluntário da rede Tor que repassa o tráfego dos circuitos. | 02 |
| **REMnux** | Distribuição Linux para análise de malware, com as ferramentas já instaladas. No curso, é o laboratório de análise. | 02 |
| **Resposta a incidentes** | Conjunto coordenado de atividades para identificar, investigar, conter, erradicar e recuperar os efeitos de um incidente, preservando evidências e melhorando a defesa. Fases no NIST SP 800-61 r2: preparação; detecção e análise; contenção, erradicação e recuperação; pós-incidente. | 01 |
| **Screenlogger** | Spyware que captura a tela, os cliques e outras informações visuais. Contorna teclados virtuais, que o keylogger não pega. | 01 |
| **Seleção adversa** | Situação em que a falta de informação sobre a qualidade expulsa os bons vendedores do mercado (ver *market for lemons*). | 02 |
| **SEO poisoning** | Técnica de levar páginas maliciosas (cracks, instaladores falsos) ao topo dos resultados de busca. | 03 |
| **Sinkhole (sinkholing)** | Técnica de defesa que redireciona as comunicações destinadas a uma infraestrutura maliciosa para um destino controlado por uma entidade defensiva, que recebe as conexões ou as interrompe. | 02 |
| **Slander** | Tática que difama vendedores com avaliações falsas para semear desconfiança no mercado. | 02 |
| **Snapshot** | Retrato do estado de uma máquina virtual, ao qual se pode voltar a qualquer momento. No laboratório, tira-se um snapshot limpo antes de receber qualquer amostra. | 02 |
| **Spyware** | Programa que monitora as atividades de um sistema e coleta informações que podem ser enviadas a terceiros. Pode ser legítimo, com consentimento, ou malicioso, quando age sem conhecimento da vítima. | 01 |
| **Stealer log** | Pacote de dados exfiltrado de uma máquina infectada por infostealer: senhas, cookies, tokens, autopreenchimento, dados do sistema e, às vezes, carteiras e arquivos. É o produto vendido nos mercados de logs (Aula 03). | 01 |
| **Surface web** | Parte da web indexada pelos buscadores. | 02 |
| **Sybil** | Tática que cria muitas identidades falsas para inflar transações e calotes e minar a confiança num mercado. | 02 |
| **Takedown** | Derrubada de infraestrutura criminosa (domínios, servidores, contas), em geral com ordem judicial ou pela ação de provedores. | 02 |
| **Threat modeling (modelagem de ameaças)** | Determinar o que precisa ser protegido e quais são as ameaças, as vulnerabilidades e os riscos, para escolher contramedidas proporcionais. | 02 |
| **TLP (Traffic Light Protocol)** | Padrão do FIRST que define com quem uma informação pode ser compartilhada: TLP:RED, TLP:AMBER (e AMBER+STRICT), TLP:GREEN e TLP:CLEAR. No curso, nada acima de TLP:GREEN. | 01 |
| **Tor** | Rede de anonimização baseada em *onion routing*, acessada pelo Tor Browser. É a dark web mais acessada. | 02 |
| **Traffer** | Membro das equipes que distribuem malware, recrutadas por operadores em fóruns. | 02 |
| **Traffic correlation attack** | Ataque que compara o tráfego que entra e o que sai da rede Tor para ligar as duas pontas da conexão. Mostra que o Tor não é completamente anônimo. | 02 |
| **Trojan (cavalo de Troia)** | Malware que se apresenta como algo legítimo ou útil para ser executado pela vítima. Não se replica sozinho. | 01 |
| **TTP (táticas, técnicas e procedimentos)** | Descrição de como um adversário atua, do objetivo (tática) ao modo concreto de execução (procedimento). Catalogadas no MITRE ATT&CK. | 01 |
| **ULP (URL:login:password)** | Formato de lista de credenciais em que cada linha traz o endereço do serviço, o usuário e a senha, em geral extraídos de stealer logs e recompilados. Por ser recompilado, o mesmo dado pode reaparecer em várias listas. | 01 |
| **Vanity onion address** | Endereço `.onion` gerado para começar com um prefixo escolhido, como o nome do serviço. | 02 |
| **VHUMINT** | Inteligência humana conduzida em ambientes virtuais (fóruns, aplicativos de mensagens, redes sociais), com interação direta com pessoas. Exige autorização e protocolo; não é praticada no curso. | 01 |
| **Vírus** | Malware que infecta outros programas ou arquivos, inserindo cópias de si mesmo, e depende de execução humana para se espalhar. A infecção de outro programa é o que o distingue das demais categorias (Cohen, 1987). | 01 |
| **Warrant canary** | Aviso publicado periodicamente, em geral assinado com PGP, para dizer que o serviço segue sob controle de quem o assina. Se deixa de ser atualizado ou muda de assinatura, a comunidade entende que algo aconteceu. | 02 |
| **Whonix** | Sistema com duas máquinas virtuais: o *Gateway*, que se conecta ao Tor, e a *Workstation*, que só sai para a internet pelo *Gateway*. No curso, é o laboratório opcional de pesquisa *underground*. | 02 |
| **Worm** | Malware que se replica e se propaga sozinho entre computadores, em geral explorando vulnerabilidades de rede, sem precisar infectar outro programa. Exemplo histórico: Morris Worm (1988). | 01 |
