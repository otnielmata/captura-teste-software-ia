import { evento } from '@/config';
import { modelos } from '@/modelos';
import Formulario from './Formulario';
import Fundo from './Fundo';
import Janela from './Janela';
import { corpos } from './Corpos';

export default function Captura({ id }) {
  const m = modelos[id];
  const Corpo = corpos[id];
  const logo = m.tema === 'escuro' ? '/logo-branca.webp' : '/logo-preta.webp';

  return (
    <main className={`pagina ${m.tema} ${id}`}>
      <section className="topo">
        <Fundo tipo={m.fundo} />
        <div className="caixa topo-grade">
          <div className="topo-texto">
            <p className="chamada">{m.chamada}</p>
            <h1>{m.titulo}</h1>
            <p className="subtitulo">{m.subtitulo}</p>
            <div className="evento">
              <img className="logo" src={logo} alt={evento.nome} width="720" height="524" />
              <div>
                {m.comJulio && <p>Com Júlio de Lima</p>}
                <p className="data">{evento.dataCompleta}</p>
              </div>
            </div>
          </div>
          <figure className="retrato">
            <Janela modelo={id} />
            <img src={m.foto} alt="Júlio de Lima" fetchPriority="high" />
          </figure>
          <Formulario modelo={id} />
        </div>
      </section>
      <Corpo botaoFinal={m.botaoFinal} fundo={m.fundo} />
      <footer className="rodape">
        <div className="caixa">{evento.nome}</div>
      </footer>
    </main>
  );
}
