# 🌲 Rosé Pine TODO List - React + TDD

Uma aplicação de lista de tarefas moderna e minimalista, construída com **React 19**, **Vite** e **Tailwind CSS v4**, seguindo rigorosamente as práticas de **TDD (Test-Driven Development)**.

## ✨ Funcionalidades

- ✅ **CRUD Completo:** Adicionar, listar, editar e remover tarefas.
- 🛡️ **Segurança:** Confirmação antes de excluir tarefas para evitar erros acidentais.
- 🔍 **Filtros Inteligentes:** Visualize todas as tarefas, apenas as ativas ou apenas as concluídas.
- 🌓 **Temas Dinâmicos:** Suporte a Dark Mode (Rosé Pine Moon) e Light Mode (Rosé Pine Dawn) com troca manual.
- 🌐 **Internacionalização:** Suporte completo a Português (PT) e Inglês (EN).
- 🎨 **Design Elegante:** Interface polida utilizando a paleta de cores Rosé Pine e ícones da Lucide React.
- 🧪 **TDD Nativo:** 100% das funcionalidades cobertas por testes automatizados.

## 🛠️ Stack Tecnológica

- **Core:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Ícones:** [Lucide React](https://lucide.dev/)
- **Testes:** [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- **Gerenciador de Pacotes:** [pnpm](https://pnpm.io/)

## 🚀 Como Começar

### Pré-requisitos
- Node.js (v18+)
- pnpm

### Instalação
1. Clone o repositório
2. Instale as dependências:
   ```bash
   pnpm install
   ```

### Scripts Disponíveis
- `pnpm dev`: Inicia o servidor de desenvolvimento.
- `pnpm test`: Executa os testes automatizados (Vitest).
- `pnpm build`: Gera o build de produção.
- `pnpm lint`: Executa a verificação do ESLint.

## 🧪 Estratégia de Testes

O projeto segue o ciclo **Red-Green-Refactor**:
1. Escrevemos um teste que falha para a nova funcionalidade.
2. Implementamos o código mínimo para o teste passar.
3. Refatoramos o código mantendo a integridade dos testes.

Os testes cobrem interações do usuário, mudanças de estado, persistência de UI (filtros/temas) e acessibilidade (`aria-labels`).

## 🎨 Paleta de Cores (Rosé Pine)
Este projeto utiliza a estética [Rosé Pine](https://rosepinetheme.com/):
- **Dawn:** Para um visual claro e relaxante.
- **Moon:** Para um dark mode focado em produtividade e conforto visual.

---
Desenvolvido com ❤️ e foco em qualidade de código.
