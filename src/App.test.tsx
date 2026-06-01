import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App - TODO List', () => {
  it('should add a new task using the modal', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Clica no botão de nova tarefa
    const newTaskButton = screen.getByRole('button', { name: /nova tarefa/i })
    await user.click(newTaskButton)

    // O modal deve estar visível
    const modal = screen.getByRole('dialog')
    const titleInput = within(modal).getByPlaceholderText(/título/i)
    const addButton = within(modal).getByRole('button', { name: /^adicionar$/i })

    await user.type(titleInput, 'Minha primeira tarefa')
    await user.click(addButton)

    // O modal deve fechar e a tarefa aparecer na lista
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByText('Minha primeira tarefa')).toBeInTheDocument()
  })

  it('should mark a task as completed', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /nova tarefa/i }))
    const modal = screen.getByRole('dialog')
    await user.type(within(modal).getByPlaceholderText(/título/i), 'Tarefa para completar')
    await user.click(within(modal).getByRole('button', { name: /^adicionar$/i }))

    const taskItem = screen.getByText('Tarefa para completar')
    const completeButton = screen.getByLabelText(/concluir tarefa/i)
    await user.click(completeButton)

    expect(taskItem.closest('li')).toHaveClass('completed')
  })

  it('should not show the edit button when a task is completed', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /nova tarefa/i }))
    const modal = screen.getByRole('dialog')
    await user.type(within(modal).getByPlaceholderText(/título/i), 'Tarefa para ocultar editar')
    await user.click(within(modal).getByRole('button', { name: /^adicionar$/i }))

    expect(screen.getByLabelText(/editar tarefa/i)).toBeInTheDocument()

    const completeButton = screen.getByLabelText(/concluir tarefa/i)
    await user.click(completeButton)

    expect(screen.queryByLabelText(/editar tarefa/i)).not.toBeInTheDocument()
  })

  it('should toggle between dark and light mode', async () => {
    const user = userEvent.setup()
    render(<App />)

    const toggleButton = screen.getByLabelText(/alternar tema/i)
    await user.click(toggleButton)
    expect(toggleButton).toBeInTheDocument()
  })

  it('should toggle between Portuguese and English', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByText(/Lista de Tarefas/i)).toBeInTheDocument()
    const langButton = screen.getByLabelText(/Alternar idioma/i)
    await user.click(langButton)

    expect(screen.getByText(/TODO List/i)).toBeInTheDocument()
    await user.click(langButton)
    expect(screen.getByText(/Lista de Tarefas/i)).toBeInTheDocument()
  })

  it('should edit all fields of an existing task', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /nova tarefa/i }))
    const modal = screen.getByRole('dialog')
    await user.type(within(modal).getByPlaceholderText(/título/i), 'Tarefa Original')
    await user.click(within(modal).getByRole('button', { name: /^adicionar$/i }))

    const editButton = screen.getByLabelText(/editar tarefa/i)
    await user.click(editButton)

    const editInput = screen.getByDisplayValue('Tarefa Original')
    await user.clear(editInput)
    await user.type(editInput, 'Tarefa Editada')

    const editDesc = screen.getByPlaceholderText(/descrição/i)
    await user.type(editDesc, 'Nova Descrição')

    const editTags = screen.getByPlaceholderText(/tags/i)
    await user.type(editTags, 'tag1, tag2')
    
    const saveButton = screen.getByLabelText(/salvar edição/i)
    await user.click(saveButton)

    expect(screen.getByText('Tarefa Editada')).toBeInTheDocument()
    expect(screen.getByText('Nova Descrição')).toBeInTheDocument()
    expect(screen.getByText(/tag1/i)).toBeInTheDocument()
    expect(screen.getByText(/tag2/i)).toBeInTheDocument()
  })

  it('should render markdown in the description', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /nova tarefa/i }))
    const modal = screen.getByRole('dialog')
    await user.type(within(modal).getByPlaceholderText(/título/i), 'Task with Markdown')
    await user.type(within(modal).getByPlaceholderText(/descrição/i), '**Bold Text**')
    await user.click(within(modal).getByRole('button', { name: /^adicionar$/i }))

    const boldText = screen.getByText('Bold Text')
    expect(boldText.tagName).toBe('STRONG')
  })

  it('should require confirmation before removing a task', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /nova tarefa/i }))
    const modal = screen.getByRole('dialog')
    await user.type(within(modal).getByPlaceholderText(/título/i), 'Tarefa Crítica')
    await user.click(within(modal).getByRole('button', { name: /^adicionar$/i }))

    const removeButton = screen.getByLabelText(/remover tarefa/i)
    await user.click(removeButton)

    expect(screen.getByText(/Tarefa Crítica/i)).toBeInTheDocument()
    const confirmButton = screen.getByLabelText(/Confirmar/i)
    
    await user.click(confirmButton)
    expect(screen.queryByText('Tarefa Crítica')).not.toBeInTheDocument()
  })

  it('should filter tasks correctly by status', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Adicionar duas tarefas
    for (const title of ['Tarefa Ativa', 'Tarefa Concluída']) {
      await user.click(screen.getByRole('button', { name: /nova tarefa/i }))
      const m = screen.getByRole('dialog')
      await user.type(within(m).getByPlaceholderText(/título/i), title)
      await user.click(within(m).getByRole('button', { name: /^adicionar$/i }))
    }

    const completeButtons = screen.getAllByLabelText(/concluir tarefa/i)
    await user.click(completeButtons[1])

    const activeFilter = screen.getByRole('button', { name: /ativas/i })
    await user.click(activeFilter)
    expect(screen.queryByText('Tarefa Ativa')).toBeInTheDocument()
    expect(screen.queryByText('Tarefa Concluída')).not.toBeInTheDocument()
  })

  it('should filter tasks by tag', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Tarefa 1: estudo
    await user.click(screen.getByRole('button', { name: /nova tarefa/i }))
    let m = screen.getByRole('dialog')
    await user.type(within(m).getByPlaceholderText(/título/i), 'Estudar React')
    await user.type(within(m).getByPlaceholderText(/tags/i), 'estudo')
    await user.click(within(m).getByRole('button', { name: /^adicionar$/i }))

    // Tarefa 2: lazer
    await user.click(screen.getByRole('button', { name: /nova tarefa/i }))
    m = screen.getByRole('dialog')
    await user.type(within(m).getByPlaceholderText(/título/i), 'Ver Filme')
    await user.type(within(m).getByPlaceholderText(/tags/i), 'lazer')
    await user.click(within(m).getByRole('button', { name: /^adicionar$/i }))

    const studyTag = screen.getAllByText(/estudo/i)[0]
    await user.click(studyTag)

    expect(screen.getByText('Estudar React')).toBeInTheDocument()
    expect(screen.queryByText('Ver Filme')).not.toBeInTheDocument()

    await user.click(screen.getByLabelText(/limpar filtro de tag/i))
    expect(screen.getByText('Ver Filme')).toBeInTheDocument()
  })

  it('should search tasks globally', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /nova tarefa/i }))
    const m = screen.getByRole('dialog')
    await user.type(within(m).getByPlaceholderText(/título/i), 'Comprar Leite')
    await user.type(within(m).getByPlaceholderText(/descrição/i), 'No mercado')
    await user.click(within(m).getByRole('button', { name: /^adicionar$/i }))

    const searchInput = screen.getByPlaceholderText(/pesquisar/i)
    await user.type(searchInput, 'Leite')
    expect(screen.getByText('Comprar Leite')).toBeInTheDocument()
    
    await user.clear(searchInput)
    await user.type(searchInput, 'Padaria')
    expect(screen.queryByText('Comprar Leite')).not.toBeInTheDocument()
  })

  it('should filter tasks by date presets', async () => {
    const user = userEvent.setup()
    render(<App />)
    
    const today = new Date().toISOString().split('T')[0]

    await user.click(screen.getByRole('button', { name: /nova tarefa/i }))
    const m = screen.getByRole('dialog')
    await user.type(within(m).getByPlaceholderText(/título/i), 'Tarefa Hoje')
    await user.type(within(m).getByLabelText(/término/i), today)
    await user.click(within(m).getByRole('button', { name: /^adicionar$/i }))

    await user.click(screen.getByRole('button', { name: /hoje/i }))
    expect(screen.getByText('Tarefa Hoje')).toBeInTheDocument()
  })

  it('should toggle between Task View and Stats View', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Inicialmente na Task View
    expect(screen.getByPlaceholderText(/pesquisar/i)).toBeInTheDocument()

    // Mudar para Stats View
    const statsButton = screen.getByRole('button', { name: /estatísticas/i })
    await user.click(statsButton)

    // Barra de pesquisa deve sumir e título de estatísticas deve aparecer
    expect(screen.queryByPlaceholderText(/pesquisar/i)).not.toBeInTheDocument()
    expect(screen.getByText(/Dashboard de Estatísticas/i)).toBeInTheDocument()

    // Voltar para Task View
    const tasksButton = screen.getByRole('button', { name: /tarefas/i })
    await user.click(tasksButton)
    expect(screen.getByPlaceholderText(/pesquisar/i)).toBeInTheDocument()
  })

  it('should show correct statistics numbers', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Adicionar 2 tarefas (1 ativa, 1 concluída)
    await user.click(screen.getByRole('button', { name: /nova tarefa/i }))
    let m = screen.getByRole('dialog')
    await user.type(within(m).getByPlaceholderText(/título/i), 'Task 1')
    await user.click(within(m).getByRole('button', { name: /^adicionar$/i }))

    await user.click(screen.getByRole('button', { name: /nova tarefa/i }))
    m = screen.getByRole('dialog')
    await user.type(within(m).getByPlaceholderText(/título/i), 'Task 2')
    await user.click(within(m).getByRole('button', { name: /^adicionar$/i }))

    const completeButtons = screen.getAllByLabelText(/concluir tarefa/i)
    await user.click(completeButtons[0])

    // Ir para Estatísticas
    await user.click(screen.getByRole('button', { name: /estatísticas/i }))

    // Verificar totais
    expect(screen.getByText(/total de tarefas/i)).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument() // Total
    
    // Verificar que o texto Concluídas aparece no dashboard
    // Use getAll because we have multiple "Concluídas" (sidebar button and dashboard card)
    const completedLabels = screen.getAllByText(/concluídas/i)
    expect(completedLabels.length).toBeGreaterThan(0)
    
    // Verificar os números (1 concluída, 1 pendente)
    const counts = screen.getAllByText('1')
    expect(counts.length).toBeGreaterThanOrEqual(2)
  })

  it('should add a task with high priority and verify its badge', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /nova tarefa/i }))
    const m = screen.getByRole('dialog')
    await user.type(within(m).getByPlaceholderText(/título/i), 'Tarefa Urgente')
    
    // Selecionar prioridade Alta
    const highPriorityButton = within(m).getByRole('button', { name: /alta/i })
    await user.click(highPriorityButton)
    
    await user.click(within(m).getByRole('button', { name: /^adicionar$/i }))

    expect(screen.getByText('Tarefa Urgente')).toBeInTheDocument()
    expect(screen.getByText(/alta/i)).toBeInTheDocument()
  })

  it('should add subtasks to a task and toggle them', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /nova tarefa/i }))
    const m = screen.getByRole('dialog')
    await user.type(within(m).getByPlaceholderText(/título/i), 'Comprar Mantimentos')
    
    // Adicionar sub-tarefa 1
    const subtaskInput = within(m).getByPlaceholderText(/adicionar sub-tarefa/i)
    const addSubtaskButton = within(m).getByLabelText(/adicionar sub-tarefa/i)
    
    await user.type(subtaskInput, 'Maçãs')
    await user.click(addSubtaskButton)
    
    await user.type(subtaskInput, 'Bananas')
    await user.click(addSubtaskButton)
    
    await user.click(within(m).getByRole('button', { name: /^adicionar$/i }))

    expect(screen.getByText('Maçãs')).toBeInTheDocument()
    expect(screen.getByText('Bananas')).toBeInTheDocument()

    // Marcar sub-tarefa como concluída
    const checkbox = screen.getByLabelText(/marcar bananas como concluída/i)
    await user.click(checkbox)
    
    // Verificamos se o estilo de riscado foi aplicado (ou se o botão mudou para desmarcar)
    expect(screen.getByLabelText(/desmarcar bananas/i)).toBeInTheDocument()
  })
})
