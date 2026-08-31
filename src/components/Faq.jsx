import { Fragment, useState } from 'react';
import { faq } from '../data/conteudo';

// Versao React do modulo accordion.js do curso. Como no original, cada item
// abre e fecha por conta propria (da para ter varios abertos ao mesmo tempo)
// e o primeiro ja comeca aberto.
export default function Faq() {
  const [abertos, setAbertos] = useState([0]);

  function alternar(indice) {
    setAbertos((atuais) =>
      atuais.includes(indice)
        ? atuais.filter((i) => i !== indice)
        : [...atuais, indice],
    );
  }

  return (
    <section className="grid-section faq" data-anime="scroll" id="faq">
      <h3 className="titulo">sobre o projeto</h3>
      <dl className="faq-lista" data-anime="accordion">
        {faq.map((item, i) => {
          const classe = abertos.includes(i) ? 'ativo' : '';
          return (
            <Fragment key={item.pergunta}>
              <dt className={classe} onClick={() => alternar(i)}>
                {item.pergunta}
              </dt>
              <dd className={classe}>{item.resposta}</dd>
            </Fragment>
          );
        })}
      </dl>
    </section>
  );
}
