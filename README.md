# 🌲 Rosé Pine TODO List - React + TDD

Uma aplicação de lista de tarefas moderna e minimalista, construída com **React 19**, **Vite** e **Tailwind CSS v4**, seguindo rigorosamente as práticas de **TDD (Test-Driven Development)**.

## ✨ Funcionalidades

- 📝 **Modelo de Tarefa Rico:** Título, Descrição (com suporte a **Markdown**), Datas e Tags.
- ✅ **CRUD Completo:** Adicionar, listar, editar e remover tarefas (com edição de todos os campos).
- 🛡️ **Segurança:** Confirmação antes de excluir tarefas para evitar erros acidentais.
- 🔍 **Pesquisa Global:** Encontre tarefas rapidamente pesquisando por título, descrição, tags ou datas.
- 🔍 **Filtros Avançados:** Filtre por status (Ativas/Concluídas) e por Tags específicas.
- 📅 **Gestão de Datas:** Acompanhe datas de início, término e conclusão automática.
- 🌓 **Temas Dinâmicos:** Suporte a Dark Mode (Rosé Pine Moon) e Light Mode (Rosé Pine Dawn).
- 🌐 **Internacionalização:** Suporte completo a Português (PT) e Inglês (EN).
- 🧪 **TDD Nativo:** 100% de cobertura das funcionalidades críticas com Vitest.

## 🛠️ Stack Tecnológica

- **Core:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/)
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
- Criação e edição de tarefas complexas (todos os campos).
- Renderização de Markdown nas descrições.
- Funcionalidade de pesquisa global e filtros combinados.
- Alternância de temas e idiomas.
- Comportamento da UI e acessibilidade.

---
Desenvolvido com ❤️ e foco em qualidade de código.
