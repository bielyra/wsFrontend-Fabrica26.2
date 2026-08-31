// Textos fixos da pagina. E o unico arquivo que precisa ser editado para
// mudar o conteudo do FAQ e do Contato -- os componentes so iteram estas listas.

// FAQ sobre o projeto. Adicione ou remova itens a vontade: o accordion se
// ajusta sozinho e o primeiro item ja abre aberto.
export const faq = [
  {
    pergunta: 'O que é o Overwatch?',
    resposta: 'Overwatch é um jogo de tiro em primeira pessoa (FPS) desenvolvido pela Blizzard Entertainment, lançado em 2016. O jogo apresenta uma variedade de heróis, cada um com habilidades únicas, e se concentra em partidas multiplayer em equipe. ',
  },
  {
    pergunta: 'De onde vem os dados dos heróis?',
    resposta: 'Os dados dos heróis são obtidos diretamente da OverFast API , incluindo suas estatísticas, habilidades e a posição de cada herói no jogo.',
  },
  {
    pergunta: 'Quais tecnologias foram usadas?',
    resposta: 'O projeto foi desenvolvido utilizando HTML, CSS e JavaScript com React e Vite.',
  }
];

// Secao de contato do rodape da pagina. Cada item pode ser um texto simples ou
// um objeto { rotulo, url }: com url o Contato mostra so o rotulo, como link
// para a url -- o endereco fica no href e nao aparece na tela.
export const contato = {
  dados: [
    { rotulo: 'Linkedin', url: 'https://www.linkedin.com/in/gabriel-lyra-91b97a24a' },
    { rotulo: 'GitHub', url: 'https://github.com/bielyra' },
    'Ciências da Computação - UNIPÊ',
    'Fábrica de Software - 2026.2',
  ],
};

export const copyright = 'Fábrica de Software - ©2026, Todos os direitos reservados.';
