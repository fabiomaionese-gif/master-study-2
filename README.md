# MASTER STUDY 2.0

Aplicação Web responsiva, individual, dark, local-first e instalável como PWA.

## Tecnologias
- HTML5, CSS3 e JavaScript sem framework obrigatório.
- IndexedDB para dados locais.
- Service Worker para cache/offline.
- PWA para instalação no Android.
- Hospedagem estática HTTPS (ex.: GitHub Pages).

## Executar
Abra `index.html` em um servidor local ou publique os arquivos em hospedagem HTTPS. Para instalar como PWA, use Chrome no Android e escolha "Instalar app" ou "Adicionar à tela inicial", conforme a opção exibida.

## Funcionalidades nesta versão
- Dashboard com indicadores.
- Cadastro de concursos e seleção de concurso ativo.
- Cadastro de disciplinas e pontuação Pareto configurável.
- Registro de sessões com revisões automáticas em 1, 7, 15 e 30 dias.
- Cadastro, edição, resolução e histórico de tentativas de questões.
- Agenda de revisões.
- Cronograma semanal sugerido por prioridades Pareto, assuntos do edital, dias e horas disponíveis.
- Cadastro de assuntos do edital por disciplina.
- Relatórios de tempo e acertos.
- Exportação e restauração de backup JSON.

## Banco local
IndexedDB `master-study-2`, stores: exams, subjects, sessions, questions, attempts, reviews, settings.

## Limitações conhecidas desta versão
- Os dados permanecem no navegador/aparelho; não há sincronização em nuvem.
- A importação de edital PDF, extração automática de questões, flashcards, notas e importação automática de PDF e flashcards são módulos de próximas versões. O cronograma semanal usa os assuntos cadastrados manualmente.
- A pontuação Pareto usa pesos iniciais e depende de dados informados pelo estudante; não prevê incidência de prova.
- Esta versão foi validada sintaticamente, mas ainda precisa de testes funcionais em navegador Android real.


## Versão 2.2
- Permite definir horas semanais individualmente por disciplina no Cronograma.
- Valida se a soma das horas por disciplina ultrapassa a disponibilidade semanal.
- Gera blocos de estudo distribuídos nos dias selecionados.
- Atualiza o cache do Service Worker para carregar a nova versão.


## Versão 2.3 — Cadastro em lote de disciplinas
Na tela Disciplinas, use “Cadastrar várias matérias”. A lista inicial traz as nove disciplinas de referência para PRF — Agente Administrativo; é possível editar a lista antes de salvar. O cadastro é feito no concurso selecionado, ignora nomes duplicados dentro do mesmo concurso e preserva os demais dados locais.


## Versão 2.4 — assuntos de Raciocínio Lógico (PRF)
Ao abrir a aplicação atualizada, os 12 tópicos preparatórios baseados no conteúdo programático do edital PRF 2014 serão incluídos na disciplina “Raciocínio Lógico” dos concursos cujo nome contenha “PRF”. A atualização preserva os assuntos já existentes e não altera sessões, questões, revisões ou outros concursos.


## Versão 2.5 — cadastro automático dos assuntos PRF
Ao abrir a aplicação atualizada, a inicialização acrescenta os tópicos preparatórios às disciplinas PRF já existentes, sem duplicar os que já estiverem cadastrados. Preserva os dados e assuntos anteriores. A lista é uma base de estudo de referência, parcialmente inspirada no edital de 2014 e complementada para estudo; não substitui o próximo edital oficial.


## Correção 2.5.1 — PRF
- Na inicialização, completa automaticamente os assuntos das nove disciplinas do concurso PRF.
- Reconhece variações comuns de nomes (ex.: Informática / Noções de Informática).
- Cria a disciplina PRF correspondente quando estiver ausente, sem alterar disciplinas de outros concursos.
- Mantém os dados locais já existentes; não limpa o IndexedDB.


## Correção 2.6 — Pareto inicial PRF
- Aplica uma classificação inicial estimada às nove disciplinas do concurso PRF, sem alterar disciplinas de outros concursos.
- A estimativa é identificada como preparatória, não como incidência oficial de edital futuro.
- A aplicação é executada uma única vez; inicializações posteriores não sobrescrevem as notas personalizadas.
- Mantém o banco IndexedDB e os identificadores dos registros existentes. Faça backup JSON antes de atualizar.
- Teste de sintaxe JavaScript: `node --check app.js` aprovado.


## Versão 2.7 — filtros por concurso e segurança
- Pareto e desempenho filtrados pelo concurso ativo.
- Sessões, questões e revisões exibidas conforme as disciplinas do concurso ativo.
- Formulários de sessão e questão limitados às disciplinas do concurso ativo.
- Restauração validada antes da gravação e executada em uma única transação IndexedDB.
- Navegação móvel com atalhos para Concursos, Pareto e Desempenho.
