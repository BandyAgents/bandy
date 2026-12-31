[简体中文](./README.md) · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Français](./README.fr.md) · **Português (Brasil)** · [Русский](./README.ru.md)

# Na era dos agentes de IA, basta o Bandy.

**Roda no seu computador, sem login e grátis para sempre. Continue usando sua assinatura de IA. O Bandy não cobra comissão.**

**[▶ Assistir à demonstração (1 min 46 s, legendas em português do Brasil)](https://www.bandyagents.com/demo/pt-BR.html)**<br>
[Site oficial](https://www.bandyagents.com/?lang=pt-BR) · [Baixar a versão beta](#instalação) · [Discussões](https://github.com/BandyAgents/bandy/discussions) · [Relatar um problema](https://github.com/BandyAgents/bandy/issues/new/choose)

Reúna mais de 20 agentes de programação, como Codex, Claude Code e Antigravity, em uma conversa por projeto. Cole uma captura de tela e peça a um agente compatível com imagens que encontre o problema.

[Compatível com mais de 20 agentes de programação](https://www.bandyagents.com/?lang=pt-BR#agents)

<br>

## Recursos

### 01 Importar projetos

<img align="right" src="./assets/chapter-import.png" width="120" alt="Crie uma conversa para cada projeto local com um clique." />

**Crie uma conversa para cada projeto local com um clique.**

O Bandy procura projetos no histórico local das ferramentas compatíveis e seleciona todos os que podem ser importados. Confira a seleção e importe tudo de uma vez. Cada projeto ganha uma conversa própria.

Escolha os agentes de cada grupo e inicie um novo tópico para cada tarefa. Você também pode abrir um projeto diretamente a partir de uma pasta local.

### 02 Revisar e corrigir

<img align="right" src="./assets/chapter-review.png" width="120" alt="Correções voltam para revisão automaticamente." />

**Correções voltam para revisão automaticamente.**

Por que um cupom transformou um pedido de ¥100 em uma conta de ¥110? Dê ao Antigravity acesso somente leitura para revisar o código e atribua as correções ao Codex. Eles trabalham em **um Git Worktree isolado compartilhado**.

O Antigravity identifica a falta de limite inferior na taxa de desconto. O Codex define o mínimo como zero e adiciona um teste de regressão. Todos os oito testes passam. O Bandy envia a correção de volta ao Antigravity para nova revisão. Você confere o Diff e faz merge do patch. O pedido permanece em ¥100.

### 03 Comparar em paralelo

<img align="right" src="./assets/chapter-parallel.png" width="120" alt="Um prompt. Duas soluções." />

**Um prompt. Duas soluções.**

Mencione `@Codex` e `@Antigravity` em uma única mensagem. Cada agente recebe **seu próprio Git Worktree**, permitindo que ambos editem o mesmo arquivo em paralelo.

No exemplo do cupom, ambas as versões passam nos próprios testes. Teste um desconto de −10% no mesmo pedido de ¥100. Uma versão cobra ¥100 e a outra cobra ¥110. Selecione **Ver Diff** em cada proposta para ver o motivo e depois clique em **Adotar solução** para fazer merge da sua escolha.

### 04 Comentar por linha

<img align="right" src="./assets/chapter-inline.png" width="120" alt="Fixe um comentário. Receba uma correção." />

**Fixe um comentário. Receba uma correção.**

Deixe uma nota na linha que deseja alterar. O Bandy envia o nome do arquivo, o número da linha e o Diff ao redor para o agente que escreveu o código.

Peça ao Codex para reduzir o tempo limite padrão de 30 para 10 segundos e testar o momento exato de expiração de um cupom. Após aceitar o patch, você pode limpar os Worktrees temporários. Uma prévia de reversão mostra quais arquivos podem ser restaurados e quais edições locais estão protegidas.

### 05 Aprovar e delegar

<img align="right" src="./assets/chapter-handoff.png" width="120" alt="Você aprova planos e repasses." />

**Você aprova planos e repasses.**

Peça ao Codex um plano para melhorar a página de status e volte ao projeto de checkout. Pressione `⌘I` no macOS ou `Ctrl+I` no Windows para ir direto a uma decisão pendente entre projetos.

A Caixa de entrada também reúne sugestões de repasse. Confirme um repasse somente leitura para o Antigravity verificar descontos negativos e expiração de cupons no código de checkout revisado.

<br>

## Instalação

**[v0.3.0-beta.1](https://github.com/BandyAgents/bandy/releases/tag/v0.3.0-beta.1) · Wave 5 · Apenas para testes**

Envie uma captura de tela ou um esboço para um agente compatível com imagens. Anexe até cinco imagens por mensagem, confira a prévia antes de enviar e abra em tamanho original depois. Também melhoramos a leitura de respostas longas e o ciclo de revisão e correção.

As duas versões para Mac têm assinatura Developer ID e foram notarizadas pela Apple. O EXE para Windows não é assinado e pode acionar o SmartScreen. Ainda não testamos em Macs com Intel nem em computadores com Windows. Se o sistema bloquear a instalação, interrompa o processo.

| Plataforma | Instalador | O que foi verificado |
| --- | --- | --- |
| macOS 13+ · Chip da Apple | [Bandy-0.3.0-beta.1-mac-arm64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-arm64.dmg) | Em um Mac com chip da Apple, testamos a abertura, a versão, os recursos da Wave 5 e as mensagens locais com imagens. |
| macOS 13+ · Intel | [Bandy-0.3.0-beta.1-mac-x64.dmg](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-0.3.0-beta.1-mac-x64.dmg) | Verificamos a arquitetura, o conteúdo do pacote, a notarização e o Gatekeeper. Ainda não executamos o app em um Mac com Intel. |
| Windows · x64 | [Bandy-Setup-0.3.0-beta.1-x64.exe](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/Bandy-Setup-0.3.0-beta.1-x64.exe) | Sem assinatura. Extraímos e conferimos o executável x64 e o módulo nativo. Ainda não testamos a instalação nem a execução no Windows. |

Antes de instalar, compare o SHA-256 do arquivo baixado com a linha de mesmo nome em [SHA256SUMS.txt](https://github.com/BandyAgents/bandy/releases/download/v0.3.0-beta.1/SHA256SUMS.txt). Se os valores não coincidirem ou a origem for incerta, interrompa a instalação. [Como verificar o SHA-256](https://www.bandyagents.com/?lang=pt-BR#checksums) · [Notas da versão (中文 / English)](./release-notes/v0.3.0-beta.1.md)

Entre nas suas ferramentas de programação e selecione **Novo grupo de projeto** no Bandy. Em **Configurações → Idioma**, escolha um dos dez idiomas ou acompanhe o idioma do sistema.

<br>

## Conheça o Bandy em sete perguntas

O Bandy roda localmente. Modelos em nuvem ainda exigem conexão com a internet, e os preços do seu provedor de IA se aplicam.

### 1. O que é o Bandy?

O Bandy é um app desktop para trabalhar com vários agentes de código em um único chat de projeto. Ele suporta mais de 20 ferramentas, incluindo Codex, Claude Code e Antigravity. Você pode pedir a um agente para escrever código e a outro para revisar.

### 2. Preciso configurar meus projetos novamente?

Em geral, não. Faça login primeiro nas suas ferramentas de código. Depois abra o Bandy, selecione projetos do histórico local de sessões e crie um grupo para cada um com um clique. Se algum projeto não aparecer, escolha a pasta diretamente.

### 3. Como o Bandy reduz a troca constante entre terminais?

O Bandy envia comentários de revisão diretamente para o agente que escreveu o código. No Loop revisão-correção, o Antigravity revisa um patch, o Codex corrige e o Bandy devolve ao Antigravity para nova verificação. Você também pode pedir a ambos os agentes para resolverem a mesma tarefa de forma independente e escolher qual versão fazer merge.

### 4. Posso desfazer alterações se um agente quebrar meu código?

Para tarefas com um checkpoint Git, abra a prévia de reversão. Ela mostra quais arquivos podem ser restaurados e quais edições locais estão protegidas. Revise a lista antes de confirmar.

Você pode começar com uma revisão somente para leitura ou pedir um plano. As ferramentas com aprovação interativa usam o modo **Autônomo** por padrão. Também é possível escolher Revisão rigorosa, Equilibrado ou Totalmente automático. As demais ferramentas seguem as próprias regras no modo Equilibrado.

### 5. Onde encontro aprovações pendentes entre projetos?

Abra a Caixa de entrada para ver solicitações de aprovação e sugestões de repasse de todos os seus projetos. Pressione `⌘I` no macOS ou `Ctrl+I` no Windows para ir direto a uma solicitação pendente.

### 6. Preciso de uma conta Bandy ou de uma assinatura extra?

Não. O Bandy é grátis para sempre, não exige login e não cobra comissão. Continue usando suas assinaturas de IA ou chaves de API existentes. Algumas ferramentas podem exigir login próprio. Os preços e limites de uso do seu provedor continuam valendo.

### 7. Meu código ou minhas chaves de API podem sair do meu computador?

Ao usar um modelo na nuvem, a ferramenta pode enviar instruções, imagens anexadas e trechos relevantes de código ao provedor. Se você usa uma chave de API, ela serve para a ferramenta se autenticar no serviço configurado.

O Bandy gerencia projetos e tarefas localmente. Ele armazena conversas e resultados de tarefas em um banco SQLite local e mantém os arquivos específicos do projeto em `.agent-hub/`.

<br>

## No roadmap

| Etapa | Recurso | Como usar |
| --- | --- | --- |
| W4 *(Lançada · v0.2)* | **Mesa-redonda e cotas** | Compare as propostas de vários agentes, confira suas cotas e troque de agente ao atingir o limite de solicitações. |
| W5 *(Lançada · v0.3)* | **Imagens na conversa e na revisão** | Cole, arraste ou selecione até cinco imagens por mensagem. Agentes compatíveis podem consultar as imagens originais ao revisar e corrigir o código. As respostas longas também ficaram mais fáceis de ler. |
| W6 | **Memória compartilhada e monitoramento em segundo plano** | Registre as decisões do projeto, atualize o próximo agente sobre as mudanças recentes e, se quiser, receba rascunhos preparados em segundo plano. |
| W7 | **Prévia e aprovações** | Selecione um elemento da página para pedir edições. Receba alertas e aprove tarefas no Feishu, DingTalk, Slack ou Telegram. |
| W8 | **CLI e MCP** | Pesquise a memória do projeto, revise Diffs e repasse tarefas pelo terminal ou por um cliente MCP. |
| W9 | **Acesso móvel** | Pareie seu celular por QR code para acompanhar saídas ao vivo, aprovar ações e atribuir tarefas. |
| W10 | **SSH e Linux** | Execute tarefas em uma máquina remota via SSH e revise alterações localmente. Instale o Bandy no Linux. |

Os planos podem mudar. Consulte as versões no GitHub para confirmar recursos e datas. [GitHub Releases](https://github.com/BandyAgents/bandy/releases)

<br>

A equipe **BandyAgents** mantém o Bandy. [BandyAgents/bandy](https://github.com/BandyAgents/bandy) · [@BandyAgents](https://x.com/BandyAgents)

Você pode usar o app desktop do Bandy gratuitamente no seu computador, inclusive para trabalho comercial. Serviços de IA de terceiros definem seus próprios preços e limites de uso.

[Ajuda e suporte](https://www.bandyagents.com/support/?lang=pt-BR) · [Segurança e privacidade](https://www.bandyagents.com/privacy/?lang=pt-BR) · [Relatar um problema](https://github.com/BandyAgents/bandy/issues/new/choose) · [Relatar um problema de segurança em particular](./SECURITY.md) · [Créditos de ícones e licenças](./assets/agent-icon-notices.txt)

---

[简体中文](./README.md) · [繁體中文](./README.zh-TW.md) · [English](./README.en.md) · [日本語](./README.ja.md) · [한국어](./README.ko.md) · [Deutsch](./README.de.md) · [Español](./README.es.md) · [Français](./README.fr.md) · **Português (Brasil)** · [Русский](./README.ru.md)
