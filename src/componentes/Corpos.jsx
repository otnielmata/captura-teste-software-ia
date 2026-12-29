import { evento } from '@/config';
import Fundo from './Fundo';
import Mentor from './Mentor';
import Niveis from './Niveis';

function Lista({ itens, className = '' }) {
  return (
    <ul className={`lista ${className}`}>
      {itens.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

const temas = [
  ['Agentes de Inteligência Artificial.', 'M12 3v5m0 8v5M3 12h5m8 0h5M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z'],
  ['Skills e servidores MCP.', 'M4 5h16v5H4zM4 14h16v5H4zM8 7.5h.01M8 16.5h.01'],
  ['Engenharia de contexto.', 'm12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5'],
  ['Integração de ferramentas e processos de trabalho.', 'M6 3v6m0 0a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v6M6 9v12M18 3v6'],
  ['Novas estratégias de testes e automação.', 'M4 4h16v16H4zM8 12l3 3 5-6'],
  ['AI Evaluation e testes de aplicações baseadas em IA.', 'M4 18a8 8 0 1 1 16 0M12 18l4-6M4 21h16'],
];

const perguntas = [
  ['Fazer a IA interagir diretamente com uma aplicação?', 'M4 4h16v12H4zM9 20h6M10 8l5 2.5-3 .8-1 2.7z'],
  ['Conectar agentes de IA às ferramentas que utiliza no trabalho?', temas[3][1]],
  ['Utilizar IA para investigar defeitos e identificar lacunas na cobertura dos testes?', 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 5 5M8 11h6'],
  ['Avaliar a qualidade das automações produzidas pela própria IA?', temas[5][1]],
  ['Testar aplicações baseadas em Inteligência Artificial?', temas[4][1]],
];

function Grade({ itens, className = '', titulo }) {
  return (
    <ul className={`temas ${className}`}>
      {titulo && <li className="temas-titulo">{titulo}</li>}
      {itens.map(([texto, d]) => (
        <li key={texto}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={d} />
          </svg>
          {texto}
        </li>
      ))}
    </ul>
  );
}

function Final({ destaque, complemento, botao, fundo }) {
  return (
    <section className="final">
      <Fundo tipo={fundo} />
      <div className="caixa">
        <h2>{destaque}</h2>
        <div className="final-evento">
          <p>
            <strong>{evento.nome}</strong>
          </p>
          <p>{evento.dataCurta}</p>
          <p>{complemento}</p>
        </div>
        <a className="botao" href="#inscricao">
          {botao}
        </a>
      </div>
    </section>
  );
}

function Transformacao({ botaoFinal, fundo, foto }) {
  return (
    <>
      <section className="faixa">
        <div className="caixa">
          <h2 className="medida">Existe uma grande diferença entre utilizar Inteligência Artificial e dominar sua aplicação profissional.</h2>
          <p>Talvez você já utilize IA para gerar cenários de testes, criar automações ou escrever códigos.</p>
          <Grade itens={perguntas} titulo="Mas você sabe como:" className="perguntas" />
        </div>
      </section>
      <Mentor {...foto}>
        <p>Foi pensando nessas possibilidades que criei o evento:</p>
        <h2>{evento.nome}</h2>
        <p>
          Um encontro em que vou compartilhar experiências práticas, novas tecnologias e possibilidades de aplicação da
          Inteligência Artificial que vão muito além da criação de prompts.
        </p>
        <p>Não importa se você está começando a estudar IA ou se já utiliza essa tecnologia diariamente.</p>
        <p>
          Você não precisa abandonar os conhecimentos que construiu ao longo da sua carreira. Precisa descobrir como
          potencializá-los.
        </p>
      </Mentor>
      <Final
        destaque="Seu conhecimento atual é o ponto de partida, não o limite."
        complemento="Evento online e gratuito com Júlio de Lima."
        botao={botaoFinal}
        fundo={fundo}
      />
    </>
  );
}

function Autoridade({ botaoFinal, fundo, foto }) {
  return (
    <>
      <section className="faixa clara">
        <div className="caixa">
          <h2 className="medida">Você contrataria um profissional apenas porque ele sabe utilizar Inteligência Artificial?</h2>
          <p>Imagine dois profissionais participando de uma entrevista de emprego.</p>
          <div className="candidatos">
            <p className="candidato um">O primeiro diz que utiliza Inteligência Artificial todos os dias.</p>
            <p className="candidato dois">
              O segundo explica como utiliza IA para investigar defeitos, identificar riscos, melhorar a cobertura dos
              testes, integrar ferramentas e reduzir o esforço necessário em determinadas atividades.
            </p>
          </div>
          <p className="pergunta">Qual dos dois despertaria mais o seu interesse?</p>
          <p>Existe uma diferença entre conhecer uma tecnologia e saber gerar valor com ela.</p>
        </div>
      </section>
      <section className="faixa">
        <div className="caixa">
          <h2 className="medida">
            Neste evento gratuito, Júlio de Lima compartilhará experiências e possibilidades práticas relacionadas a:
          </h2>
          <Grade itens={temas} />
        </div>
      </section>
      <Mentor {...foto}>
        <h2>Aprenda com quem aplica Inteligência Artificial em projetos reais.</h2>
        <p>
          Mais do que apresentar ferramentas, Júlio compartilhará conhecimentos adquiridos por meio de experiências,
          experimentações e desafios profissionais.
        </p>
        <p>
          Você não precisa conhecer todas as tecnologias de IA disponíveis no mercado. Precisa entender quais delas podem
          fazer a diferença no seu trabalho.
        </p>
      </Mentor>
      <Final
        destaque="Não espere que uma oportunidade profissional revele o conhecimento que está faltando."
        complemento="100% online e gratuito."
        botao={botaoFinal}
        fundo={fundo}
      />
    </>
  );
}

function Desafio({ botaoFinal, fundo, foto }) {
  return (
    <>
      <section className="faixa">
        <div className="caixa">
          <h2 className="medida">Em qual desses quatro níveis de utilização da Inteligência Artificial você está?</h2>
          <Niveis />
          <p className="pergunta">Em qual nível você se identificou?</p>
        </div>
      </section>
      <section className="faixa clara">
        <div className="caixa">
          <h2>Agora, responda a estas três perguntas:</h2>
          <Lista
            className="grande"
            itens={[
              'Se a IA gera dezenas de cenários de testes em segundos, você consegue identificar aqueles que ela deixou de gerar?',
              'Se todos os testes automatizados produzidos pela IA passaram, você sabe avaliar se eles realmente são capazes de identificar defeitos?',
              'Você sabe como testar uma aplicação que pode apresentar respostas diferentes para uma mesma solicitação?',
            ]}
          />
        </div>
      </section>
      <Mentor {...foto}>
        <h2>Esses são apenas alguns dos desafios que vão muito além da criação de prompts.</h2>
        <p>E você não precisa ser especialista em Inteligência Artificial para começar a explorá-los.</p>
        <p>
          Neste evento gratuito, vou compartilhar experiências e novas possibilidades de aplicação da IA em testes e
          qualidade de software.
        </p>
      </Mentor>
      <Final
        destaque="Talvez você já saiba utilizar Inteligência Artificial. Mas ainda existe muito mais para descobrir."
        complemento="Evento online e gratuito com Júlio de Lima."
        botao={botaoFinal}
        fundo={fundo}
      />
    </>
  );
}

function Produtividade({ botaoFinal, fundo, foto }) {
  return (
    <>
      <section className="faixa">
        <div className="caixa">
          <h2 className="medida">Quanto do seu trabalho poderia ser realizado de uma maneira diferente?</h2>
          <div className="troca">
            <div>
              <h3>Imagine utilizar Inteligência Artificial para:</h3>
              <Lista
                itens={[
                  'Explorar aplicações e investigar comportamentos inesperados.',
                  'Analisar logs e auxiliar na investigação de defeitos.',
                  'Identificar funcionalidades impactadas por alterações no código.',
                  'Auxiliar na manutenção de automações.',
                  'Identificar possíveis falhas na cobertura dos testes.',
                  'Integrar informações de diferentes ferramentas de trabalho.',
                  'Avaliar a qualidade dos resultados produzidos pela própria IA.',
                ]}
              />
            </div>
            <div className="tempo">
              <h3>Agora, imagine o que você poderia fazer com o tempo economizado nessas atividades.</h3>
              <ul>
                <li>Desenvolver novos conhecimentos.</li>
                <li>Participar de decisões mais estratégicas.</li>
                <li>Propor soluções para sua equipe.</li>
                <li>Assumir novos desafios profissionais.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Mentor {...foto}>
        <h2>Mas será que preciso ser especialista em IA para começar?</h2>
        <p className="nao">Não.</p>
        <p>
          Você também não precisa conhecer dezenas de ferramentas, dominar todas as tecnologias ou trabalhar exclusivamente
          com automação de testes.
        </p>
        <p>
          Neste evento, vou compartilhar experiências e possibilidades que podem ajudar você a entender por onde começar ou
          como aprofundar os conhecimentos que já possui.
        </p>
      </Mentor>
      <Final
        destaque="Você não precisa trabalhar mais para entregar melhores resultados. Precisa conhecer novas maneiras de trabalhar."
        complemento="Online e gratuito."
        botao={botaoFinal}
        fundo={fundo}
      />
    </>
  );
}

export const corpos = {
  transformacao: Transformacao,
  autoridade: Autoridade,
  desafio: Desafio,
  produtividade: Produtividade,
};
