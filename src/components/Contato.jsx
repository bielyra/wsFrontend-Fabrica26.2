import mapa from '../assets/mapa.png';
import { contato } from '../data/conteudo';

export default function Contato() {
  return (
    <section className="grid-section contato" data-anime="scroll" id="contato">
      <h1 className="titulo">Contato</h1>
      <ul className="dados">
        {contato.dados.map((dado) =>
          typeof dado === 'string' ? (
            <li key={dado}>{dado}</li>
          ) : (
            <li key={dado.url}>
              {/* rel obrigatorio junto do target: sem ele a pagina aberta ganha
                  acesso a esta pelo window.opener */}
              <a href={dado.url} target="_blank" rel="noopener noreferrer">
                {dado.rotulo}
              </a>
            </li>
          )
        )}
      </ul>
    </section>
  );
}
