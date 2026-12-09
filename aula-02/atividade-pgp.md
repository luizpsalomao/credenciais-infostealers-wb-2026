# Exercício · verificação de identidade com PGP

Atividade da Aula 02 (Módulo 1, "Laboratório"), para refazer em casa.

**Objetivo:** entender, na prática, o que uma assinatura PGP prova e o que ela **não** prova. Na primeira parte, você
cria um par de chaves com pseudônimo e assina uma mensagem. Na segunda, verifica comunicados reais assinados pelo
administrador de um fórum criminoso, usando cópias arquivadas no Wayback Machine.

**Ferramenta:** GnuPG (`gpg`) no REMnux (ver [lab/lab-remnux.md](lab/lab-remnux.md)). O `gpg` e o `curl` já vêm no
REMnux, e o script do Passo 7 do guia confere os dois.

**Tempo estimado:** 20 a 30 minutos.

## O que é PGP

PGP (*Pretty Good Privacy*) é uma tecnologia de criptografia que usa criptografia assimétrica, assinaturas digitais e
funções *hash* para proteger informações. Ela se baseia num par de chaves, uma pública e outra privada, e permite
garantir a confidencialidade de mensagens, verificar sua integridade e autenticar criptograficamente sua origem.

Em fóruns *underground*, o PGP serve sobretudo para proteger comunicações e assinar mensagens. Assim, os participantes
verificam se um comunicado foi assinado pela chave privada correspondente à chave pública já associada a um
administrador ou vendedor.

> **Atenção:** uma assinatura PGP válida comprova o controle da chave privada correspondente, mas não garante, por si
> só, a identidade real de quem a utiliza.

## Parte 1 · Criação de assinatura PGP

1. Crie uma pasta de teste sem associação com seu nome real e entre nela.
2. Crie a chave com pseudônimo:
   ```bash
   gpg --quick-gen-key "Analista07 <analista07_underground>" ed25519
   ```
   O gpg pede uma senha (*passphrase*) para proteger a chave privada.
3. Liste as chaves:
   ```bash
   gpg --list-keys
   gpg --list-secret-keys
   ```
   Anote o *fingerprint* da sua chave, a sequência de 40 caracteres hexadecimais que aparece abaixo de `pub`.
4. Exporte as chaves, trocando `<FINGERPRINT>` pelo *fingerprint* anotado no passo 3:
   ```bash
   gpg --armor --export <FINGERPRINT> > public.asc
   gpg --armor --export-secret-keys <FINGERPRINT> > private.asc
   ```
   O `public.asc` é o que você divulgaria. O `private.asc` é a sua chave privada, e quem tiver esse arquivo (e a senha)
   assina em seu nome. Guarde-o só no laboratório e apague-o ao fim do exercício (ver "Ao terminar").
5. Assine uma mensagem:
   ```bash
   echo "Coleta do dia 06/11 encerrada. Analista07." > aviso.txt
   gpg --clearsign aviso.txt
   cat aviso.txt.asc
   ```
   O `--clearsign` mantém o texto legível e acrescenta o bloco `BEGIN PGP SIGNATURE`. É o mesmo formato dos
   comunicados da Parte 2.
6. Verifique a assinatura:
   ```bash
   gpg --verify aviso.txt.asc
   ```
   **Resultado esperado:** `Good signature from "Analista07 <analista07_underground>"`.

**Teste extra (opcional):** abra o `aviso.txt.asc`, troque uma palavra da mensagem, salve e rode o passo 6 de novo. O
resultado passa a ser `BAD signature`, porque qualquer alteração no texto invalida a assinatura.

## Parte 2 · Verificação de assinatura PGP

Os três artefatos abaixo foram publicados pelo administrador do fórum. Em aula, o professor mostra as páginas
originais. Aqui você usa **somente as cópias do Wayback Machine** (Internet Archive), que continuam disponíveis mesmo
que os sites originais saiam do ar. Não acesse os domínios originais.

| Artefato | Salvar como | Cópia arquivada |
|---|---|---|
| Chave pública do administrador (2026) | `chave_knox.asc` | https://web.archive.org/web/20261025124546/https://knox.hn/pgp.asc |
| Comunicado assinado (2026) | `comunicado_2026.asc` | https://web.archive.org/web/20261025124546/https://knox.hn/signed.asc |
| *Canary* assinado (2024) | `canary_2024.asc` | https://web.archive.org/web/20240927173059/https://darkforums.st/canary.txt |

Um *warrant canary* é um aviso publicado periodicamente para dizer que o serviço continua sob controle de quem o
assina. Se ele deixa de ser atualizado, ou muda de assinatura, a comunidade entende que algo aconteceu.

1. Crie a pasta do exercício e entre nela:
   ```bash
   mkdir darkforums
   cd darkforums
   ```
2. Baixe os três artefatos direto do Wayback Machine. Copie os três comandos abaixo, cole no terminal com
   `Ctrl + Shift + V` e aperte `Enter`:
   ```bash
   curl -sL --compressed -o chave_knox.asc "https://web.archive.org/web/20261025124546id_/https://knox.hn/pgp.asc"
   curl -sL --compressed -o comunicado_2026.asc "https://web.archive.org/web/20261025124546id_/https://knox.hn/signed.asc"
   curl -sL --compressed -o canary_2024.asc "https://web.archive.org/web/20240927173059id_/https://darkforums.st/canary.txt"
   ```
   O `id_` no meio do link pede ao Wayback o arquivo original, sem a barra do Internet Archive, e o `-o` dá o nome do
   arquivo. Confira com `head -3 *.asc`. Cada arquivo precisa começar com uma linha `-----BEGIN PGP`. Se quiser ver
   as páginas como o professor mostrou, abra os links da tabela no navegador.
3. Crie um chaveiro separado e importe a chave. O chaveiro separado evita misturar a chave de um terceiro com as suas:
   ```bash
   mkdir -m 700 chaveiro
   gpg --homedir chaveiro --import chave_knox.asc
   ```
4. Verifique a mensagem de 2026:
   ```bash
   gpg --homedir chaveiro --verify comunicado_2026.asc
   ```
5. Verifique o *canary* de 2024 usando a chave de 2026:
   ```bash
   gpg --homedir chaveiro --verify canary_2024.asc
   ```

**Resultado esperado (conferido em 12/11/2026 com as cópias acima):** nos passos 4 e 5, `Good signature`. A chave tem
o *fingerprint* `73B7 33B8 BEA6 2BA3 C301 F025 96F0 E80D 6927 937E` e foi criada em 22/08/2024. Nos dois casos, o gpg
também mostra este aviso:

```
WARNING: This key is not certified with a trusted signature!
         There is no indication that the signature belongs to the owner.
```

Se aparecer `BAD signature`, provavelmente o texto foi alterado na cópia, por exemplo uma linha a mais ou a menos.
Copie de novo. Se aparecer `No public key`, a importação do passo 3 falhou ou faltou o `--homedir chaveiro`.

## O que anotar

- Para cada artefato, link arquivado, data da captura (está na própria URL do Wayback) e data do seu acesso.
- O *fingerprint* da chave e a data de criação mostrada por `gpg --homedir chaveiro --list-keys`.
- O resultado de cada verificação, copiado do terminal.
- Sua leitura em linguagem de estimativa. O que os passos 4 e 5 permitem afirmar sobre o controle da chave entre 2024
  e 2026? O que eles **não** permitem afirmar sobre a identidade de quem assina? Por que o gpg mostra o aviso
  `not certified`?
- Hipóteses alternativas. O que mudaria na sua conclusão se a chave tivesse sido copiada, vendida ou apreendida? Relacione
  com o caso "qual é o fórum verdadeiro?" visto no bloco de desarticulação (ver [desarticulacao.md](desarticulacao.md)).

## Ao terminar · apague as chaves

A chave do Analista07 foi criada só para o exercício e não deve ficar no laboratório. O `gpg` exige uma ordem, **primeiro a
chave privada, depois a pública**. Se você tentar apagar a pública antes, ele recusa com a mensagem `there is a secret key
for public key` e pede para usar `--delete-secret-keys` primeiro.

1. Volte à pasta onde fez a Parte 1 e confira o *fingerprint* da chave:
   ```bash
   gpg --list-secret-keys
   ```
2. Apague a **chave privada**, trocando `<FINGERPRINT>` pelo *fingerprint* anotado:
   ```bash
   gpg --delete-secret-keys <FINGERPRINT>
   ```
   O `gpg` pergunta duas vezes se você tem certeza (`Delete this key from the keyring?` e `This is a secret key! - really
   delete?`). Responda `y` e aperte `Enter` nas duas. Em seguida pode abrir uma janela pedindo confirmação, e aí é só
   clicar em **Delete key**.
3. Apague a **chave pública**:
   ```bash
   gpg --delete-keys <FINGERPRINT>
   ```
   Responda `y` e aperte `Enter`.
4. Apague o certificado de revogação, que o `gpg` gravou sozinho ao criar a chave, e os arquivos exportados e assinados
   da Parte 1:
   ```bash
   rm ~/.gnupg/openpgp-revocs.d/<FINGERPRINT>.rev
   rm private.asc public.asc aviso.txt aviso.txt.asc
   ```
5. Confira. Os dois comandos abaixo não podem mostrar mais a chave do Analista07:
   ```bash
   gpg --list-secret-keys
   gpg --list-keys
   ```
6. A chave do Knox ficou só no chaveiro separado da Parte 2, dentro da pasta `darkforums`. Para apagá-la, junto com os
   artefatos baixados, saia da pasta e apague-a inteira:
   ```bash
   cd ..
   rm -r darkforums
   ```

Se você usa o snapshot **Limpa**, restaurá-lo também apaga tudo isso. Mesmo assim, faça os passos acima, porque são os
mesmos que você usaria numa máquina de trabalho, onde não há snapshot para voltar.

## Regras

- Faça o exercício no REMnux, nunca na sua máquina pessoal ou corporativa.
- Use só as cópias do Wayback Machine listadas acima. Não acesse os domínios originais, não crie conta e não clique em
  links contidos nos comunicados.
- Não importe a chave do terceiro no seu chaveiro principal. Use sempre o `--homedir chaveiro`.
- Ao terminar, apague as chaves e os arquivos do exercício (ver "Ao terminar").
