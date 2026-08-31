import { useEffect, useState } from 'react';

// Versao React do modulo tab-nav.js do curso. As classes do projeto original
// (animais, animais-lista, animais-descricao) foram renomeadas para herois,
// herois-lista e herois-descricao, acompanhando o conteudo que vem da API.

// 2 fileiras de 10 por pagina: com 53 herois da 3 paginas (20 / 20 / 13).
const POR_PAGINA = 20;

export default function Herois({ lista, detalhes, buscarDetalhe, carregando, erro }) {
  // o heroi selecionado e guardado pela key, e nao pelo indice: assim a selecao
  // sobrevive a troca de pagina, que muda a fatia da lista que esta na tela.
  const [ativo, setAtivo] = useState(null);
  const [pagina, setPagina] = useState(0);

  const heroiAtivo = lista.find((heroi) => heroi.key === ativo) || lista[0];

  const totalPaginas = Math.max(1, Math.ceil(lista.length / POR_PAGINA));
  // a lista chega vazia e so depois com 53 itens; enquanto isso pagina pode
  // apontar para fora do intervalo, entao ela e limitada na hora de fatiar.
  const paginaAtual = Math.min(pagina, totalPaginas - 1);
  const inicio = paginaAtual * POR_PAGINA;
  const visiveis = lista.slice(inicio, inicio + POR_PAGINA);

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
        {visiveis.map((heroi) => (
          <li key={heroi.key}>
            {/* cada card junta portrait, nome e funcao do heroi */}
            <button
              type="button"
              className={
                heroiAtivo && heroi.key === heroiAtivo.key
                  ? 'heroi-card ativo'
                  : 'heroi-card'
              }
              onClick={() => setAtivo(heroi.key)}
              aria-pressed={Boolean(heroiAtivo) && heroi.key === heroiAtivo.key}
            >
              <img src={heroi.portrait} alt={heroi.name} loading="lazy" />
              <span className="heroi-nome">{heroi.name}</span>
              <span className="heroi-funcao">{heroi.role}</span>
            </button>
          </li>
        ))}
      </ul>

      {lista.length > 0 && (
        <nav className="herois-paginacao" aria-label="Paginação dos heróis">
          <button
            type="button"
            onClick={() => setPagina(paginaAtual - 1)}
            disabled={paginaAtual === 0}
          >
            Anterior
          </button>

          {Array.from({ length: totalPaginas }, (_, i) => (
            <button
              key={i}
              type="button"
              className={i === paginaAtual ? 'ativo' : ''}
              onClick={() => setPagina(i)}
              aria-current={i === paginaAtual ? 'page' : undefined}
            >
              {i + 1}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setPagina(paginaAtual + 1)}
            disabled={paginaAtual === totalPaginas - 1}
          >
            Próxima
          </button>
        </nav>
      )}

      {/* com nome e funcao agora dentro do card, este painel fica com a
          descricao que vem de /heroes/{key} */}
      <div className="herois-descricao" data-tab="content">
        {lista.map((heroi, i) => (
          <section
            key={heroi.key}
            className={
              heroiAtivo && heroi.key === heroiAtivo.key
                ? `ativo ${i % 2 ? 'show-down' : 'show-right'}`
                : ''
            }
          >
            <h2>{heroi.name}</h2>
            <p>{textoDa(heroi)}</p>
          </section>
        ))}
      </div>
    </section>
  );
}
