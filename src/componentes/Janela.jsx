// Janelas ilustrativas ao lado da foto. São decoração: leitores de tela pulam.
const B = ({ c, children }) => <span className={`t-${c}`}>{children}</span>;

const conteudos = {
  transformacao: {
    titulo: 'agente.spec.ts',
    corpo: (
      <pre>
        <B c="p">const</B> agente = <B c="p">new</B> <B c="a">Agente</B>({'{'}{'\n'}
        {'  '}skills: [<B c="v">'explorar'</B>, <B c="v">'investigar'</B>],{'\n'}
        {'  '}mcp: [navegador, logs, tarefas],{'\n'}
        {'}'});{'\n\n'}
        <B c="p">const</B> r = <B c="p">await</B> agente.<B c="a">testar</B>(app);{'\n'}
        <B c="a">expect</B>(r.lacunas).<B c="a">toEqual</B>([]);
      </pre>
    ),
  },
  desafio: {
    titulo: 'terminal',
    corpo: (
      <pre>
        <B c="s">$</B> testar --com-ia{'\n'}
        <B c="v">✓</B> cenários gerados pela IA{'\n'}
        <B c="v">✓</B> todos os testes passaram{'\n'}
        <B c="p">?</B> o que a IA deixou de testar{'\n'}
        <B c="p">?</B> estes testes acham defeitos<span className="cursor" />
      </pre>
    ),
  },
  produtividade: {
    titulo: 'agentes',
    corpo: (
      <ul className="tarefas">
        <li className="feita">Analisar logs</li>
        <li className="feita">Revisar cobertura</li>
        <li className="rodando">Investigar defeito</li>
        <li>Atualizar automações</li>
      </ul>
    ),
  },
};

export default function Janela({ modelo }) {
  const j = conteudos[modelo];
  if (!j) return null;
  return (
    <div className="janela" aria-hidden="true">
      <div className="janela-topo">
        <i /><i /><i />
        <span>{j.titulo}</span>
      </div>
      {j.corpo}
    </div>
  );
}
