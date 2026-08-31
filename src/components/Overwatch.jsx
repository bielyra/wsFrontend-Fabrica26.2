import '../css/global.css';
import '../css/overwatch.css';

import useHerois from '../hooks/useHerois';
import useAnimacaoScroll from '../hooks/useAnimacaoScroll';

import Menu from './Menu';
import Herois from './Herois';
import Faq from './Faq';
import Contato from './Contato';
import { copyright } from '../data/conteudo';

export default function Overwatch() {
  const { lista, detalhes, buscarDetalhe, carregando, erro } = useHerois();

  // recalcula as posicoes quando os herois chegam e a pagina muda de altura
  useAnimacaoScroll(lista.length);

  return (
    // a classe "js" e o gancho que o CSS do curso usa para esconder as abas, as
    // respostas do accordion e as sections antes da animacao de scroll
    <div className="js">
      <div className="grid-container">
        <Menu />

        <Herois
          lista={lista}
          detalhes={detalhes}
          buscarDetalhe={buscarDetalhe}
          carregando={carregando}
          erro={erro}
        />

        <Faq />
        <Contato />

        <footer className="copy">
          <p>{copyright}</p>
        </footer>
      </div>
    </div>
  );
}
