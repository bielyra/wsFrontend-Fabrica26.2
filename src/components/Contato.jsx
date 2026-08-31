import mapa from '../assets/mapa.png';
import { contato } from '../data/conteudo';

export default function Contato() {
  return (
    <section className="grid-section contato" data-anime="scroll" id="contato">
      <h1 className="titulo">Contato</h1>
      <ul className="dados">
        {contato.dados.map((dado) => (
          <li key={dado}>{dado}</li>
        ))}
      </ul>
    </section>
  );
}
