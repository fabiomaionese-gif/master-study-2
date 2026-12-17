MASTER STUDY 2.9 — GERADOR IA

IMPORTANTE: faça backup JSON no aplicativo antes de atualizar. Não apague dados do navegador.

1) CLOUDFLARE WORKER
- Abra Workers & Pages > master-study-ai > Edit code.
- Substitua todo o conteúdo do editor pelo arquivo cloudflare-worker.js deste pacote.
- Salve e implante (Deploy).
- Confirme em Settings > Variables and Secrets que existe um segredo chamado exatamente GEMINI_API_KEY no ambiente Production. O valor nunca deve ser publicado.
- O modelo padrão é gemini-3.5-flash-lite. A disponibilidade do nível gratuito depende da elegibilidade, cotas e região do projeto Google AI Studio; este pacote não garante acesso gratuito. Não habilite cobrança se não quiser custos.

2) APLICATIVO GITHUB PAGES
- Atualize os arquivos index.html, app.js, styles.css, sw.js e manifest.webmanifest no repositório, preservando o banco local do navegador.
- O menu Gerador IA aparecerá após a atualização.
- No Gerador IA, confirme a URL https://master-study-ai.fabio-maionese.workers.dev, salve e teste a conexão.
- Configure disciplina, assunto, banca, base e dificuldade. Gere até 10 questões por chamada. Revise gabaritos e explicações antes de marcar e salvar.

3) SEGURANÇA E LIMITAÇÕES
- A chave da API só fica no segredo do Worker; nunca no GitHub Pages.
- O Worker aceita requisições do domínio do aplicativo e limita cada chamada a 10 questões. Isso não substitui limites de uso/abuso da conta; monitore o painel do Cloudflare e AI Studio.
- As questões são originais e inspiradas em características gerais do perfil indicado. Não são cópias nem questões oficiais. Para um concurso futuro sem banca definida, use “Estilo geral” até publicação do edital.
- Questões geradas por IA podem conter erros. Confira especialmente legislação, cálculos e gabarito antes de salvar/estudar.
- Os registros aprovados são gravados no banco de questões existente, ligados à disciplina do concurso ativo.
