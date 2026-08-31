import useScrollSuave from '../hooks/useScrollSuave';

export default function Menu() {
  const scrollSuave = useScrollSuave();

  return (
    <nav className="menu js-menu" data-menu="suave">
      <ul>
        <li>
          <a href="#herois" onClick={scrollSuave}>
            Heróis
          </a>
        </li>
        <li>
          <a href="#faq" onClick={scrollSuave}>
            Sobre o Projeto
          </a>
        </li>
        <li>
          <a href="#contato" onClick={scrollSuave}>
            Contato
          </a>
        </li>
        <li className="menu-botao">
          <a
            className="botao"
            href="https://overwatch.blizzard.com/pt-br/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Jogue Agora
          </a>
        </li>
      </ul>
    </nav>
  );
}
