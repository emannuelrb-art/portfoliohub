/**
 * data/projetos.js
 * ----------------------------------------------------------------------------
 * Fonte unica de dados dos projetos exibidos no PortfolioHUB.
 *
 * Cada item segue o formato:
 *   {
 *     titulo:   string  -> nome do projeto
 *     descricao:string  -> resumo curto (1 a 2 linhas)
 *     tags:     string[]-> tecnologias usadas
 *     destaque: boolean -> true coloca o card em evidencia (borda + selo)
 *   }
 *
 * O array e consumido por assets/script.js, que renderiza os cards.
 * Sao projetos de estudo que fiz durante a faculdade.
 * ----------------------------------------------------------------------------
 */
const PROJETOS = [
  {
    titulo: "Lista de Tarefas",
    descricao:
      "App de to-do list que salva as tarefas no navegador (localStorage). Da para adicionar, marcar como feita e remover.",
    tags: ["HTML", "CSS", "JavaScript"],
    destaque: true
  },
  {
    titulo: "Calculadora Web",
    descricao:
      "Calculadora simples feita com JavaScript, praticando manipulacao do DOM e tratamento de eventos de clique.",
    tags: ["JavaScript", "DOM"],
    destaque: false
  },
  {
    titulo: "Quiz de Perguntas",
    descricao:
      "Jogo de perguntas e respostas com pontuacao no final. Exercicio de logica de programacao e estruturas condicionais.",
    tags: ["JavaScript", "Logica"],
    destaque: true
  },
  {
    titulo: "Pagina de Cadastro",
    descricao:
      "Formulario de cadastro com validacao dos campos (e-mail, senha) feita no proprio navegador antes do envio.",
    tags: ["HTML", "CSS", "Validacao"],
    destaque: false
  },
  {
    titulo: "Galeria de Imagens",
    descricao:
      "Galeria de fotos responsiva usando CSS Grid, que se adapta do celular ao desktop sem quebrar o layout.",
    tags: ["CSS", "Grid", "Responsivo"],
    destaque: true
  },
  {
    titulo: "Conversor de Unidades",
    descricao:
      "Pequeno conversor (temperatura e medidas) que mostra o resultado em tempo real conforme eu digito.",
    tags: ["JavaScript", "DOM"],
    destaque: false
  }
];

// Exporto para o escopo global (sem modulos ES) para uso em GitHub Pages.
window.PROJETOS = PROJETOS;
