# Política de Segurança — PortfolioHUB

Este documento descreve como a segurança é tratada no repositório
[`emannuelrb-art/portfoliohub`](https://github.com/emannuelrb-art/portfoliohub) e como
reportar problemas de segurança de forma responsável.

O PortfolioHUB é uma aplicação estática (HTML + CSS + JavaScript puro)
hospedada no GitHub Pages em
[https://emannuelrb-art.github.io/portfoliohub/](https://emannuelrb-art.github.io/portfoliohub/).
Por ser um site estático, não há backend, banco de dados ou autenticação de
usuários finais. Ainda assim, mantenho uma postura ativa de segurança sobre o
**código**, as **dependências** e o **fluxo de publicação**.

---

## Versões Suportadas

Recebo correções de segurança apenas na versão atualmente publicada no GitHub
Pages, que corresponde ao código da branch `main`.

| Versão              | Branch  | Suportada          |
| ------------------- | ------- | ------------------ |
| Produção (atual)    | `main`  | :white_check_mark: |
| Pré-lançamento      | `dev/*` | :white_check_mark: |
| Tags antigas        | `< 1.0` | :x:                |

Como o site é entregue diretamente a partir da `main`, qualquer correção de
segurança aceita é publicada na mesma branch e fica imediatamente disponível em
produção.

---

## Escopo

### Dentro do escopo

- Vulnerabilidades no código-fonte do site (`index.html`, CSS, JavaScript).
- Falhas de segurança no navegador: **XSS (Cross-Site Scripting)**, injeção de
  HTML, manipulação insegura do DOM, uso inseguro de `innerHTML`/`eval`.
- Vazamento de segredos no histórico do Git (chaves, tokens, credenciais).
- Configuração insegura do GitHub Pages ou do fluxo de publicação (workflows).
- Vulnerabilidades em dependências declaradas no repositório.
- Links externos maliciosos ou recursos de terceiros carregados sem integridade.

### Fora do escopo

- Ataques de negação de serviço (DoS/DDoS) contra a infraestrutura do GitHub.
- Vulnerabilidades na própria plataforma GitHub Pages (devem ser reportadas ao
  GitHub via [HackerOne](https://hackerone.com/github)).
- Engenharia social contra o mantenedor.
- Resultados automatizados de scanners sem prova de impacto real (PoC).
- Ausência de cabeçalhos de segurança que o GitHub Pages não permite configurar.

---

## Como Reportar uma Vulnerabilidade

**Não abra uma _issue_ pública para vulnerabilidades de segurança.**

Prefira o canal privado:

1. **GitHub Security Advisories (recomendado):**
   acesse a aba **Security → Report a vulnerability** do repositório
   ([Privately reporting a security vulnerability](https://docs.github.com/code-security/security-advisories/guidance-on-reporting-and-writing/privately-reporting-a-security-vulnerability)).
   Esse canal cria um relatório privado, fora da visão pública.

2. **E-mail (alternativo):**
   `emannuelrb2@gmail.com` com o assunto `[SECURITY] PortfolioHUB`.

### O que incluir no relatório

- Descrição clara da vulnerabilidade e do impacto potencial.
- Passos detalhados para reproduzir (prova de conceito).
- Versão/URL afetada e navegador utilizado, quando aplicável.
- Sugestão de mitigação, se houver.

---

## SLA de Resposta

Comprometo-me com os seguintes prazos (dias úteis):

| Etapa                                  | Prazo alvo        |
| -------------------------------------- | ----------------- |
| Confirmação de recebimento             | até 48 horas      |
| Triagem inicial e classificação        | até 5 dias úteis  |
| Plano de correção definido             | até 10 dias úteis |
| Correção publicada (severidade alta)   | até 15 dias úteis |
| Correção publicada (severidade baixa)  | próximo ciclo     |

Manterei o reporter informado a cada etapa relevante do processo.

---

## Divulgação Responsável

Sigo o modelo de **divulgação coordenada**:

- A falha é mantida privada até que a correção esteja publicada.
- Após a correção, posso publicar um **GitHub Security Advisory** descrevendo o
  problema e o crédito ao reporter (se desejado).
- Peço um prazo razoável antes de qualquer divulgação pública.

---

## Boas Práticas Aplicadas neste Repositório

- **2FA obrigatório** na conta e na organização.
- **Branch protection** na `main` (PR obrigatório, revisão e proibição de
  _force-push_).
- **Dependabot** para alertas e atualizações de segurança de dependências.
- **Secret scanning + push protection** para impedir o envio de segredos.
- **Code scanning (CodeQL)** para análise estática automatizada.

O detalhamento completo está em
[`docs/03-seguranca.md`](../docs/03-seguranca.md).

---

_Última atualização: 14/06/2026._
