# 🌲 Rosé Pine TODO List - React + TDD

Uma aplicação de lista de tarefas moderna e minimalista, construída com **React 19**, **Vite** e **Tailwind CSS v4**, seguindo rigorosamente as práticas de **TDD (Test-Driven Development)**.

## ✨ Funcionalidades

- 📋 **Layout Dashboard:** Sidebar lateral para navegação e filtros, com área principal dinâmica.
- 📊 **Dashboard de Estatísticas:** Visualize métricas de produtividade, total de tarefas e ranking de tags.
- 🚩 **Níveis de Prioridade:** Organize tarefas por importância (Baixa, Média, Alta) com identificação visual.
- 📎 **Sub-tarefas (Checklists):** Divida tarefas grandes em passos menores e acompanhe o progresso.
- 📝 **Modelo de Tarefa Rico:** Título, Descrição (com suporte a **Markdown**), Datas e Tags.
- ✨ **Cadastro via Modal:** Interface limpa que utiliza modais para adição de novas tarefas.
- ✅ **CRUD Completo:** Adicionar, listar, editar e remover tarefas (com edição integrada).
- 🛡️ **Segurança:** Confirmação antes de excluir tarefas para evitar erros acidentais.
- 🔍 **Pesquisa Global:** Encontre tarefas rapidamente pesquisando por título, descrição, tags ou datas.
- 🔍 **Filtros Avançados:** Filtre por status (Ativas/Concluídas), Tags e Datas (Hoje, Atrasadas, Próximas).
- 📅 **Gestão de Datas:** Acompanhe datas de início, término e conclusão automática.
- 🌓 **Temas Dinâmicos:** Suporte a Dark Mode (Rosé Pine Moon) e Light Mode (Rosé Pine Dawn).
- 🌐 **Internacionalização:** Suporte completo a Português (PT) e Inglês (EN).
- 🧪 **TDD Nativo:** 100% de cobertura das funcionalidades críticas com Vitest.

## 🛠️ Stack Tecnológica

- **Core:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/) + [@tailwindcss/typography](https://github.com/tailwindlabs/tailwindcss-typography)
- **Markdown:** [React Markdown](https://github.com/remarkjs/react-markdown)
- **Ícones:** [Lucide React](https://lucide.dev/)
- **Testes:** [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- **Gerenciador de Pacotes:** [pnpm](https://pnpm.io/)

## 🚀 Como Começar

### Instalação
```bash
pnpm install
```

### Executar Testes
```bash
pnpm test
```

### Executar em Desenvolvimento
```bash
pnpm dev
```

## 🧪 Estratégia de Testes

O projeto segue o ciclo **Red-Green-Refactor**. Os testes validam:
- Fluxos completos de CRUD utilizando modais e cards.
- Gerenciamento de sub-tarefas e prioridades.
- Cálculos dinâmicos de estatísticas e métricas de produtividade.
- Lógicas de filtragem temporal e busca global.
- Renderização de Markdown e estilização Typography.
- Alternância de temas, idiomas e responsividade da Sidebar.

---
Desenvolvido com ❤️ e foco em qualidade de código.
