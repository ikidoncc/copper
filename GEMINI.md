# TODO List - React + TDD

Este projeto é uma aplicação de lista de tarefas (TODO List) desenvolvida utilizando **React**, **Vite**, **TypeScript** e seguindo rigorosamente a metodologia **TDD (Test-Driven Development)**.

## 🛠️ Stack Tecnológica

- **Frontend:** React 19
- **Build Tool:** Vite
- **Estilização:** Tailwind CSS v4 (Rosé Pine Theme + Typography)
- **Ícones:** Lucide React
- **Markdown:** React Markdown
- **Linguagem:** TypeScript
- **Gerenciador de Pacotes:** pnpm
- **Testes:** Vitest + React Testing Library + jsdom

## 🧪 Fluxo de TDD

Para cada nova funcionalidade, seguiremos o ciclo **Red-Green-Refactor**:

1.  **Red:** Escrever um teste que falha para a funcionalidade desejada.
2.  **Green:** Escrever o código mínimo necessário para fazer o teste passar.
3.  **Refactor:** Melhorar o código mantendo os testes passando.

## 📋 Requisitos do Projeto

1.  [x] Layout Dashboard com Sidebar lateral (Navegação/Filtros).
2.  [x] Dashboard de Estatísticas (Métricas de produtividade e Top Tags).
3.  [x] Níveis de Prioridade (Baixa, Média, Alta) com destaque visual.
4.  [x] Sub-tarefas (Checklists) interativas dentro de cada tarefa.
5.  [x] Adicionar uma nova tarefa via Modal (Título, Descrição, Datas, Tags).
6.  [x] Listar tarefas existentes com layout de cards modernos.
7.  [x] Marcar tarefa como concluída (Data de conclusão automática).
8.  [x] Remover uma tarefa (com confirmação detalhada).
9.  [x] Editar uma tarefa (Interface integrada ao card).
10. [x] Filtrar tarefas (Status, Tags e Datas: Hoje, Atrasadas, Próximas).
11. [x] Suporte a multi-idioma (Português/Inglês).
12. [x] Suporte a Markdown estilizado na descrição das tarefas.
13. [x] Pesquisa global (Título, Descrição, Tag, Data).
14. [x] Responsividade completa (Sidebar sobreposta no mobile).

## 🚀 Como Executar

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

## 📂 Estrutura de Arquivos de Teste

Os testes devem ser criados no diretório `src/components/ComponentName/__tests__/ComponentName.test.tsx` ou junto ao arquivo do componente com a extensão `.test.tsx`.

---

## 🗒️ Notas de Desenvolvimento

- Sempre use `screen` do `@testing-library/react` para consultas.
- Utilize `user-event` para simular interações do usuário.
- Garanta que todos os testes passem antes de solicitar uma nova implementação.
- **Regra de Negócio:** O botão de editar tarefas fica oculto quando a tarefa está marcada como concluída.
- **Prioridades:** Baixa (Subtle), Média (Gold), Alta (Love).
- **Sub-tarefas:** Podem ser marcadas individualmente; completar a tarefa principal completa todas as sub-tarefas.
- **Internacionalização:** O sistema suporta PT e EN.
- **Markdown:** As descrições das tarefas suportam formatação Markdown estilizada.
- **UX:** Layout Dashboard com Sidebar responsiva e Modais.
