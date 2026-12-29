import { evento } from '@/config';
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

function Final({ destaque, complemento, botao, antes }) {
  return (
    <section className="final">
      <div className="caixa">
        {antes}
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

function Transformacao({ botaoFinal }) {
  return (
    <>
      <section className="faixa">
        <div className="caixa dupla">
          <div>
            <h2>Existe uma grande diferença entre utilizar Inteligência Artificial e dominar sua aplicação profissional.</h2>
            <p>Talvez você já utilize IA para gerar cenários de testes, criar automações ou escrever códigos.</p>
          </div>
          <div>
            <h3>Mas você sabe como:</h3>
            <Lista
              itens={[
                'Fazer a IA interagir diretamente com uma aplicação?',
                'Conectar agentes de IA às ferramentas que utiliza no trabalho?',
                'Utilizar IA para investigar defeitos e identificar lacunas na cobertura dos testes?',
                'Avaliar a qualidade das automações produzidas pela própria IA?',
                'Testar aplicações baseadas em Inteligência Artificial?',
              ]}
            />
          </div>
        </div>
      </section>
      <section className="faixa clara">
        <div className="caixa coluna">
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
        </div>
      </section>
      <Final
        destaque="Seu conhecimento atual é o ponto de partida, não o limite."
        complemento="Evento online e gratuito com Júlio de Lima."
        botao={botaoFinal}
      />
    </>
  );
}

function Autoridade({ botaoFinal, foto }) {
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
        <div className="caixa dupla">
          <h2>
            Neste evento gratuito, Júlio de Lima compartilhará experiências e possibilidades práticas relacionadas a:
          </h2>
          <Lista
            itens={[
              'Agentes de Inteligência Artificial.',
              'Skills e servidores MCP.',
              'Engenharia de contexto.',
              'Integração de ferramentas e processos de trabalho.',
              'Novas estratégias de testes e automação.',
              'AI Evaluation e testes de aplicações baseadas em IA.',
            ]}
          />
        </div>
      </section>
      <section className="faixa forte">
        <div className={`caixa ${foto ? 'dupla com-retrato' : 'coluna'}`}>
          {foto && <img className="retrato" src={foto} alt="Júlio de Lima" loading="lazy" />}
          <div>
            <h2>Aprenda com quem aplica Inteligência Artificial em projetos reais.</h2>
            <p>
              Mais do que apresentar ferramentas, Júlio compartilhará conhecimentos adquiridos por meio de experiências,
              experimentações e desafios profissionais.
            </p>
            <p>
              Você não precisa conhecer todas as tecnologias de IA disponíveis no mercado. Precisa entender quais delas
              podem fazer a diferença no seu trabalho.
            </p>
          </div>
        </div>
      </section>
      <Final
        destaque="Não espere que uma oportunidade profissional revele o conhecimento que está faltando."
        complemento="100% online e gratuito."
        botao={botaoFinal}
      />
    </>
  );
}

function Desafio({ botaoFinal }) {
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
        <div className="caixa dupla">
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
      <section className="faixa">
        <div className="caixa coluna">
          <h2>Esses são apenas alguns dos desafios que vão muito além da criação de prompts.</h2>
          <p>E você não precisa ser especialista em Inteligência Artificial para começar a explorá-los.</p>
          <p>
            Neste evento gratuito, vou compartilhar experiências e novas possibilidades de aplicação da IA em testes e
            qualidade de software.
          </p>
        </div>
      </section>
      <Final
        destaque="Talvez você já saiba utilizar Inteligência Artificial. Mas ainda existe muito mais para descobrir."
        complemento="Evento online e gratuito com Júlio de Lima."
        botao={botaoFinal}
      />
    </>
  );
}

function Produtividade({ botaoFinal }) {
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
      <section className="faixa forte">
        <div className="caixa dupla">
          <h2>Mas será que preciso ser especialista em IA para começar?</h2>
          <div>
            <p className="nao">Não.</p>
            <p>
              Você também não precisa conhecer dezenas de ferramentas, dominar todas as tecnologias ou trabalhar
              exclusivamente com automação de testes.
            </p>
            <p>
              Neste evento, vou compartilhar experiências e possibilidades que podem ajudar você a entender por onde
              começar ou como aprofundar os conhecimentos que já possui.
            </p>
          </div>
        </div>
      </section>
      <Final
        destaque="Você não precisa trabalhar mais para entregar melhores resultados. Precisa conhecer novas maneiras de trabalhar."
        complemento="Online e gratuito."
        botao={botaoFinal}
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
