/**
 * data/projetos.js
 * ----------------------------------------------------------------------------
 * Fonte unica de dados dos projetos exibidos no PortfolioHUB.
 *
 * Cada item segue o formato:
 *   {
 *     titulo:   string  -> nome do projeto
 *     descricao:string  -> resumo curto (1 a 2 linhas)
 *     tags:     string[]-> tecnologias / areas
 *     destaque: boolean -> true coloca o card em evidencia (borda + selo)
 *   }
 *
 * O array e consumido por assets/script.js, que renderiza os cards.
 * Mantenho os dados separados do JS de comportamento para facilitar a edicao.
 * ----------------------------------------------------------------------------
 */
const PROJETOS = [
  {
    titulo: "Carrosel Studio",
    descricao:
      "App desktop em Electron com IA Gemini que cria carrosseis de conteudo prontos para publicar, do roteiro ao design.",
    tags: ["Electron", "IA", "Design"],
    destaque: true
  },
  {
    titulo: "Jarvis",
    descricao:
      "Assistente de voz maos-livres para o carro (Android + iOS) com cerebro local e gate de autorizacao por commit fisico.",
    tags: ["Voz", "IA", "Mobile"],
    destaque: true
  },
  {
    titulo: "Ultra-Inspecao",
    descricao:
      "Ferramenta de auditoria profissional de perfis de Instagram: coleta dados reais e gera diagnostico estrategico.",
    tags: ["Automacao", "Data", "Playwright"],
    destaque: false
  },
  {
    titulo: "Porta 164",
    descricao:
      "Agencia de branding e identidade visual com metodo proprio C.A.L.M. para construir marcas com estrategia antes da estetica.",
    tags: ["Branding", "Estrategia"],
    destaque: true
  },
  {
    titulo: "Pipeline 3D Arquitetura",
    descricao:
      "Automacao que converte planta baixa 2D em render 3D realista no Blender, encurtando horas de modelagem manual.",
    tags: ["Blender", "Automacao", "3D"],
    destaque: false
  },
  {
    titulo: "Mapa do CRO",
    descricao:
      "Plataforma SaaS de revalidacao medica construida em Next.js + Supabase, com cronograma, questionarios e niveis.",
    tags: ["Next.js", "Supabase", "SaaS"],
    destaque: false
  }
];

// Exporto para o escopo global (sem modulos ES) para uso em GitHub Pages.
window.PROJETOS = PROJETOS;
