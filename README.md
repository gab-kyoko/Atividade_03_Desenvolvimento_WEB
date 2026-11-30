# Entrelinha — Sprints 1 a 4

Projeto de Ana Luiza e Gabrielle Kyoko.

**Contato:** anat@alunos.utfpr.edu.br (Ana Luiza) e 
gabriellekyoko@alunos.utfpr.edu.br (Gabrielle Kyoko).

**Site publicado:** [Acessar o Entrelinha](https://entrelinhas-at3-zmth.onrender.com/)

**Documentação da API:** [Abrir o FastAPI /docs](https://entrelinhas-api-sic8.onrender.com/docs)

**Documentos da entrega:** [Documentação do sistema](docs/Entrelinha_Documentacao_do_Sistema.pdf) e [Manual do professor](docs/Entrelinha_Manual_do_Professor.pdf).

O uso obrigatório do RCO e de materiais padronizados pode deixar pouco espaço para adequar aulas às necessidades de cada turma. O Entrelinha oferece a docentes da educação básica um espaço para registrar perfis de turmas e adaptar o conteúdo-base ao contexto de seus estudantes. O fluxo de criação tem três passos curtos e termina em um editor no qual a decisão permanece com o professor. Na Sprint 2, a IA propõe abertura, desenvolvimento e fechamento a partir do conteúdo, do objetivo e do perfil da turma, sempre sujeitos à revisão docente.

## Executar

Requisitos: Node.js 20.9 ou superior e npm. O aplicativo Next.js fica em `frontend/`.

```bash
cd frontend
npm ci
npm run dev
```

Abra http://localhost:3000. Para gerar a versão estática, use `npm run build` dentro de `frontend/`; os arquivos ficam em `frontend/out/`. Os comandos da raiz mantêm compatibilidade com os serviços Render já configurados e copiam a saída para `out/`.

Copie `frontend/.env.example` para `frontend/.env.local` e configure `NEXT_PUBLIC_API_URL` com a URL pública da API (ou `http://localhost:8000` durante o desenvolvimento local). No Render, essa variável deve estar configurada no serviço do frontend **antes do build**. A chave `GEMINI_API_KEY` permanece somente no serviço do backend.

Para executar a API localmente, em outro terminal:

```bash
cd backend
python -m venv .venv
# ative o ambiente virtual conforme seu sistema
pip install -r requirements.txt
# configure GEMINI_API_KEY e JWT_SECRET (mínimo de 32 caracteres) no ambiente
# configure CORS_ORIGINS com a origem do frontend publicado
# configure DATABASE_URL com PostgreSQL em produção
uvicorn app.main:app --reload
```

O banco local usa SQLite (`backend/entrelinha.db`).

## Estrutura

- `frontend/src/app`: página, layout e estilos.
- `frontend/src/components/ui`: botão, campo e cartão reutilizáveis.
- `frontend/src/components/workspace`: dashboard, turmas, fluxo guiado, editor, histórico e guia de uso.
- `frontend/src/types/workspace.ts`: formatos compartilhados pela interface.
- `backend/`: API FastAPI e integração Gemini.

## Sprint 3

O frontend usa cadastro e login, envia JWT às rotas protegidas e carrega turmas e planos da API. Não há dados mockados na interface publicada. A sugestão com IA retorna abertura, desenvolvimento e fechamento para revisão docente. Na revisão do plano, a opção **Gerar material de apoio** cria um `.docx` editável com texto explicativo e questões para a turma.

Publicação: [frontend](https://entrelinhas-at3-zmth.onrender.com) e [API](https://entrelinhas-api-sic8.onrender.com/health). No Render, configure `NEXT_PUBLIC_API_URL` no frontend e `CORS_ORIGINS`, `JWT_SECRET`, `DATABASE_URL` e `GEMINI_API_KEY` na API. `CORS_ORIGINS` recebe as origens completas, separadas por vírgula. O SQLite local não preserva dados após reinícios do serviço gratuito. O login e a geração por IA precisam das duas aplicações publicadas.

Para a review, crie uma conta, cadastre uma turma, gere um plano com IA, revise e salve. Saia e entre novamente para conferir a leitura dos dados persistidos. Os comandos de teste são `python -m pytest` em `backend/` e `npm run build` em `frontend/`.

## Sprint 4

O backend usa modelos SQLModel para usuários, turmas e planos. As turmas têm uma chave estrangeira para o usuário; os planos têm chaves estrangeiras para o usuário e para a turma. A API salva e consulta esses dados por conta. Em produção, `DATABASE_URL` deve apontar para um PostgreSQL hospedado e persistente; o SQLite local não garante dados após reinícios do serviço gratuito.

Para conferir a persistência na review, entre no site, cadastre uma turma e gere um plano. Reinicie a API no Render, entre novamente e verifique se a turma e o plano continuam no Histórico. Essa verificação depende da configuração efetiva de `DATABASE_URL` no serviço. O [manual do professor](docs/Entrelinha_Manual_do_Professor.pdf) explica o fluxo principal com capturas do site.
