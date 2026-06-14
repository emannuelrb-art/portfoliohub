# PortfolioHUB

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Deploy GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages-222?logo=github)](https://emannuelrb-art.github.io/portfoliohub/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](#tecnologias)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](#tecnologias)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](#tecnologias)

> Plataforma centralizada para exibir e gerenciar projetos e portfolios digitais — um hub único onde meus trabalhos ficam organizados, acessiveis e prontos para compartilhar.

- **Site (producao):** https://emannuelrb-art.github.io/portfoliohub/
- **Repositorio:** https://github.com/emannuelrb-art/portfoliohub

---

## Sobre o projeto

O **PortfolioHUB** nasceu para resolver um problema simples: meus projetos estavam espalhados por links, prints e pastas soltas. Eu queria um lugar so — um *hub* — para reunir tudo, exibir cada trabalho de forma profissional e ainda manter o controle de versao via Git.

O site e estatico (HTML, CSS e JavaScript puro), sem nenhum framework, justamente para rodar direto no **GitHub Pages** sem etapa de build complexa. Durante todo o processo de planejamento, estruturacao e documentacao, contei com o apoio do **Google Gemini** como assistente e guia.

---

## Screenshot

> _Adicione aqui uma captura do site após publicar: salve a imagem em `assets/screenshot.png` e descomente a linha abaixo._

<!-- ![Screenshot do PortfolioHUB](assets/screenshot.png) -->

🔗 **Site no ar:** https://emannuelrb-art.github.io/portfoliohub/

---

## Tecnologias

| Camada | Tecnologia | Por que eu escolhi |
|--------|------------|--------------------|
| Estrutura | HTML5 | Semantico, leve, zero dependencia |
| Estilo | CSS3 | Controle total do visual sem peso de framework |
| Interacao | JavaScript (puro / vanilla) | Suficiente para o escopo, sem build step |
| Hospedagem | GitHub Pages | Gratis, integrado ao repositorio, deploy automatico |
| CI/CD | GitHub Actions | Publica o site a cada push na `main` |
| Assistente | Google Gemini | Guia durante planejamento e documentacao |

---

## Como rodar localmente

Como o site e 100% estatico, basta servir a pasta raiz. Eu uso uma das opcoes abaixo.

**Opcao 1 — abrir direto no navegador**

```bash
# Clonar o repositorio
git clone https://github.com/emannuelrb-art/portfoliohub.git
cd portfoliohub
# Abrir o index.html no navegador (Windows)
start index.html
```

**Opcao 2 — servidor local (recomendado, evita problemas de caminho)**

```bash
# Com Python 3
python -m http.server 8000

# Ou com Node.js
npx serve .
```

Depois e so acessar `http://localhost:8000`.

---

## Deploy (GitHub Pages)

O deploy e **automatico**. Configurei um workflow do GitHub Actions (`.github/workflows/pages.yml`) que, a cada `push` na branch `main`:

1. Faz checkout do codigo.
2. Configura o GitHub Pages (`actions/configure-pages`).
3. Empacota a raiz do projeto como artefato (`actions/upload-pages-artifact`).
4. Publica no GitHub Pages (`actions/deploy-pages`).

Para ativar (uma vez): **Settings -> Pages -> Build and deployment -> Source: GitHub Actions**.

A partir dai, todo commit na `main` atualiza o site em https://emannuelrb-art.github.io/portfoliohub/.

---

## Estrutura de pastas

```
portfoliohub/
├── index.html                  # Pagina principal do hub
├── assets/                     # Estilos e scripts (vanilla JS)
│   ├── styles.css
│   └── script.js
├── data/                       # Dados dos projetos
│   └── projetos.js             # const PROJETOS (fonte unica de dados)
├── .github/
│   ├── workflows/
│   │   └── pages.yml           # Deploy automatico no GitHub Pages
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── dependabot.yml          # Atualizacoes do GitHub Actions
├── CODEOWNERS                  # Dono do codigo (revisao obrigatoria)
├── CONTRIBUTING.md             # Guia de colaboracao
├── SECURITY.md                 # Politica de seguranca
├── LICENSE                     # Licenca MIT
├── .gitignore
└── README.md
```

---

## Seguranca

Levo a serio o reporte responsavel de vulnerabilidades. Se voce encontrar algum problema de seguranca, **nao** abra uma issue publica — siga o processo descrito em [SECURITY.md](SECURITY.md).

---

## Contribuindo

Contribuicoes sao bem-vindas. O fluxo de branches, o padrao de commits (Conventional Commits) e o processo de Pull Request estao documentados em [CONTRIBUTING.md](CONTRIBUTING.md).

---

## Licenca

Distribuido sob a licenca **MIT**. Veja [LICENSE](LICENSE) para os termos completos.

---

## Creditos

Projeto desenvolvido por **Emannuel** como trabalho academico (UniCEUB / CEUB EaD).

Feito com apoio do **Google Gemini**, usado como assistente e guia durante todo o processo de planejamento, estruturacao e documentacao.
