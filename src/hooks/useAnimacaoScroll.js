import { useEffect } from 'react';

// Versao React do modulo animacao-scroll.js do curso. Continua imperativo de
// proposito: guardar a visibilidade em estado dispararia um render a cada scroll.
// Mexer no classList aqui e seguro porque o className dessas sections e uma
// string fixa no JSX -- como a prop nunca muda, o React nao reescreve o atributo
// e a classe "ativo" adicionada aqui sobrevive aos re-renders.
//
// `dependencia` existe porque as sections mudam de altura quando os herois
// chegam da API: sem isso o calculo ficaria preso as posicoes da tela vazia.
export default function useAnimacaoScroll(dependencia) {
  useEffect(() => {
    const sections = document.querySelectorAll('[data-anime="scroll"]');
    if (!sections.length) return;

    const windowMetade = window.innerHeight * 0.6;

    function animaScroll() {
      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;
        section.classList.toggle('ativo', sectionTop - windowMetade < 0);
      });
    }

    animaScroll();
    window.addEventListener('scroll', animaScroll);
    return () => window.removeEventListener('scroll', animaScroll);
  }, [dependencia]);
}
