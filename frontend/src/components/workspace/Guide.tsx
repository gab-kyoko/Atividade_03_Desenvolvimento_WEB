import type { Tela } from "@/types/workspace";

const steps: { title: string; description: string; action: string; target: Tela }[] = [
  {
    title: "Conheça a área de planejamento",
    description: "No Início, veja quantas turmas e planos você tem e retome seus rascunhos recentes.",
    action: "Ir para Início",
    target: "inicio",
  },
  {
    title: "Cadastre sua turma",
    description: "Em Minhas Turmas, informe nome, disciplina, quantidade de alunos, conhecimentos, dificuldades e interesses. Esses dados ajudam a adaptar a proposta.",
    action: "Abrir Minhas Turmas",
    target: "turmas",
  },
  {
    title: "Peça uma sugestão de aula",
    description: "Em Novo Planejamento, escolha a turma, descreva o conteúdo-base e selecione um objetivo: aprofundar, reforçar ou contextualizar. A IA propõe abertura, desenvolvimento e fechamento.",
    action: "Criar planejamento",
    target: "novo",
  },
  {
    title: "Revise antes de usar",
    description: "Leia e edite cada parte da sugestão no editor. Salve o plano como rascunho; se desejar, gere um arquivo de apoio editável para a turma. A decisão pedagógica continua sendo sua.",
    action: "Ver meus planos",
    target: "historico",
  },
  {
    title: "Retome o trabalho",
    description: "No Histórico, abra um plano salvo para continuar a revisão, consulte os planos aplicados ou duplique um plano para outra turma.",
    action: "Abrir Histórico",
    target: "historico",
  },
];

const areas = [
  { name: "Início", purpose: "Resumo das turmas, rascunhos e planos aplicados." },
  { name: "Minhas Turmas", purpose: "Cadastro e edição do perfil de cada turma." },
  { name: "Novo Planejamento", purpose: "Etapas para informar contexto, material e objetivo e solicitar a sugestão da IA." },
  { name: "Revisão", purpose: "Edição e salvamento da proposta gerada, além do arquivo de apoio." },
  { name: "Histórico", purpose: "Consulta dos planos salvos e opção de duplicar para outra turma." },
];

const contatos = [
  { nome: "Ana Luiza", email: "anat@alunos.utfpr.edu.br" },
  { nome: "Gabrielle Kyoko", email: "gabriellekyoko@alunos.utfpr.edu.br" },
];

export function Guide({ onNavigate }: { onNavigate: (screen: Tela) => void }) {
  return (
    <div className="guide">
      <div className="section-title">
        <div>
          <span className="eyebrow">PRIMEIROS PASSOS</span>
          <h1>Guia de uso</h1>
          <p>Um caminho simples para preparar sua primeira aula no Entrelinha.</p>
        </div>
      </div>

      <section aria-labelledby="guide-steps-title">
        <h2 id="guide-steps-title">Como começar</h2>
        <ol className="guide-steps">
          {steps.map((step, index) => (
            <li className="guide-step" key={step.title}>
              <span className="guide-number" aria-hidden="true">{index + 1}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <button type="button" className="secondary-action" onClick={() => onNavigate(step.target)}>
                  {step.action} →
                </button>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="content-section" aria-labelledby="guide-areas-title">
        <h2 id="guide-areas-title">O que faz cada área?</h2>
        <div className="guide-areas">
          {areas.map((area) => (
            <div className="guide-area" key={area.name}>
              <h3>{area.name}</h3>
              <p>{area.purpose}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section" aria-labelledby="guide-contact-title">
        <h2 id="guide-contact-title">Precisa de ajuda?</h2>
        <p className="guide-note">Se algo não funcionar ou restar alguma dúvida, escreva para as responsáveis pelo projeto:</p>
        <div className="guide-areas">
          {contatos.map((contato) => (
            <div className="guide-area" key={contato.email}>
              <h3>{contato.nome}</h3>
              <p><a href={`mailto:${contato.email}`}>{contato.email}</a></p>
            </div>
          ))}
        </div>
      </section>

      <p className="guide-note">A IA oferece uma primeira ideia. Confira o conteúdo e adapte as atividades antes de usar com os estudantes.</p>
    </div>
  );
}
