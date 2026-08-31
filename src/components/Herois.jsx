import { useEffect, useState } from 'react';

// Versao React do modulo tab-nav.js do curso. As classes do projeto original
// (animais, animais-lista, animais-descricao) foram renomeadas para herois,
// herois-lista e herois-descricao, acompanhando o conteudo que vem da API.
export default function Herois({ lista, detalhes, buscarDetalhe, carregando, erro }) {
  const [ativo, setAtivo] = useState(0);
  const heroiAtivo = lista[ativo];

  // busca a descricao do heroi selecionado (inclusive do primeiro, assim que a
  // lista chega). O cache do useHerois garante um request por heroi.
  useEffect(() => {
    if (heroiAtivo) buscarDetalhe(heroiAtivo.key);
  }, [heroiAtivo, buscarDetalhe]);

  function textoDa(heroi) {
    const detalhe = detalhes[heroi.key];
    if (!detalhe) return 'Carregando...';
    return detalhe.erro || detalhe.description;
  }

  return (
    <section className="grid-section herois" data-anime="scroll" id="herois">
      <h1 className="titulo titulo-overwatch">Overwatch</h1>
      <p className="descricao">Conheça os 53 heróis do jogo Overwatch e suas funções!</p>
      {carregando && <p>Carregando os herois...</p>}
      {erro && <p>{erro}</p>}

      <ul className="herois-lista" data-tab="menu">
        {lista.map((heroi, i) => (
          <li key={heroi.key} onClick={() => setAtivo(i)}>
            <img src={heroi.portrait} alt={heroi.name} loading="lazy" />
          </li>
        ))}
      </ul>

      <div className="herois-descricao" data-tab="content">
        {lista.map((heroi, i) => (
          <section
            key={heroi.key}
            className={
              i === ativo ? `ativo ${i % 2 ? 'show-down' : 'show-right'}` : ''
            }
          >
            <h2>{heroi.name}</h2>
            <p>{heroi.role}</p>
          </section>
        ))}
      </div>
    </section>
  );
}
