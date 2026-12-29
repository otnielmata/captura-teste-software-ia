import { evento } from '@/config';
import { modelos } from '@/modelos';
import Formulario from './Formulario';
import Marca from './Marca';
import { corpos } from './Corpos';
import { fotoDoJulio } from './foto';

export default function Captura({ id }) {
  const m = modelos[id];
  const Corpo = corpos[id];
  const foto = fotoDoJulio();
  const fotoNoTopo = m.fotoNoTopo && foto;

  return (
    <main className={`pagina ${id}`}>
      <section className={`topo ${fotoNoTopo ? 'com-foto' : ''}`}>
        <div className="caixa topo-grade">
          <div className="topo-texto">
            <p className="chamada">{m.chamada}</p>
            <h1>{m.titulo}</h1>
            <p className="subtitulo">{m.subtitulo}</p>
            <div className="evento">
              <Marca />
              <div>
                {m.comJulio && <p>Com Júlio de Lima</p>}
                <p className="data">{evento.dataCompleta}</p>
              </div>
            </div>
          </div>
          {fotoNoTopo && (
            <figure className="foto-topo">
              <img src={foto} alt="Júlio de Lima" />
            </figure>
          )}
          <Formulario modelo={id} botao={m.botao} abaixoBotao={m.abaixoBotao} />
        </div>
      </section>
      <Corpo botaoFinal={m.botaoFinal} foto={foto} />
      <footer className="rodape">
        <div className="caixa">{evento.nome}</div>
      </footer>
    </main>
  );
}
