/* JassIDE presentation site: i18n switcher (EN / PT-BR / ES / RU), header state, tabs and lightbox */
(function () {
  'use strict';

  var STORAGE_KEY = 'jasside-site-lang';
  var SUPPORTED = ['en', 'pt-BR', 'es', 'ru'];

  var TRANSLATIONS = {
    en: {
      metaTitle: 'JassIDE: Code editor for Warcraft III map scripting',
      metaDescription:
        'A modern code editor for Warcraft III map scripting: write, check, convert and test JASS, vJASS, ZINC, cJass, Lua and AngelScript without leaving one window.',
      skip: 'Skip to main content',
      'nav.features': 'Features',
      'nav.showcase': 'Highlights',
      'nav.workflow': 'How it works',
      'nav.download': 'Download',
      'nav.faq': 'FAQ',
      'cta.download': 'Download for Windows',
      'cta.reportBug': 'Report a bug',
      'hero.title': 'Warcraft III map scripting in one window',
      'hero.subtitle':
        'A modern code editor for Warcraft III map scripting: write, check, convert and test JASS, vJASS and Lua without leaving one window.',
      'hero.seeFeatures': 'See features',
      'hero.meta':
        'Windows 10 / 11 (64-bit) · Portable zip · Bundled pjass, JassHelper & AdicHelper · Checks with pjass and launches Warcraft III to test',
      'screen.heroAlt':
        'JassIDE main editor showing vJASS code, semantic variable colors, rawcode autocomplete and project library status',
      'screen.heroCaption': 'Editor: semantic colors, rawcode autocomplete and project libs',
      'screen.diagAlt':
        'JassIDE diagnostics panel reporting version mismatch, GetLocalPlayer desync, callback wait and location leak warnings',
      'screen.diagCaption': 'Diagnostics: pjass, leaks, desync risks and game version checks',
      'screen.luaAlt':
        'JassIDE side-by-side diff preview converting a vJASS struct with //! import into Warcraft III 1.31+ Lua',
      'screen.luaCaption': 'Converter: JASS / vJASS / ZINC / cJass to WC3 1.31+ Lua with diff preview',
      'screen.inspectAlt':
        'JassIDE read-only binary Map Inspector showing custom units and rawcodes from war3map.w3u',
      'screen.inspectCaption': 'Map Inspector: read-only .w3u/.w3a/.w3t/.w3i and .slk tables',
      'screen.chatAlt':
        'JassIDE optional AI chat panel proposing a reviewable diff edit via local MCP server on 127.0.0.1',
      'screen.chatCaption': 'Optional AI chat: Claude Code, Antigravity CLI and Codex CLI via local MCP',
      'screen.settingsAlt':
        'JassIDE settings showing dark themes, 4 interface languages, Warcraft III versions and opt-in updates',
      'screen.settingsCaption': 'Settings: dark themes, 4 languages, WC3 versions and opt-in updates',
      'features.title': 'Everything built for WC3 scripting',
      'features.lead':
        'JASS, vJASS, ZINC, cJass, Lua and AngelScript (via UjAPI) in a fast Monaco workspace with direct MPQ access and bundled verifiers.',
      'feat.editor.title': 'Monaco editor & rawcodes',
      'feat.editor.desc':
        'Syntax highlighting, hover, F12 definition, Callers, rename, extract function, quick fixes, command palette (Ctrl+Shift+P), semantic colors for locals/params/globals, rawcode autocomplete and rawcode ↔ number converter.',
      'feat.projects.title': 'Multi-file projects',
      'feat.projects.desc':
        'Open a folder with .jasside.json so pjass checks project libs alongside every file, with a badge showing active libs. Cross-file F12, references, rename, struct autocomplete and clickable //! import, include and #include links.',
      'feat.check.title': 'Verification & WC3 warnings',
      'feat.check.desc':
        'Integrated pjass, JassHelper, AdicHelper, plus Lua and AngelScript syntax checks. Flags handle/group/location leaks, GetLocalPlayer desyncs, wait in callbacks, integer division, loops without exitwhen and version-missing names.',
      'feat.maps.title': 'Direct .w3x / .w3m & Inspector',
      'feat.maps.desc':
        'Open and save war3map.j or war3map.lua directly inside the MPQ without external tools, keeping encoding and line endings intact. Read-only inspector for units, items, abilities, destructables, buffs, upgrades, war3map.w3i and .slk tables.',
      'feat.test.title': 'F9 map testing',
      'feat.test.desc':
        'Press F9 to validate with pjass and launch your installed Warcraft III on the selected version, from classic releases to Reforged. The Test output panel shows messages your map writes with Preload.',
      'feat.convert.title': 'Convert to Lua & ZINC → vJASS',
      'feat.convert.desc':
        'Convert JASS, vJASS, ZINC and cJass to WC3 1.31+ Lua with diff preview, manual-review warnings, safe mode and Include //! import expansion. Tested cases matched JASS output in-game. Also transpiles ZINC to vJASS.',
      'feat.prod.title': 'Diff, history, Git & API',
      'feat.prod.desc':
        'Side-by-side tab and file diff, automatic local file versions, Git panel (stage, commit, history), folder search and replace, split editor, minimap, sticky scroll and an API browser with all natives and BJs for your game version.',
      'feat.ai.title': 'Optional AI chat & themes',
      'feat.ai.desc':
        'Connect your installed Claude Code, Antigravity CLI or Codex CLI via local MCP (127.0.0.1) to review proposed diffs inline. Ships with dark themes, 4 UI languages (EN, PT-BR, ES, RU) and signed opt-in updates.',
      'show.diag.title': 'Real verifiers, plus Warcraft III diagnostics',
      'show.diag.p1':
        'JassIDE is not an interpreter. It runs the bundled pjass, JassHelper (vJASS and ZINC) and AdicHelper (cJass) directly on your files, along with syntax checking for Lua and AngelScript (.as via UjAPI).',
      'show.diag.p2':
        'On top of compiler errors, static checks catch un-nulled handle locals, groups or locations never destroyed, GetLocalPlayer desync risks, TriggerSleepAction inside callbacks, integer division pitfalls, loops without exitwhen and natives missing from your selected game version.',
      'show.lua.title': 'Migrate JASS, vJASS, ZINC and cJass to Lua',
      'show.lua.p1':
        'Convert scripts to Warcraft III 1.31+ Lua with a side-by-side diff preview before saving. Safe mode and explicit warnings highlight anything that deserves manual review, and you can also transpile ZINC directly to vJASS.',
      'show.lua.p2':
        'Enable Include //! import to expand and convert imported libraries into the output .lua file. Across our in-game parity test cases, the converted Lua output matched JASS behavior identically.',
      'show.inspect.title': 'Inspect map data or pair with your local AI CLI',
      'show.tabs.inspector': 'Map Inspector',
      'show.tabs.chat': 'AI Chat',
      'show.tabs.settings': 'Settings',
      'show.inspect.p1':
        'Open a .w3x or .w3m straight from disk. JassIDE edits war3map.j or war3map.lua inside the MPQ while preserving file encoding and line endings, with zero external MPQ tools required.',
      'show.inspect.p2':
        'Browse units, items, abilities, destructables, buffs, upgrades, war3map.w3i and .slk tables in a read-only binary inspector, feeding accurate map rawcodes straight into editor autocomplete.',
      'show.chat.p1':
        'Optionally open the side chat with Claude Code, Antigravity CLI or Codex CLI already installed on your PC. The assistant reads your active file through a local MCP server bound to 127.0.0.1.',
      'show.chat.p2':
        'Every suggested change appears as a diff you explicitly accept or reject. Never touch the chat panel and JassIDE never connects to any AI service.',
      'show.settings.p1':
        'Configure multiple Warcraft III installations from classic builds (including UjAPI) and 1.31+ to Reforged, pick dark themes and switch the interface between English, Português, Español and Русский.',
      'show.settings.p2':
        'Signed update checks can be toggled off at any time in Settings > Updates, and downloads never start unless you accept them.',
      'how.title': 'How it works',
      'how.lead': 'From opening a map or script folder to running it inside Warcraft III in three direct steps.',
      'how.s1.title': 'Open',
      'how.s1.desc':
        'Open a .w3x / .w3m map directly or open a project folder with .jasside.json so your shared libraries load together.',
      'how.s2.title': 'Edit and check',
      'how.s2.desc':
        'Write JASS, vJASS, ZINC, cJass, Lua or AngelScript with F12 navigation, rawcode autocomplete and bundled pjass, JassHelper and AdicHelper checks.',
      'how.s3.title': 'Press F9',
      'how.s3.desc':
        'JassIDE verifies the script with pjass and launches your selected Warcraft III version with the map, streaming Preload logs to Test output.',
      'dl.title': 'Download and install',
      'dl.intro':
        'Portable Windows build: no installer and no administrator privileges required. Extract the zip to any folder and run JassIDE.exe. pjass, JassHelper and AdicHelper are already bundled inside.',
      'dl.releaseNotes': 'Release notes',
      'dl.req.osLabel': 'Operating system',
      'dl.req.osVal': 'Windows 10 or Windows 11 (64-bit)',
      'dl.req.wc3Label': 'Warcraft III',
      'dl.req.wc3Val': 'Only required if you want to test maps in-game with F9',
      'dl.req.toolsLabel': 'Bundled tools',
      'dl.req.toolsVal': 'pjass, JassHelper and AdicHelper included in the zip',
      'dl.req.updatesLabel': 'Updates & source',
      'dl.req.updatesVal':
        'JassIDE notifies you when a signed update is available (downloads only when you accept). Source code is not public; the releases repository hosts binaries only.',
      'dl.ss.title': 'First launch and Windows SmartScreen',
      'dl.ss.notice':
        "Windows SmartScreen may show 'Windows protected your PC' because the app is not code-signed yet. Click 'More info' → 'Run anyway'.",
      'dl.ss.step1': 'Download the portable zip and extract it to any folder on your PC.',
      'dl.ss.step2': 'Double-click JassIDE.exe. If SmartScreen shows "Windows protected your PC", click "More info".',
      'dl.ss.step3': 'Click "Run anyway" to open JassIDE.',
      'faq.title': 'Frequently asked questions',
      'faq.q1': 'Is JassIDE an interpreter?',
      'faq.a1':
        'No. JassIDE does not execute JASS, vJASS or Lua on its own. It uses the bundled pjass (along with JassHelper for vJASS/ZINC and AdicHelper for cJass) to verify your scripts, and launches your installed Warcraft III when you press F9 to test a map.',
      'faq.q2': 'Does it work with Warcraft III: Reforged?',
      'faq.a2':
        'Yes. You can configure multiple Warcraft III versions from classic releases (including UjAPI builds) and 1.31+ through Reforged. Syntax checking, the natives API panel, version compatibility warnings and F9 testing all follow the game version you choose.',
      'faq.q3': 'Does it require internet or send my code anywhere?',
      'faq.a3':
        'Your code never leaves your machine on its own. JassIDE only goes online for two things: an update check on GitHub at startup (you can turn it off in Settings > Updates), and the AI chat, if you choose to use it (it talks to the AI tool you installed).',
      'faq.q4': 'How do updates work?',
      'faq.a4':
        'At startup, JassIDE checks GitHub Releases for a newer version and shows a discrete notification if one is available. Updates are cryptographically signed and only download after you accept. You can turn off automatic checks in Settings > Updates.',
      'faq.q5': 'Which languages are supported?',
      'faq.a5':
        'The interface is translated into 4 languages: English, Português, Español and Русский. For scripting, JassIDE supports JASS, vJASS, ZINC, cJass, Lua (1.31+) and AngelScript (.as via UjAPI).',
      'faq.q6': 'Where do I report a bug?',
      'faq.a6Prefix': 'Open a ticket on the releases repository issue tracker:',
      'faq.a6Suffix': 'Include your Warcraft III version and a short script snippet or map reproduction when possible.',
      'footer.madeBy': 'Made by nuzamacuxe.',
      'footer.thanksLabel': 'Built with and thanks to:',
      'footer.thanksList':
        "pjass (lep/pjass), JassHelper & vJASS (Vexorian), clijasshelper (command-line JassHelper), AdicHelper (cJass), SFmpq (used by AdicHelper), UjAPI & WC3_AngelScript, Devo's Map Doctor (MPQ/CASC/SLK reader, MIT), StormLib, Monaco Editor, JetBrains Mono & Cinzel fonts.",
      'footer.legal':
        'Not affiliated with or endorsed by Blizzard Entertainment. Warcraft is a trademark of Blizzard Entertainment.',
    },

    'pt-BR': {
      metaTitle: 'JassIDE: Editor de código para scripts de mapas de Warcraft III',
      metaDescription:
        'Um editor de código moderno para scripts de mapas de Warcraft III: escreva, verifique, converta e teste JASS, vJASS, ZINC, cJass, Lua e AngelScript sem sair de uma única janela.',
      skip: 'Pular para o conteúdo principal',
      'nav.features': 'Recursos',
      'nav.showcase': 'Destaques',
      'nav.workflow': 'Como funciona',
      'nav.download': 'Download',
      'nav.faq': 'FAQ',
      'cta.download': 'Baixar para Windows',
      'cta.reportBug': 'Relatar um bug',
      'hero.title': 'Scripts de Warcraft III em uma só janela',
      'hero.subtitle':
        'Um editor de código moderno para mapas de Warcraft III: escreva, verifique, converta e teste JASS, vJASS e Lua sem sair da mesma janela.',
      'hero.seeFeatures': 'Ver recursos',
      'hero.meta':
        'Windows 10 / 11 (64 bits) · Zip portátil · pjass, JassHelper e AdicHelper incluídos · Verifica com pjass e abre o Warcraft III para testar',
      'screen.heroAlt':
        'Editor principal do JassIDE com código vJASS, cores semânticas de variáveis, autocomplete de rawcode e status das bibliotecas do projeto',
      'screen.heroCaption': 'Editor: cores semânticas, autocomplete de rawcode e bibliotecas do projeto',
      'screen.diagAlt':
        'Painel de diagnósticos do JassIDE indicando erro de versão do jogo, risco de desync em GetLocalPlayer, wait em callback e vazamento de location',
      'screen.diagCaption': 'Diagnósticos: pjass, vazamentos, riscos de desync e checagem por versão',
      'screen.luaAlt':
        'Prévia em diff lado a lado no JassIDE convertendo uma struct vJASS com //! import para Lua do Warcraft III 1.31+',
      'screen.luaCaption': 'Conversão: JASS / vJASS / ZINC / cJass para Lua 1.31+ com prévia em diff',
      'screen.inspectAlt':
        'Inspetor binário somente leitura do JassIDE exibindo unidades customizadas e rawcodes do war3map.w3u',
      'screen.inspectCaption': 'Inspetor de mapa: tabelas .w3u/.w3a/.w3t/.w3i e .slk somente leitura',
      'screen.chatAlt':
        'Chat lateral opcional do JassIDE propondo uma edição em diff via servidor MCP local em 127.0.0.1',
      'screen.chatCaption': 'Chat de IA opcional: Claude Code, Antigravity CLI e Codex CLI via MCP local',
      'screen.settingsAlt':
        'Configurações do JassIDE mostrando temas escuros, 4 idiomas da interface, versões do Warcraft III e atualizações opcionais',
      'screen.settingsCaption': 'Configurações: temas escuros, 4 idiomas, versões do WC3 e atualizações',
      'features.title': 'Feito para quem cria scripts de WC3',
      'features.lead':
        'JASS, vJASS, ZINC, cJass, Lua e AngelScript (via UjAPI) no editor Monaco com acesso direto a MPQ e verificadores integrados.',
      'feat.editor.title': 'Editor Monaco e rawcodes',
      'feat.editor.desc':
        'Realce de sintaxe, hover, F12 para definição, Callers, renomear símbolo, extrair função, correções rápidas, paleta de comandos (Ctrl+Shift+P), cores semânticas (locais/parâmetros/globais), autocomplete de rawcode e conversor rawcode ↔ número.',
      'feat.projects.title': 'Projetos com vários arquivos',
      'feat.projects.desc':
        'Abra uma pasta com .jasside.json para o pjass verificar as bibliotecas junto com cada arquivo, com selo das libs ativas. F12, referências, renomear, autocomplete de structs entre arquivos e //! import, include e #include clicáveis.',
      'feat.check.title': 'Verificação e avisos de WC3',
      'feat.check.desc':
        'pjass, JassHelper e AdicHelper integrados, além de checagem de sintaxe de Lua e AngelScript. Aponta vazamentos de handles/groups/locations, desync em GetLocalPlayer, wait em callback, divisão inteira, loop sem exitwhen e nomes ausentes na versão.',
      'feat.maps.title': '.w3x / .w3m direto e Inspetor',
      'feat.maps.desc':
        'Abra e salve war3map.j ou war3map.lua direto dentro do MPQ sem ferramentas externas, preservando codificação e fim de linha. Inspetor somente leitura de unidades, itens, habilidades, destrutíveis, buffs, upgrades, war3map.w3i e tabelas .slk.',
      'feat.test.title': 'Testar mapa com F9',
      'feat.test.desc':
        'Aperte F9 para verificar com o pjass e abrir o Warcraft III instalado na versão escolhida, das versões clássicas ao Reforged. O painel Test output mostra tudo o que o mapa escreve com Preload.',
      'feat.convert.title': 'Converter para Lua e ZINC → vJASS',
      'feat.convert.desc':
        'Converte JASS, vJASS, ZINC e cJass para Lua (WC3 1.31+) com prévia em diff, avisos de revisão manual, modo seguro e opção Include //! import. Nos testes, a saída no jogo foi idêntica entre JASS e Lua. Também transpila ZINC para vJASS.',
      'feat.prod.title': 'Diff, histórico, Git e API',
      'feat.prod.desc':
        'Comparação lado a lado de abas/arquivos, versões anteriores salvas automaticamente, painel Git (stage, commit, histórico), busca e substituição na pasta, divisão do editor, minimapa, cabeçalho fixo e painel de API com natives e BJs da versão.',
      'feat.ai.title': 'Chat de IA opcional e temas',
      'feat.ai.desc':
        'Conecte seu Claude Code, Antigravity CLI ou Codex CLI local via servidor MCP (127.0.0.1) e aceite ou rejeite edições em diff. Temas escuros, interface em 4 idiomas (EN, PT-BR, ES, RU) e atualização automática assinada.',
      'show.diag.title': 'Verificadores reais e diagnósticos de Warcraft III',
      'show.diag.p1':
        'O JassIDE não é um interpretador. Ele roda os binários incluídos de pjass, JassHelper (vJASS e ZINC) e AdicHelper (cJass) direto nos seus arquivos, além de verificação de sintaxe para Lua e AngelScript (.as via UjAPI).',
      'show.diag.p2':
        'Além dos erros de compilação, avisos estáticos pegam handles locais sem null, groups e locations nunca destruídos, riscos de desync em GetLocalPlayer, wait em callback, divisão inteira, loop sem exitwhen e natives inexistentes na versão escolhida.',
      'show.lua.title': 'Converta JASS, vJASS, ZINC e cJass para Lua',
      'show.lua.p1':
        'Migre scripts para Lua do Warcraft III 1.31+ vendo o diff lado a lado antes de gravar. O modo seguro e os avisos destacam o que merece revisão manual, e você também pode transpilar ZINC direto para vJASS.',
      'show.lua.p2':
        'Ative Include //! import para expandir e converter bibliotecas importadas dentro do .lua final. Nos casos de teste de paridade no jogo, a saída em Lua foi idêntica à do JASS.',
      'show.inspect.title': 'Inspecione dados do mapa ou use sua IA local',
      'show.tabs.inspector': 'Inspetor de mapa',
      'show.tabs.chat': 'Chat de IA',
      'show.tabs.settings': 'Configurações',
      'show.inspect.p1':
        'Abra um .w3x ou .w3m direto do disco. O JassIDE lê e grava war3map.j ou war3map.lua dentro do MPQ mantendo a codificação e as quebras de linha, sem depender de programas externos.',
      'show.inspect.p2':
        'Navegue por unidades, itens, habilidades, destrutíveis, buffs, upgrades, war3map.w3i e tabelas .slk em um inspetor binário somente leitura, alimentando o autocomplete de rawcode com os objetos reais do mapa.',
      'show.chat.p1':
        'Se quiser, abra o chat lateral com Claude Code, Antigravity CLI ou Codex CLI já instalados na sua máquina. A IA lê o arquivo aberto por meio de um servidor MCP local em 127.0.0.1.',
      'show.chat.p2':
        'Toda edição sugerida aparece como diff para você aceitar ou rejeitar. Se não usar o chat, o JassIDE nunca se conecta a nenhum serviço de IA.',
      'show.settings.p1':
        'Configure várias instalações do Warcraft III, das versões clássicas (incluindo UjAPI) e 1.31+ até o Reforged, escolha temas escuros e troque a interface entre English, Português, Español e Русский.',
      'show.settings.p2':
        'A verificação de atualizações assinadas pode ser desativada a qualquer momento em Configurações > Atualizações, e nada é baixado sem sua confirmação.',
      'how.title': 'Como funciona',
      'how.lead': 'De abrir um mapa ou pasta de projeto até testar dentro do Warcraft III em três passos diretos.',
      'how.s1.title': 'Abra',
      'how.s1.desc':
        'Abra um mapa .w3x / .w3m direto ou uma pasta de projeto com .jasside.json para carregar suas bibliotecas compartilhadas.',
      'how.s2.title': 'Edite e verifique',
      'how.s2.desc':
        'Escreva em JASS, vJASS, ZINC, cJass, Lua ou AngelScript com navegação F12, autocomplete de rawcode e verificação via pjass, JassHelper e AdicHelper.',
      'how.s3.title': 'Aperte F9',
      'how.s3.desc':
        'O JassIDE valida o código com pjass e abre a versão escolhida do Warcraft III com o mapa, exibindo mensagens de Preload em Test output.',
      'dl.title': 'Download e instalação',
      'dl.intro':
        'Versão portátil para Windows: sem instalador e sem permissão de administrador. Extraia o zip em qualquer pasta e abra JassIDE.exe. pjass, JassHelper e AdicHelper já vêm no pacote.',
      'dl.releaseNotes': 'Notas da versão',
      'dl.req.osLabel': 'Sistema operacional',
      'dl.req.osVal': 'Windows 10 ou Windows 11 (64 bits)',
      'dl.req.wc3Label': 'Warcraft III',
      'dl.req.wc3Val': 'Necessário apenas para testar mapas no jogo com F9',
      'dl.req.toolsLabel': 'Ferramentas incluídas',
      'dl.req.toolsVal': 'pjass, JassHelper e AdicHelper já vêm no zip',
      'dl.req.updatesLabel': 'Atualizações e código',
      'dl.req.updatesVal':
        'O próprio programa avisa quando há uma versão nova assinada (só baixa se você aceitar). O código-fonte não é público; o repositório de releases hospeda apenas os binários.',
      'dl.ss.title': 'Primeira execução e Windows SmartScreen',
      'dl.ss.notice':
        'O Windows SmartScreen pode exibir "O Windows protegeu o computador" porque o aplicativo ainda não possui assinatura de código. Clique em "Mais informações" → "Executar assim mesmo".',
      'dl.ss.step1': 'Baixe o zip portátil e extraia em qualquer pasta do computador.',
      'dl.ss.step2': 'Abra JassIDE.exe. Se o SmartScreen exibir "O Windows protegeu o computador", clique em "Mais informações".',
      'dl.ss.step3': 'Clique em "Executar assim mesmo" para abrir o JassIDE.',
      'faq.title': 'Perguntas frequentes',
      'faq.q1': 'O JassIDE é um interpretador?',
      'faq.a1':
        'Não. O JassIDE não executa JASS, vJASS nem Lua por conta própria. Ele usa o pjass incluído (junto com JassHelper para vJASS/ZINC e AdicHelper para cJass) para verificar o código e abre o seu Warcraft III instalado ao apertar F9.',
      'faq.q2': 'Funciona com Warcraft III: Reforged?',
      'faq.a2':
        'Sim. Você pode configurar várias versões do Warcraft III, das clássicas (incluindo UjAPI) e 1.31+ até o Reforged. A verificação, o painel de API de natives, os avisos de versão e o teste com F9 seguem a versão selecionada.',
      'faq.q3': 'Precisa de internet ou envia meu código para algum lugar?',
      'faq.a3':
        'Seu código nunca sai da sua máquina por conta própria. O JassIDE só acessa a internet para duas coisas: verificar atualizações no GitHub ao iniciar (você pode desligar em Configurações > Atualizações) e o chat de IA, se você optar por usá-lo (ele fala com a ferramenta de IA que você instalou).',
      'faq.q4': 'Como funcionam as atualizações?',
      'faq.a4':
        'Ao iniciar, o JassIDE consulta o GitHub Releases e mostra um aviso discreto quando há versão nova. As atualizações são assinadas e só são baixadas quando você aceita. É possível desativar a checagem em Configurações > Atualizações.',
      'faq.q5': 'Quais idiomas são suportados?',
      'faq.a5':
        'A interface está disponível em 4 idiomas: English, Português, Español e Русский. Para scripts, o JassIDE suporta JASS, vJASS, ZINC, cJass, Lua (1.31+) e AngelScript (.as via UjAPI).',
      'faq.q6': 'Onde relato um bug?',
      'faq.a6Prefix': 'Abra uma issue no repositório de releases:',
      'faq.a6Suffix': 'Se possível, informe a versão do Warcraft III e inclua um trecho curto de código ou mapa para reproduzir.',
      'footer.madeBy': 'Feito por nuzamacuxe.',
      'footer.thanksLabel': 'Agradecimentos:',
      'footer.thanksList':
        "pjass (lep/pjass), JassHelper e vJASS (Vexorian), clijasshelper (JassHelper de linha de comando), AdicHelper (cJass), SFmpq (usado pelo AdicHelper), UjAPI e WC3_AngelScript, Devo's Map Doctor (leitura de MPQ/CASC/SLK, MIT), StormLib, Monaco Editor, fontes JetBrains Mono e Cinzel.",
      'footer.legal':
        'Não é afiliado nem endossado pela Blizzard Entertainment. Warcraft é marca registrada da Blizzard Entertainment.',
    },

    es: {
      metaTitle: 'JassIDE: Editor de código para scripting de mapas de Warcraft III',
      metaDescription:
        'Un editor de código moderno para scripting de mapas de Warcraft III: escribe, verifica, convierte y prueba JASS, vJASS, ZINC, cJass, Lua y AngelScript sin salir de una sola ventana.',
      skip: 'Saltar al contenido principal',
      'nav.features': 'Funciones',
      'nav.showcase': 'Destacados',
      'nav.workflow': 'Cómo funciona',
      'nav.download': 'Descargar',
      'nav.faq': 'FAQ',
      'cta.download': 'Descargar para Windows',
      'cta.reportBug': 'Reportar un error',
      'hero.title': 'Scripting de Warcraft III en una sola ventana',
      'hero.subtitle':
        'Un editor de código moderno para mapas de Warcraft III: escribe, verifica, convierte y prueba JASS, vJASS y Lua sin salir de la misma ventana.',
      'hero.seeFeatures': 'Ver funciones',
      'hero.meta':
        'Windows 10 / 11 (64 bits) · Zip portátil · Incluye pjass, JassHelper y AdicHelper · Verifica con pjass y abre Warcraft III para probar',
      'screen.heroAlt':
        'Editor principal de JassIDE con código vJASS, colores semánticos, autocompletado de rawcode y estado de librerías del proyecto',
      'screen.heroCaption': 'Editor: colores semánticos, autocompletado de rawcode y librerías del proyecto',
      'screen.diagAlt':
        'Panel de diagnósticos de JassIDE mostrando incompatibilidad de versión, riesgo de desync en GetLocalPlayer, wait en callback y fuga de location',
      'screen.diagCaption': 'Diagnósticos: pjass, fugas de memoria, riesgos de desync y control de versión',
      'screen.luaAlt':
        'Vista previa diff lado a lado en JassIDE convirtiendo una struct vJASS con //! import a Lua de Warcraft III 1.31+',
      'screen.luaCaption': 'Conversión: JASS / vJASS / ZINC / cJass a Lua 1.31+ con vista previa diff',
      'screen.inspectAlt':
        'Inspector binario de solo lectura de JassIDE mostrando unidades personalizadas y rawcodes de war3map.w3u',
      'screen.inspectCaption': 'Inspector de mapa: tablas .w3u/.w3a/.w3t/.w3i y .slk de solo lectura',
      'screen.chatAlt':
        'Panel opcional de chat de IA en JassIDE proponiendo cambios como diff mediante servidor MCP local en 127.0.0.1',
      'screen.chatCaption': 'Chat de IA opcional: Claude Code, Antigravity CLI y Codex CLI vía MCP local',
      'screen.settingsAlt':
        'Ajustes de JassIDE mostrando temas oscuros, 4 idiomas, versiones de Warcraft III y actualizaciones opcionales',
      'screen.settingsCaption': 'Ajustes: temas oscuros, 4 idiomas, versiones de WC3 y actualizaciones',
      'features.title': 'Diseñado para scripting de WC3',
      'features.lead':
        'JASS, vJASS, ZINC, cJass, Lua y AngelScript (vía UjAPI) en Monaco con acceso directo a MPQ y verificadores incluidos.',
      'feat.editor.title': 'Editor Monaco y rawcodes',
      'feat.editor.desc':
        'Resaltado de sintaxis, hover, F12 a definición, Callers, renombrar símbolo, extraer función, correcciones rápidas, paleta de comandos (Ctrl+Shift+P), colores semánticos (locales/parámetros/globales), autocompletado de rawcode y conversor rawcode ↔ número.',
      'feat.projects.title': 'Proyectos multiarchivo',
      'feat.projects.desc':
        'Abre una carpeta con .jasside.json para que pjass verifique las librerías junto con cada archivo, con insignia de librerías activas. F12, referencias, renombrar, autocompletado de structs entre archivos y enlaces clicables en //! import, include y #include.',
      'feat.check.title': 'Verificación y avisos WC3',
      'feat.check.desc':
        'pjass, JassHelper y AdicHelper integrados, más verificación de sintaxis Lua y AngelScript. Detecta fugas de handles/groups/locations, desync en GetLocalPlayer, wait en callbacks, división entera, bucles sin exitwhen y nombres ausentes en la versión.',
      'feat.maps.title': '.w3x / .w3m directo e Inspector',
      'feat.maps.desc':
        'Abre y guarda war3map.j o war3map.lua dentro del MPQ sin herramientas externas, manteniendo codificación y saltos de línea. Inspector de solo lectura para unidades, objetos, habilidades, destructibles, buffs, mejoras, war3map.w3i y tablas .slk.',
      'feat.test.title': 'Probar mapas con F9',
      'feat.test.desc':
        'Pulsa F9 para verificar con pjass y abrir tu Warcraft III en la versión elegida, desde versiones clásicas hasta Reforged. El panel Test output muestra lo que el mapa escribe con Preload.',
      'feat.convert.title': 'Convertir a Lua y ZINC → vJASS',
      'feat.convert.desc':
        'Convierte JASS, vJASS, ZINC y cJass a Lua (WC3 1.31+) con vista previa diff, avisos de revisión manual, modo seguro y expansión de Include //! import. En las pruebas, la salida en el juego fue idéntica entre JASS y Lua. También transpila ZINC a vJASS.',
      'feat.prod.title': 'Diff, historial, Git y API',
      'feat.prod.desc':
        'Comparación lado a lado de pestañas/archivos, versiones anteriores guardadas automáticamente, panel Git (stage, commit, historial), búsqueda y reemplazo en carpeta, editor dividido, minimapa, cabecera fija y panel API con todas las natives y BJ.',
      'feat.ai.title': 'Chat de IA opcional y temas',
      'feat.ai.desc':
        'Usa tu Claude Code, Antigravity CLI o Codex CLI local vía MCP (127.0.0.1) y acepta o rechaza cambios como diff. Incluye temas oscuros, interfaz en 4 idiomas (EN, PT-BR, ES, RU) y actualizaciones firmadas.',
      'show.diag.title': 'Verificadores reales y diagnósticos de Warcraft III',
      'show.diag.p1':
        'JassIDE no es un intérprete. Ejecuta directamente los binarios incluidos de pjass, JassHelper (vJASS y ZINC) y AdicHelper (cJass), además de verificación de sintaxis para Lua y AngelScript (.as vía UjAPI).',
      'show.diag.p2':
        'Además de los errores de compilación, detecta handles locales sin null, groups o locations sin destruir, riesgos de desync con GetLocalPlayer, wait dentro de callbacks, división entera, bucles sin exitwhen y natives ausentes en la versión elegida.',
      'show.lua.title': 'Migra JASS, vJASS, ZINC y cJass a Lua',
      'show.lua.p1':
        'Convierte scripts a Lua de Warcraft III 1.31+ revisando el diff lado a lado antes de guardar. El modo seguro y los avisos marcan lo que requiere revisión manual, y también puedes transpilar ZINC a vJASS.',
      'show.lua.p2':
        'Activa Include //! import para expandir y convertir librerías importadas dentro del archivo .lua final. En los casos de prueba dentro del juego, el resultado en Lua coincidió exactamente con JASS.',
      'show.inspect.title': 'Inspecciona datos del mapa o usa tu CLI de IA local',
      'show.tabs.inspector': 'Inspector de mapa',
      'show.tabs.chat': 'Chat de IA',
      'show.tabs.settings': 'Ajustes',
      'show.inspect.p1':
        'Abre un archivo .w3x o .w3m directamente. JassIDE edita war3map.j o war3map.lua dentro del MPQ conservando la codificación y los saltos de línea, sin programas MPQ externos.',
      'show.inspect.p2':
        'Explora unidades, objetos, habilidades, destructibles, buffs, mejoras, war3map.w3i y tablas .slk en un inspector binario de solo lectura que alimenta el autocompletado de rawcodes del editor.',
      'show.chat.p1':
        'Abre de forma opcional el chat lateral con Claude Code, Antigravity CLI o Codex CLI ya instalados en tu equipo. El asistente lee el archivo abierto mediante un servidor MCP local en 127.0.0.1.',
      'show.chat.p2':
        'Cada cambio propuesto aparece como un diff que aceptas o rechazas explícitamente. Si no usas el chat, JassIDE no se conecta a ningún servicio de IA.',
      'show.settings.p1':
        'Configura varias instalaciones de Warcraft III desde versiones clásicas (con UjAPI) y 1.31+ hasta Reforged, elige temas oscuros y cambia la interfaz entre English, Português, Español y Русский.',
      'show.settings.p2':
        'La comprobación de actualizaciones firmadas puede desactivarse en Ajustes > Actualizaciones y las descargas solo comienzan cuando las aceptas.',
      'how.title': 'Cómo funciona',
      'how.lead': 'Desde abrir un mapa o carpeta de scripts hasta probarlo en Warcraft III en tres pasos directos.',
      'how.s1.title': 'Abre',
      'how.s1.desc':
        'Abre un mapa .w3x / .w3m directamente o una carpeta de proyecto con .jasside.json para cargar tus librerías compartidas.',
      'how.s2.title': 'Edita y verifica',
      'how.s2.desc':
        'Escribe en JASS, vJASS, ZINC, cJass, Lua o AngelScript con navegación F12, autocompletado de rawcode y verificación integrada de pjass, JassHelper y AdicHelper.',
      'how.s3.title': 'Pulsa F9',
      'how.s3.desc':
        'JassIDE verifica el código con pjass y lanza la versión de Warcraft III elegida con tu mapa, mostrando mensajes de Preload en Test output.',
      'dl.title': 'Descarga e instalación',
      'dl.intro':
        'Versión portátil para Windows: sin instalador y sin permisos de administrador. Extrae el zip en cualquier carpeta y abre JassIDE.exe. pjass, JassHelper y AdicHelper ya vienen incluidos.',
      'dl.releaseNotes': 'Notas de versión',
      'dl.req.osLabel': 'Sistema operativo',
      'dl.req.osVal': 'Windows 10 o Windows 11 (64 bits)',
      'dl.req.wc3Label': 'Warcraft III',
      'dl.req.wc3Val': 'Solo necesario si deseas probar mapas en el juego con F9',
      'dl.req.toolsLabel': 'Herramientas incluidas',
      'dl.req.toolsVal': 'pjass, JassHelper y AdicHelper incluidos en el zip',
      'dl.req.updatesLabel': 'Actualizaciones y código',
      'dl.req.updatesVal':
        'JassIDE te avisa cuando hay una versión firmada nueva (solo descarga si aceptas). El código fuente no es público; el repositorio de releases solo aloja binarios.',
      'dl.ss.title': 'Primer inicio y Windows SmartScreen',
      'dl.ss.notice':
        'Windows SmartScreen puede mostrar "Windows protegió su PC" porque la aplicación aún no está firmada con certificado de código. Haz clic en "Más información" → "Ejecutar de todas formas".',
      'dl.ss.step1': 'Descarga el zip portátil y extráelo en cualquier carpeta de tu PC.',
      'dl.ss.step2': 'Abre JassIDE.exe. Si SmartScreen muestra "Windows protegió su PC", haz clic en "Más información".',
      'dl.ss.step3': 'Haz clic en "Ejecutar de todas formas" para iniciar JassIDE.',
      'faq.title': 'Preguntas frecuentes',
      'faq.q1': '¿JassIDE es un intérprete?',
      'faq.a1':
        'No. JassIDE no ejecuta JASS, vJASS ni Lua por sí mismo. Utiliza el pjass incluido (junto con JassHelper para vJASS/ZINC y AdicHelper para cJass) para comprobar tus scripts y lanza tu Warcraft III instalado al pulsar F9.',
      'faq.q2': '¿Funciona con Warcraft III: Reforged?',
      'faq.a2':
        'Sí. Puedes configurar varias versiones de Warcraft III desde compilaciones clásicas (incluyendo UjAPI) y 1.31+ hasta Reforged. La verificación, la API de natives, los avisos de compatibilidad y las pruebas con F9 siguen la versión elegida.',
      'faq.q3': '¿Necesita internet o envía mi código a algún sitio?',
      'faq.a3':
        'Tu código nunca sale de tu máquina por sí solo. JassIDE solo se conecta a internet para dos cosas: comprobar actualizaciones en GitHub al iniciar (puedes desactivarlo en Ajustes > Actualizaciones) y el chat de IA, si eliges usarlo (habla con la herramienta de IA que instalaste).',
      'faq.q4': '¿Cómo funcionan las actualizaciones?',
      'faq.a4':
        'Al abrirse, JassIDE comprueba GitHub Releases y muestra un aviso discreto si existe una versión nueva. Las actualizaciones están firmadas criptográficamente y solo se descargan cuando aceptas. Puedes desactivarlo en Ajustes > Actualizaciones.',
      'faq.q5': '¿Qué idiomas soporta?',
      'faq.a5':
        'La interfaz está disponible en 4 idiomas: English, Português, Español y Русский. Para scripting, JassIDE soporta JASS, vJASS, ZINC, cJass, Lua (1.31+) y AngelScript (.as vía UjAPI).',
      'faq.q6': '¿Dónde reporto un error?',
      'faq.a6Prefix': 'Abre un issue en el repositorio de releases:',
      'faq.a6Suffix': 'Si es posible, incluye tu versión de Warcraft III y un fragmento corto de código o mapa para reproducirlo.',
      'footer.madeBy': 'Hecho por nuzamacuxe.',
      'footer.thanksLabel': 'Agradecimientos:',
      'footer.thanksList':
        "pjass (lep/pjass), JassHelper y vJASS (Vexorian), clijasshelper (JassHelper de línea de comandos), AdicHelper (cJass), SFmpq (usado por AdicHelper), UjAPI y WC3_AngelScript, Devo's Map Doctor (lectura MPQ/CASC/SLK, MIT), StormLib, Monaco Editor, fuentes JetBrains Mono y Cinzel.",
      'footer.legal':
        'No afiliado ni respaldado por Blizzard Entertainment. Warcraft es una marca registrada de Blizzard Entertainment.',
    },

    ru: {
      metaTitle: 'JassIDE: Редактор кода для скриптов карт Warcraft III',
      metaDescription:
        'Современный редактор кода для карт Warcraft III: пишите, проверяйте, конвертируйте и тестируйте JASS, vJASS, ZINC, cJass, Lua и AngelScript в одном окне.',
      skip: 'Перейти к основному содержимому',
      'nav.features': 'Возможности',
      'nav.showcase': 'Обзор',
      'nav.workflow': 'Как это работает',
      'nav.download': 'Скачать',
      'nav.faq': 'FAQ',
      'cta.download': 'Скачать для Windows',
      'cta.reportBug': 'Сообщить об ошибке',
      'hero.title': 'Скриптинг карт Warcraft III в одном окне',
      'hero.subtitle':
        'Современный редактор кода для карт Warcraft III: пишите, проверяйте, конвертируйте и тестируйте JASS, vJASS и Lua, не выходя из одного окна.',
      'hero.seeFeatures': 'Смотреть возможности',
      'hero.meta':
        'Windows 10 / 11 (64-bit) · Портативный zip · Встроенные pjass, JassHelper и AdicHelper · Проверяет через pjass и запускает Warcraft III для теста',
      'screen.heroAlt':
        'Главный редактор JassIDE с кодом vJASS, семантической подсветкой переменных, автодополнением rawcode и статусом библиотек проекта',
      'screen.heroCaption': 'Редактор: семантические цвета, автодополнение rawcode и библиотеки проекта',
      'screen.diagAlt':
        'Панель диагностики JassIDE с ошибкой версии игры, риском десинхронизации GetLocalPlayer, wait в колбэке и утечкой location',
      'screen.diagCaption': 'Диагностика: pjass, утечки, риски десинхронизации и проверка версии игры',
      'screen.luaAlt':
        'Предпросмотр diff в JassIDE при конвертации структуры vJASS с //! import в Lua для Warcraft III 1.31+',
      'screen.luaCaption': 'Конвертер: JASS / vJASS / ZINC / cJass в Lua 1.31+ с предпросмотром diff',
      'screen.inspectAlt':
        'Инспектор бинарных данных карты JassIDE (только чтение) с юнитами и rawcode из war3map.w3u',
      'screen.inspectCaption': 'Инспектор карты: таблицы .w3u/.w3a/.w3t/.w3i и .slk только для чтения',
      'screen.chatAlt':
        'Необязательная боковая панель ИИ-чата JassIDE с предложением правок в виде diff через локальный MCP-сервер 127.0.0.1',
      'screen.chatCaption': 'Опциональный ИИ-чат: Claude Code, Antigravity CLI и Codex CLI через локальный MCP',
      'screen.settingsAlt':
        'Настройки JassIDE: тёмные темы, 4 языка интерфейса, версии Warcraft III и обновления по подтверждению',
      'screen.settingsCaption': 'Настройки: тёмные темы, 4 языка, версии WC3 и обновления',
      'features.title': 'Всё нужное для скриптинга WC3',
      'features.lead':
        'JASS, vJASS, ZINC, cJass, Lua и AngelScript (через UjAPI) на базе Monaco с прямой работой с MPQ и встроенными проверками.',
      'feat.editor.title': 'Редактор Monaco и rawcode',
      'feat.editor.desc':
        'Подсветка синтаксиса, hover, F12 к определению, Callers, переименование, извлечение функции, быстрые исправления, палитра команд (Ctrl+Shift+P), семантические цвета (локальные/параметры/глобальные), автодополнение rawcode и конвертер rawcode ↔ число.',
      'feat.projects.title': 'Многофайловые проекты',
      'feat.projects.desc':
        'Откройте папку с .jasside.json, чтобы pjass проверял библиотеки вместе с каждым файлом (с индикатором числа библиотек). Межфайловые F12, ссылки, переименование, автодополнение struct и кликабельные //! import, include и #include.',
      'feat.check.title': 'Проверка и предупреждения WC3',
      'feat.check.desc':
        'Встроенные pjass, JassHelper, AdicHelper, а также проверка синтаксиса Lua и AngelScript. Находит утечки handle/group/location, риск десинхронизации GetLocalPlayer, wait в колбэках, целочисленное деление, циклы без exitwhen и отсутствующие в версии функции.',
      'feat.maps.title': 'Прямая работа с .w3x / .w3m',
      'feat.maps.desc':
        'Открывает и сохраняет war3map.j или war3map.lua прямо внутри MPQ без сторонних утилит, сохраняя кодировку и переводы строк. Инспектор только для чтения: юниты, предметы, способности, декорации, баффы, улучшения, war3map.w3i и таблицы .slk.',
      'feat.test.title': 'Тест карты по F9',
      'feat.test.desc':
        'Нажмите F9 для проверки через pjass и запуска выбранной версии Warcraft III (от классики до Reforged) с вашей картой. Панель Test output показывает всё, что карта пишет через Preload.',
      'feat.convert.title': 'Конвертация в Lua и ZINC → vJASS',
      'feat.convert.desc':
        'Конвертирует JASS, vJASS, ZINC и cJass в Lua (WC3 1.31+) с предпросмотром diff, предупреждениями для ручной проверки, безопасным режимом и опцией Include //! import. В тестах вывод в игре полностью совпал между JASS и Lua. Также транспилирует ZINC в vJASS.',
      'feat.prod.title': 'Diff, история, Git и API',
      'feat.prod.desc':
        'Сравнение вкладок и файлов рядом, автосохранение прошлых версий файлов, панель Git (stage, commit, история), поиск и замена по папке, разделение редактора, миникарта, sticky scroll и панель API со всеми natives и BJ версии.',
      'feat.ai.title': 'Опциональный ИИ-чат и темы',
      'feat.ai.desc':
        'Боковой чат с установленными Claude Code, Antigravity CLI и Codex CLI через локальный MCP-сервер (127.0.0.1) с правками в виде diff. Тёмные темы, 4 языка интерфейса (EN, PT-BR, ES, RU) и подписанные обновления.',
      'show.diag.title': 'Настоящие компиляторы и диагностика Warcraft III',
      'show.diag.p1':
        'JassIDE не является интерпретатором. Он запускает встроенные pjass, JassHelper (vJASS и ZINC) и AdicHelper (cJass) прямо на ваших файлах, а также проверяет синтаксис Lua и AngelScript (.as через UjAPI).',
      'show.diag.p2':
        'Помимо ошибок компиляции, статический анализ находит незанулённые handle-переменные, неразрушенные group/location, риски десинхронизации GetLocalPlayer, wait в колбэках, целочисленное деление, циклы без exitwhen и natives, которых нет в выбранной версии игры.',
      'show.lua.title': 'Конвертация JASS, vJASS, ZINC и cJass в Lua',
      'show.lua.p1':
        'Переводите скрипты на Lua для Warcraft III 1.31+ с предпросмотром diff до сохранения. Безопасный режим и предупреждения отмечают места для ручной проверки, а ZINC можно транспилировать прямо в vJASS.',
      'show.lua.p2':
        'Опция Include //! import разворачивает и конвертирует подключённые библиотеки в итоговый .lua файл. В наших игровых тестах на паритет вывод Lua полностью совпал с JASS.',
      'show.inspect.title': 'Инспектор данных карты и локальный ИИ-чат',
      'show.tabs.inspector': 'Инспектор карты',
      'show.tabs.chat': 'ИИ-чат',
      'show.tabs.settings': 'Настройки',
      'show.inspect.p1':
        'Открывайте .w3x или .w3m напрямую. JassIDE редактирует war3map.j или war3map.lua прямо в MPQ, сохраняя кодировку и переводы строк без внешних MPQ-инструментов.',
      'show.inspect.p2':
        'Просматривайте юнитов, предметы, способности, декорации, баффы, улучшения, war3map.w3i и таблицы .slk в бинарном инспекторе (только чтение), который также питает автодополнение rawcode.',
      'show.chat.p1':
        'При желании откройте боковой чат с уже установленным Claude Code, Antigravity CLI или Codex CLI. Ассистент видит открытый файл через локальный MCP-сервер на 127.0.0.1.',
      'show.chat.p2':
        'Каждая правка предлагается как diff, который вы принимаете или отклоняете. Если не открывать чат, JassIDE никуда не подключается.',
      'show.settings.p1':
        'Настройте несколько установок Warcraft III от классических версий (включая UjAPI) и 1.31+ до Reforged, выберите тёмную тему и переключите интерфейс между English, Português, Español и Русский.',
      'show.settings.p2':
        'Проверку подписанных обновлений можно отключить в Настройки > Обновления, а загрузка никогда не начинается без вашего согласия.',
      'how.title': 'Как это работает',
      'how.lead': 'От открытия карты или папки проекта до запуска в Warcraft III за три шага.',
      'how.s1.title': 'Откройте',
      'how.s1.desc':
        'Откройте карту .w3x / .w3m напрямую или папку проекта с .jasside.json, чтобы общие библиотеки подключались автоматически.',
      'how.s2.title': 'Пишите и проверяйте',
      'how.s2.desc':
        'Пишите на JASS, vJASS, ZINC, cJass, Lua или AngelScript с переходом по F12, автодополнением rawcode и проверками pjass, JassHelper и AdicHelper.',
      'how.s3.title': 'Нажмите F9',
      'how.s3.desc':
        'JassIDE проверит код через pjass и запустит выбранную версию Warcraft III с картой, выводя логи Preload в панель Test output.',
      'dl.title': 'Скачать и установить',
      'dl.intro':
        'Портативная сборка для Windows: без установщика и без прав администратора. Распакуйте zip в любую папку и запустите JassIDE.exe. pjass, JassHelper и AdicHelper уже в комплекте.',
      'dl.releaseNotes': 'Список изменений',
      'dl.req.osLabel': 'Операционная система',
      'dl.req.osVal': 'Windows 10 или Windows 11 (64-bit)',
      'dl.req.wc3Label': 'Warcraft III',
      'dl.req.wc3Val': 'Нужен только для тестирования карт в игре по F9',
      'dl.req.toolsLabel': 'В комплекте',
      'dl.req.toolsVal': 'pjass, JassHelper и AdicHelper уже находятся в архиве',
      'dl.req.updatesLabel': 'Обновления и исходный код',
      'dl.req.updatesVal':
        'Программа сама сообщает о выходе подписанного обновления (скачивает только после подтверждения). Исходный код закрыт; в репозитории релизов публикуются только бинарные сборки.',
      'dl.ss.title': 'Первый запуск и Windows SmartScreen',
      'dl.ss.notice':
        'Windows SmartScreen может показать «Система Windows защитила ваш компьютер», так как приложение пока не подписано сертификатом. Нажмите «Подробнее» → «Выполнить в любом случае».',
      'dl.ss.step1': 'Скачайте портативный zip-архив и распакуйте его в любую папку.',
      'dl.ss.step2': 'Запустите JassIDE.exe. Если SmartScreen покажет «Система Windows защитила ваш компьютер», нажмите «Подробнее».',
      'dl.ss.step3': 'Нажмите «Выполнить в любом случае», чтобы открыть JassIDE.',
      'faq.title': 'Частые вопросы',
      'faq.q1': 'Является ли JassIDE интерпретатором?',
      'faq.a1':
        'Нет. JassIDE сам не исполняет JASS, vJASS или Lua. Для проверки кода используются встроенные pjass, JassHelper (vJASS/ZINC) и AdicHelper (cJass), а для тестирования по F9 запускается установленный у вас Warcraft III.',
      'faq.q2': 'Работает ли с Warcraft III: Reforged?',
      'faq.a2':
        'Да. Можно настроить несколько версий Warcraft III от классических сборок (включая UjAPI) и 1.31+ до Reforged. Проверка кода, панель API natives, предупреждения совместимости и тест по F9 подстраиваются под выбранную версию.',
      'faq.q3': 'Нужен ли интернет и отправляется ли мой код куда-нибудь?',
      'faq.a3':
        'Ваш код никогда не покидает ваш компьютер сам по себе. JassIDE выходит в сеть только ради двух вещей: проверки обновлений на GitHub при запуске (можно отключить в Настройки > Обновления) и ИИ-чата, если вы решите им пользоваться (он обращается к установленному вами ИИ-инструменту).',
      'faq.q4': 'Как работают обновления?',
      'faq.a4':
        'При запуске JassIDE проверяет GitHub Releases и показывает ненавязчивое уведомление при наличии новой версии. Обновления криптографически подписаны и загружаются только после вашего согласия. Автопроверку можно отключить в Настройки > Обновления.',
      'faq.q5': 'Какие языки поддерживаются?',
      'faq.a5':
        'Интерфейс переведён на 4 языка: English, Português, Español и Русский. Для скриптинга поддерживаются JASS, vJASS, ZINC, cJass, Lua (1.31+) и AngelScript (.as через UjAPI).',
      'faq.q6': 'Куда сообщать об ошибках?',
      'faq.a6Prefix': 'Откройте issue в репозитории релизов:',
      'faq.a6Suffix': 'По возможности укажите версию Warcraft III и приложите короткий фрагмент кода или карту для воспроизведения.',
      'footer.madeBy': 'Создано nuzamacuxe.',
      'footer.thanksLabel': 'Благодарности:',
      'footer.thanksList':
        "pjass (lep/pjass), JassHelper и vJASS (Vexorian), clijasshelper (консольный JassHelper), AdicHelper (cJass), SFmpq (используется в AdicHelper), UjAPI и WC3_AngelScript, Devo's Map Doctor (чтение MPQ/CASC/SLK, MIT), StormLib, Monaco Editor, шрифты JetBrains Mono и Cinzel.",
      'footer.legal':
        'Не связано с Blizzard Entertainment и не одобрено ею. Warcraft является товарным знаком Blizzard Entertainment.',
    },
  };

  var VIEW_META = {
    inspector: {
      src: 'assets/screens/inspector.png',
      altKey: 'screen.inspectAlt',
      captionKey: 'screen.inspectCaption',
    },
    chat: {
      src: 'assets/screens/chat.png',
      altKey: 'screen.chatAlt',
      captionKey: 'screen.chatCaption',
    },
    settings: {
      src: 'assets/screens/settings.png',
      altKey: 'screen.settingsAlt',
      captionKey: 'screen.settingsCaption',
    },
  };

  var currentLang = 'en';

  function detectInitialLang() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (_err) {
      // Ignore storage access errors in private contexts
    }

    var nav = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    if (nav.indexOf('pt') === 0) return 'pt-BR';
    if (nav.indexOf('es') === 0) return 'es';
    if (nav.indexOf('ru') === 0) return 'ru';
    return 'en';
  }

  function applyLang(lang, persist) {
    if (SUPPORTED.indexOf(lang) === -1) lang = 'en';
    currentLang = lang;
    var dict = TRANSLATIONS[lang] || TRANSLATIONS.en;

    document.documentElement.lang = lang;
    if (dict.metaTitle) document.title = dict.metaTitle;

    var descEl = document.querySelector('meta[name="description"]');
    if (descEl && dict.metaDescription) {
      descEl.setAttribute('content', dict.metaDescription);
    }

    var textNodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < textNodes.length; i++) {
      var key = textNodes[i].getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        textNodes[i].textContent = dict[key];
      }
    }

    var altNodes = document.querySelectorAll('[data-i18n-alt]');
    for (var j = 0; j < altNodes.length; j++) {
      var altKey = altNodes[j].getAttribute('data-i18n-alt');
      if (dict[altKey] !== undefined) {
        altNodes[j].setAttribute('alt', dict[altKey]);
      }
    }

    var buttons = document.querySelectorAll('.lang-opt');
    for (var k = 0; k < buttons.length; k++) {
      var isCurrent = buttons[k].getAttribute('data-lang') === lang;
      buttons[k].setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
    }

    if (persist) {
      try {
        window.localStorage.setItem(STORAGE_KEY, lang);
      } catch (_err) {
        // Ignore storage write errors
      }
    }
  }

  // Header scroll state for clean separation once past hero top
  function initHeader() {
    var header = document.getElementById('site-header');
    if (!header) return;

    function syncScroll() {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }
    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
  }

  // Mobile navigation drawer
  function initMobileNav() {
    var toggle = document.getElementById('menu-toggle');
    var nav = document.getElementById('main-nav');
    if (!toggle || !nav) return;

    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    toggle.addEventListener('click', function () {
      setOpen(!nav.classList.contains('is-open'));
    });

    nav.addEventListener('click', function (ev) {
      if (ev.target && ev.target.tagName === 'A') {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Strip 3 workspace view switcher (Map Inspector / AI Chat / Settings)
  function initShowcaseTabs() {
    var container = document.getElementById('inspector-showcase');
    if (!container) return;

    var tabs = Array.prototype.slice.call(container.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(container.querySelectorAll('[data-view-panel]'));
    var img = document.getElementById('showcase-switch-img');
    var trigger = document.getElementById('showcase-switch-trigger');
    var mediaPanel = document.getElementById('panel-media');

    function activate(tab) {
      var view = tab.getAttribute('data-view');
      var meta = VIEW_META[view];
      if (!meta) return;

      tabs.forEach(function (t) {
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });

      panels.forEach(function (p) {
        p.hidden = p.getAttribute('data-view-panel') !== view;
      });

      var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      if (img) {
        img.src = meta.src;
        img.setAttribute('data-i18n-alt', meta.altKey);
        if (dict[meta.altKey]) img.alt = dict[meta.altKey];
      }
      if (trigger) {
        trigger.setAttribute('data-lightbox', meta.src);
        trigger.setAttribute('data-caption-key', meta.captionKey);
      }
      if (mediaPanel) {
        mediaPanel.setAttribute('aria-labelledby', tab.id);
      }
    }

    tabs.forEach(function (tab, index) {
      tab.addEventListener('click', function () {
        activate(tab);
      });

      tab.addEventListener('keydown', function (ev) {
        var nextIndex = -1;
        if (ev.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        else if (ev.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (ev.key === 'Home') nextIndex = 0;
        else if (ev.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex !== -1) {
          ev.preventDefault();
          tabs[nextIndex].focus();
          activate(tabs[nextIndex]);
        }
      });
    });
  }

  // Native <dialog> lightbox for inspecting full-size screenshots
  function initLightbox() {
    var dialog = document.getElementById('lightbox');
    var dialogImg = document.getElementById('lightbox-img');
    var dialogCaption = document.getElementById('lightbox-caption');
    var closeBtn = document.getElementById('lightbox-close');
    if (!dialog || !dialogImg || typeof dialog.showModal !== 'function') return;

    var triggers = document.querySelectorAll('[data-lightbox]');
    for (var i = 0; i < triggers.length; i++) {
      triggers[i].addEventListener('click', function () {
        var src = this.getAttribute('data-lightbox');
        var captionKey = this.getAttribute('data-caption-key');
        var nestedImg = this.querySelector('img');
        var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;

        dialogImg.src = src;
        dialogImg.alt = nestedImg ? nestedImg.alt : '';
        if (dialogCaption) {
          dialogCaption.textContent = (captionKey && dict[captionKey]) || '';
        }
        dialog.showModal();
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        dialog.close();
      });
    }

    dialog.addEventListener('click', function (ev) {
      if (ev.target === dialog) {
        dialog.close();
      }
    });
  }

  // Wire language switcher buttons
  function initLangSwitcher() {
    var buttons = document.querySelectorAll('.lang-opt');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function () {
        applyLang(this.getAttribute('data-lang'), true);
      });
    }
    applyLang(detectInitialLang(), false);
  }

  initHeader();
  initMobileNav();
  initLangSwitcher();
  initShowcaseTabs();
  initLightbox();
})();
