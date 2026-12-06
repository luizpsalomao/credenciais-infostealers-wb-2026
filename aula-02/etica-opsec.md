# Ética, limites e OPSEC

Guia de consulta da Aula 02 (Módulo 1, "Ética, limites e OPSEC").

## Ética de pesquisa em ambientes *underground*

Pesquisar ambientes criminosos não é o mesmo que visitar um site qualquer. Cada passo a mais na direção do ambiente,
de ler um relatório público até interagir com criminosos, aumenta o risco para o pesquisador, para a instituição e
para terceiros. E existe um degrau que não se sobe, porque **comprar dados roubados financia o crime**, porque o dinheiro do
pesquisador paga o próximo *build* e o próximo *crypter*.

### Os oito princípios

1. **Requisito:** existe uma pergunta de inteligência formal, feita por alguém com legitimidade para fazê-la?
2. **Necessidade:** a resposta não poderia ser obtida num degrau mais baixo? Se um relatório público de CTI responde
   à pergunta, não há por que entrar no fórum.
3. **Proporcionalidade:** o risco, para o pesquisador, para a organização e para terceiros, é proporcional ao valor
   esperado da resposta?
4. **Minimização:** coleta-se só o necessário? Há pesquisadores que coletam apenas texto, sem baixar anexos,
   justamente por causa do risco de malware.
5. **Dados de vítima:** vazamentos e logs estão cheios de dados pessoais de pessoas que nunca consentiram em ser
   estudadas. Descarte tudo o que não for necessário.
6. **Não induzir:** o pesquisador não pode provocar o crime que observa, encomendando, incentivando ou "testando" um
   vendedor.
7. **Não financiar:** nenhum pagamento a criminoso.
8. **Registro e supervisão:** alguém autorizou, alguém sabe, e tudo fica registrado.

## Segurança do pesquisador, a OPSEC

**OPSEC** (*operations security*) é o processo sistemático de identificação e proteção de informações críticas,
mediante a análise de ameaças, vulnerabilidades e riscos, para impedir que adversários obtenham ou correlacionem
informações capazes de revelar atividades, capacidades ou intenções de uma operação (NIST, CSRC Glossary).

### Os cinco passos da OPSEC

Os passos abaixo seguem o guia de OPSEC da CISA.

1. **Identificação de informações críticas:** quais informações, se expostas a terceiros, poderiam colocar em risco o
   pesquisador, sua instituição ou a investigação? Por exemplo, IP institucional, *fingerprint* do navegador, nome de
   usuário, e-mail corporativo.
2. **Análise de ameaças:** quem poderia ter interesse em obter essas informações, e com que capacidades?
3. **Análise de vulnerabilidades:** que exposições decorrem de decisões operacionais, hábitos e comportamento, e
   poderiam ser exploradas pelo ator de ameaça?
4. **Avaliação de riscos:** quais riscos exigem mais atenção, considerando a ameaça, as condições de exposição, as
   salvaguardas existentes e as consequências de um eventual incidente?
5. **Aplicação de contramedidas:** medidas de segurança proporcionais às ameaças, às vulnerabilidades e às
   consequências identificadas, como jamais usar senha pessoal.

### As camadas de defesa (CLOAK)

O CLOAK (*Concealment Layers for Online Anonymity and Knowledge*), de Mick Deben (2025), é uma base de conhecimento
pública sobre as técnicas de ocultação usadas por cibercriminosos. Para o pesquisador, ela serve de duas formas, como
lista de práticas de OPSEC e como forma de reconhecer, nos atores observados, as técnicas que eles usam. As práticas
estão organizadas em disciplinas.

**Identidade**
- *Secure Identity.* Crie apelidos não relacionados à identidade real, não reutilize usuário, e-mail e senhas, atue
  de forma diferente para cada identidade inventada e mude o *exit node* a cada sessão.
- *Leak Protection.* Evite vender HDs e bloqueie rastreadores, propagandas etc.

**Rede**
- *Anonymous internet connection.* Utilize rede Wi-Fi pública e prefira sites *onion*.
- *Anti-fingerprinting.* Use *ad-block*, publique com atraso em relação ao horário original, faça várias coisas com o
  Tor quando estiver conectado e mude o *hostname* continuamente.
- *Virtual Private Network (VPN).* Não use VPN gratuita, use VPN sem logs e habilite o *kill switch*.

**Ambiente, isolamento e compartimentalização**
- *Virtualization.* Utilize a VM para todas as operações e prefira *Tor gateway*.
- *Isolation.* Utilize e-mails dedicados para cada conta criada e um computador dedicado e descartável.

**Dados**
- *Pre-emptive data minimisation:* evite registro em serviços desnecessários.
- *Backup.* Evite sincronização em nuvem, inclusive de senhas, e crie snapshots.

**Disciplina operacional**
- *Threat modeling.* Determine as ameaças, as vulnerabilidades e os riscos, e o que precisa ser protegido.
- *Practice discipline:* utilize uma conta não sensível para praticar OPSEC.
- *Situational Awareness.* Não use software pirata, evite sites desconhecidos e seja cético.

A montagem do laboratório que coloca essas camadas em prática está em [lab/lab-whonix.md](lab/lab-whonix.md) (opcional no curso).

## Referências

As referências completas estão em [referencias/aula-02.md](../referencias/aula-02.md).
