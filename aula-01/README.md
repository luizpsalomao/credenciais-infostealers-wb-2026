# Aula 01 · Introdução, contexto e evolução histórica dos infostealers

02/12/2026 · Módulo 1, Da credencial comprometida ao incidente · Módulo 2, Evolução, delimitação conceitual e famílias

| Material | Descrição |
|---|---|
| [metodos-cti.md](metodos-cti.md) | Guia de consulta com dado × informação × inteligência, ciclo de inteligência, níveis (com a trilha Volt Typhoon), fontes e ambientes de coleta, sistema Admiralty e o exemplo erorblackday[.]xyz para refazer |
| [resposta-e-iocs.md](resposta-e-iocs.md) | Evento × incidente × crime, ciclo de resposta a incidentes (NIST), IoCs e Pirâmide da Dor |
| [atividade-acesso-inicial.md](atividade-acesso-inicial.md) | Roteiro da atividade com ransomware.live e MITRE ATT&CK, para refazer em casa |
| [delimitacao-e-mapeamento.md](delimitacao-e-mapeamento.md) | Conceito de malware, categorias, "infostealer é spyware?", cinco dimensões, onde o infostealer entra na Kill Chain e técnicas do MITRE ATT&CK |
| [linha-do-tempo.md](linha-do-tempo.md) | Do Creeper (1971) às famílias de 2026, com links para as fontes |
| [Glossário](../glossario.md) | Termos da aula |
| [Referências](../referencias/aula-01.md) | Todas as referências da aula em ABNT, com link |

## Como baixar este repositório

**Sem git:** botão **Code → Download ZIP** na página inicial do repositório.

**Com git:**

```bash
# instalar
winget install --id Git.Git -e            # Windows
xcode-select --install                    # macOS (ou: brew install git)
sudo apt update && sudo apt install -y git   # Linux (Ubuntu/Debian)
git --version

# baixar na primeira vez
git clone https://github.com/luizpsalomao/credenciais-infostealers-wb-2026

# atualizar antes de cada aula (dentro da pasta do repositório)
git pull
```

## Regras de ética e segurança

1. Não acessar sites criminosos fora do contexto apresentado em aula.
2. Usar apenas reconhecimento passivo e fontes públicas legítimas.
3. Amostras reais só no laboratório isolado (Aula 02). Os arquivos `.zip` com amostras usam a senha `infected`.
4. Não expor dados reais e não testar credenciais. Nada de dados de terceiros no chat, e nenhuma senha vista em log ou
   print é testada.
5. Compartilhamento em aula no máximo **TLP:GREEN** ([FIRST, TLP 2.0](https://www.first.org/tlp/)).
