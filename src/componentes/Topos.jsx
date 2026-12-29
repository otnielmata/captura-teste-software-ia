import { evento } from '@/config';
import Contagem from './Contagem';
import Formulario from './Formulario';
import Fundo from './Fundo';
import Janela from './Janela';

const T = ({ c, children }) => <span className={`t-${c}`}>{children}</span>;

function Titulo({ m }) {
  return (
    <>
      <p className="chamada">{m.chamada}</p>
      <h1>{m.titulo}</h1>
      <p className="subtitulo">{m.subtitulo}</p>
    </>
  );
}

function Evento({ m, logo }) {
  return (
    <div className="evento">
      <img className="logo" src={logo} alt={evento.nome} width="720" height="524" />
      <div>
        {m.comJulio && <p>Com Júlio de Lima</p>}
        <p className="data">{evento.dataCompleta}</p>
        <Contagem />
      </div>
    </div>
  );
}

/* 1. Painel: um agente testando uma aplicação */
function TopoPainel({ id, m }) {
  return (
    <section className="topo">
      <Fundo tipo="malha" />
      <div className="caixa topo-grade">
        <div className="topo-texto">
          <Titulo m={m} />
          <Evento m={m} logo="/logo-branca.webp" />
        </div>
        <Formulario modelo={id} />
        <Janela titulo="agente testando a aplicação" className="cabine" aria-hidden="true">
          <div className="cabine-grade">
            <ol className="passos-agente">
              <li>Ler os requisitos</li>
              <li>Explorar a aplicação</li>
              <li>Investigar o defeito</li>
              <li>Avaliar a cobertura</li>
            </ol>
            <div className="app">
              <div className="app-linha curta" />
              <div className="app-campo" />
              <div className="app-campo alvo">
                <em>campo aceita valor negativo</em>
              </div>
              <div className="app-botao" />
              <svg className="ponteiro" viewBox="0 0 24 24">
                <path d="M5 3l14 9-6.5 1.2L9 19z" />
              </svg>
            </div>
            <pre>
              <T c="p">const</T> agente = <T c="p">new</T> <T c="a">Agente</T>({'{'}{'\n'}
              {'  '}skills: [<T c="v">'explorar'</T>, <T c="v">'investigar'</T>],{'\n'}
              {'  '}mcp: [navegador, logs],{'\n'}
              {'}'});{'\n'}
              <T c="p">const</T> r = <T c="p">await</T> agente.<T c="a">testar</T>(app);{'\n'}
              <T c="a">expect</T>(r.lacunas).<T c="a">toEqual</T>([]);
            </pre>
          </div>
        </Janela>
      </div>
    </section>
  );
}

/* 2. Blocos: cada informação no seu espaço */
function TopoBlocos({ id, m }) {
  return (
    <section className="topo">
      <div className="caixa blocos">
        <div className="bloco bloco-titulo">
          <Fundo tipo="ondas" />
          <Titulo m={m} />
        </div>
        <Formulario modelo={id} />
        <div className="bloco bloco-logo">
          <img src="/logo-branca.webp" alt={evento.nome} width="720" height="524" />
        </div>
        <div className="bloco bloco-data">
          <p className="data">{evento.dataCompleta}</p>
          <Contagem />
        </div>
        <div className="bloco bloco-avalia" aria-hidden="true">
          <p>Resposta da IA</p>
          <ul>
            <li>Cobertura</li>
            <li>Riscos</li>
            <li>Relevância</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 3. Terminal: o formulário é o próximo comando */
function TopoTerminal({ id, m }) {
  return (
    <section className="topo">
      <Fundo tipo="codigo" />
      <div className="caixa">
        <Titulo m={m} />
        <Janela titulo="além dos prompts" className="terminal">
          <div className="terminal-grade">
            <div className="terminal-texto">
              <pre aria-hidden="true">
                <span><T c="s">$</T> testar --com-ia</span>
                <span><T c="v">✓</T> cenários gerados pela IA</span>
                <span><T c="v">✓</T> todos os testes passaram</span>
                <span><T c="p">?</T> o que a IA deixou de testar</span>
                <span><T c="p">?</T> estes testes acham defeitos<i className="cursor" /></span>
              </pre>
              <Evento m={m} logo="/logo-branca.webp" />
            </div>
            <Formulario modelo={id} />
          </div>
        </Janela>
      </div>
    </section>
  );
}

/* 4. Agenda: o mesmo dia de trabalho, com e sem IA */
function TopoAgenda({ id, m }) {
  return (
    <section className="topo">
      <Fundo tipo="circuito" />
      <div className="caixa topo-grade">
        <div className="topo-texto">
          <Titulo m={m} />
          <Evento m={m} logo="/logo-preta.webp" />
        </div>
        <Formulario modelo={id} />
        <div className="agenda" role="img" aria-label="Exemplo ilustrativo: um dia de trabalho tomado por tarefas e o mesmo dia com IA, com tempo livre para decisões estratégicas.">
          <div className="dia">
            <b>Hoje</b>
            <div>
              <span style={{ flex: 26 }}>Cenários</span>
              <span style={{ flex: 24 }}>Logs</span>
              <span style={{ flex: 28 }}>Automações</span>
              <span style={{ flex: 22 }}>Defeitos</span>
            </div>
          </div>
          <div className="dia com-ia">
            <b>Com IA</b>
            <div>
              <span style={{ flex: 9 }} /><span style={{ flex: 8 }} /><span style={{ flex: 10 }} /><span style={{ flex: 9 }} />
              <span className="livre" style={{ flex: 64 }}>Tempo para decisões mais estratégicas</span>
            </div>
          </div>
          <small>Exemplo ilustrativo</small>
        </div>
      </div>
    </section>
  );
}

export const topos = {
  transformacao: TopoPainel,
  autoridade: TopoBlocos,
  desafio: TopoTerminal,
  produtividade: TopoAgenda,
};
