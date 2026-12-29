import { mentor } from '@/config';

// Foto do Júlio junto do conteúdo em que ele fala do evento, com o currículo ao lado.
export default function Mentor({ foto, enquadramento, children }) {
  return (
    <section className="faixa mentor">
      <div className="caixa mentor-grade">
        <figure className={`moldura ${enquadramento}`}>
          <img src={foto} alt="Júlio de Lima" loading="lazy" />
          <figcaption>
            <strong>{mentor.nome}</strong>
            {mentor.papel}
          </figcaption>
        </figure>
        <div className="mentor-texto">{children}</div>
        <dl className="credenciais">
          {mentor.credenciais.map(([destaque, texto]) => (
            <div key={destaque}>
              <dt>{destaque}</dt>
              <dd>{texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
