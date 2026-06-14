# Guia de Contribuicao — PortfolioHUB

Obrigado por considerar contribuir com o **PortfolioHUB**. Este documento descreve como colaboro no projeto: fluxo de branches, padrao de commits, processo de Pull Request e revisao de codigo. Seguir estas convencoes mantem o historico limpo e o `main` sempre estavel.

---

## 1. Fluxo de branches

A branch **`main` e protegida**: ninguem faz push direto nela. Todo trabalho acontece em *feature branches* que depois entram via Pull Request.

| Tipo de branch | Prefixo | Exemplo |
|----------------|---------|---------|
| Nova funcionalidade | `feat/` | `feat/galeria-de-projetos` |
| Correcao de bug | `fix/` | `fix/link-quebrado-rodape` |
| Documentacao | `docs/` | `docs/atualiza-readme` |
| Refatoracao | `refactor/` | `refactor/css-variaveis` |
| Manutencao / config | `chore/` | `chore/atualiza-dependabot` |

**Passo a passo:**

```bash
# Atualizar o main local
git checkout main
git pull origin main

# Criar a feature branch
git checkout -b feat/minha-funcionalidade

# Trabalhar, commitar e enviar
git push -u origin feat/minha-funcionalidade
```

---

## 2. Padrao de commits — Conventional Commits

Uso o padrao [Conventional Commits](https://www.conventionalcommits.org/pt-br/). O formato e:

```
<tipo>: <descricao curta no imperativo>

<corpo opcional explicando o porque>
```

**Tipos aceitos:**

| Tipo | Quando usar |
|------|-------------|
| `feat` | Nova funcionalidade |
| `fix` | Correcao de bug |
| `docs` | Apenas documentacao |
| `style` | Formatacao, espacos (sem mudar logica) |
| `refactor` | Refatoracao sem mudar comportamento |
| `test` | Adicao ou ajuste de testes |
| `chore` | Tarefas de manutencao, config, build |
| `perf` | Melhoria de performance |
| `ci` | Mudancas em CI/CD |

**Exemplos:**

```
feat: adiciona filtro de projetos por categoria
fix: corrige sobreposicao do menu em telas pequenas
docs: documenta o processo de deploy no README
```

Regras: descricao em portugues, no imperativo ("adiciona", nao "adicionado"), sem ponto final, primeira letra minuscula.

---

## 3. Processo de Pull Request

1. Garanta que sua branch esta atualizada com a `main`.
2. Abra o PR apontando para `main`.
3. Preencha o titulo no padrao Conventional Commits.
4. Na descricao, explique **o que** mudou e **por que**.
5. Vincule issues relacionadas (`Closes #12`).
6. Aguarde a revisao de codigo e a aprovacao antes do merge.

**Checklist antes de abrir o PR:**

- [ ] O site abre e funciona localmente
- [ ] Sem links quebrados ou erros no console
- [ ] Commits seguem Conventional Commits
- [ ] Documentacao atualizada, se necessario

---

## 4. Code review

Toda mudanca passa por revisao antes de entrar na `main`. Na revisao eu observo:

- **Funcionalidade:** a mudanca faz o que promete?
- **Clareza:** o codigo e legivel e bem nomeado?
- **Consistencia:** segue o estilo do projeto?
- **Escopo:** o PR esta focado e nao mistura assuntos?
- **Seguranca:** sem segredos no codigo, sem entrada nao validada.

O autor responde aos comentarios e ajusta o codigo. O merge so acontece apos aprovacao.

---

## 5. CODEOWNERS

O arquivo [`CODEOWNERS`](CODEOWNERS) define quem e responsavel por revisar o codigo. Atualmente, **@emannuelrb-art** e o owner de todo o repositorio (`*`), entao todo Pull Request requer a revisao dele antes do merge. Isso garante um ponto unico de qualidade e responsabilidade sobre o que entra no projeto.

---

Duvidas? Abra uma issue usando um dos templates em `.github/ISSUE_TEMPLATE/`.
