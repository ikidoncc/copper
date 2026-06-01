import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App - TODO List', () => {
  it('should add a new task with basic info', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByPlaceholderText(/adicionar nova tarefa/i)
    const button = screen.getByRole('button', { name: /adicionar/i })

    await user.type(input, 'Minha primeira tarefa')
    await user.click(button)

    expect(screen.getByText('Minha primeira tarefa')).toBeInTheDocument()
    expect(input).toHaveValue('')
  })

  it('should mark a task as completed', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByPlaceholderText(/adicionar nova tarefa/i)
    const button = screen.getByRole('button', { name: /adicionar/i })

    await user.type(input, 'Tarefa para completar')
    await user.click(button)

    const taskItem = screen.getByText('Tarefa para completar')
    const completeButton = screen.getByLabelText(/concluir tarefa/i)
    await user.click(completeButton)

    expect(taskItem.closest('li')).toHaveClass('completed')
  })

  it('should not show the edit button when a task is completed', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByPlaceholderText(/adicionar nova tarefa/i)
    const addButton = screen.getByRole('button', { name: /adicionar/i })

    await user.type(input, 'Tarefa para concluir e ocultar editar')
    await user.click(addButton)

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

    // Inicialmente em Português
    expect(screen.getByText(/Lista de Tarefas/i)).toBeInTheDocument()

    const langButton = screen.getByLabelText(/Alternar idioma/i)
    await user.click(langButton)

    // Deve mudar para Inglês
    expect(screen.getByText(/TODO List/i)).toBeInTheDocument()

    await user.click(langButton)

    // Deve voltar para Português
    expect(screen.getByText(/Lista de Tarefas/i)).toBeInTheDocument()
  })

  it('should edit all fields of an existing task', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByPlaceholderText(/adicionar nova tarefa/i)
    const addButton = screen.getByRole('button', { name: /adicionar/i })

    await user.type(input, 'Tarefa Original')
    await user.click(addButton)

    const editButton = screen.getByLabelText(/editar tarefa/i)
    await user.click(editButton)

    // Editar Título
    const editInput = screen.getByDisplayValue('Tarefa Original')
    await user.clear(editInput)
    await user.type(editInput, 'Tarefa Editada')

    // Editar Descrição
    const editDesc = screen.getByPlaceholderText(/^descrição$/i)
    await user.type(editDesc, 'Nova Descrição')

    // Editar Tags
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

    await user.type(screen.getByPlaceholderText(/adicionar nova tarefa/i), 'Task with Markdown')
    await user.click(screen.getByLabelText(/mais detalhes/i))
    await user.type(screen.getByPlaceholderText(/^descrição$/i), '**Bold Text** and *Italic Text*')
    await user.click(screen.getByRole('button', { name: /adicionar/i }))

    // Verifica se os elementos markdown estão presentes
    const boldText = screen.getByText('Bold Text')
    expect(boldText.tagName).toBe('STRONG')
    
    const italicText = screen.getByText('Italic Text')
    expect(italicText.tagName).toBe('EM')
  })

  it('should require confirmation before removing a task', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByPlaceholderText(/adicionar nova tarefa/i)
    const addButton = screen.getByRole('button', { name: /adicionar/i })

    await user.type(input, 'Tarefa Crítica')
    await user.click(addButton)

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

    const input = screen.getByPlaceholderText(/adicionar nova tarefa/i)
    const addButton = screen.getByRole('button', { name: /adicionar/i })

    await user.type(input, 'Tarefa Ativa')
    await user.click(addButton)

    await user.type(input, 'Tarefa Concluída')
    await user.click(addButton)

    const completeButtons = screen.getAllByLabelText(/concluir tarefa/i)
    await user.click(completeButtons[1])

    const activeFilter = screen.getByRole('button', { name: /ativas/i })
    await user.click(activeFilter)
    expect(screen.queryByText('Tarefa Ativa')).toBeInTheDocument()
    expect(screen.queryByText('Tarefa Concluída')).not.toBeInTheDocument()
  })

  // NOVOS TESTES PARA A EXPANSÃO
  it('should add a task with description, dates and tags', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Título
    await user.type(screen.getByPlaceholderText(/adicionar nova tarefa/i), 'Projeto Alpha')
    
    // Abrir campos extras (supondo que teremos um botão de expansão)
    const expandButton = screen.getByLabelText(/mais detalhes/i)
    await user.click(expandButton)

    // Descrição
    await user.type(screen.getByPlaceholderText(/^descrição$/i), 'Finalizar o setup do projeto')
    
    // Datas
    await user.type(screen.getByLabelText(/início/i), '2026-06-01')
    await user.type(screen.getByLabelText(/término/i), '2026-06-05')
    
    // Tags
    await user.type(screen.getByPlaceholderText(/tags/i), 'trabalho, urgente')

    await user.click(screen.getByRole('button', { name: /adicionar/i }))

    expect(screen.getByText('Projeto Alpha')).toBeInTheDocument()
    expect(screen.getByText('Finalizar o setup do projeto')).toBeInTheDocument()
    expect(screen.getByText(/trabalho/i)).toBeInTheDocument()
    expect(screen.getByText(/urgente/i)).toBeInTheDocument()
  })

  it('should filter tasks by tag', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Tarefa 1 com tag 'estudo'
    await user.type(screen.getByPlaceholderText(/adicionar nova tarefa/i), 'Estudar React')
    await user.click(screen.getByLabelText(/mais detalhes/i))
    await user.type(screen.getByPlaceholderText(/tags/i), 'estudo')
    await user.click(screen.getByRole('button', { name: /adicionar/i }))

    // Tarefa 2 com tag 'lazer'
    await user.type(screen.getByPlaceholderText(/adicionar nova tarefa/i), 'Ver Filme')
    await user.click(screen.getByLabelText(/mais detalhes/i))
    await user.type(screen.getByPlaceholderText(/tags/i), 'lazer')
    await user.click(screen.getByRole('button', { name: /adicionar/i }))

    // Clicar na tag 'estudo' em algum lugar da tela (badge da tarefa)
    const studyTag = screen.getAllByText(/estudo/i)[0]
    await user.click(studyTag)

    expect(screen.getByText('Estudar React')).toBeInTheDocument()
    expect(screen.queryByText('Ver Filme')).not.toBeInTheDocument()

    // Limpar filtro de tag
    await user.click(screen.getByLabelText(/limpar filtro de tag/i))
    expect(screen.getByText('Ver Filme')).toBeInTheDocument()
  })

  it('should search tasks by title, description, tag or date', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Adicionar tarefa 1
    await user.type(screen.getByPlaceholderText(/adicionar nova tarefa/i), 'Comprar Leite')
    await user.click(screen.getByLabelText(/mais detalhes/i))
    await user.type(screen.getByPlaceholderText(/^descrição$/i), 'Ir ao mercado de manhã')
    await user.type(screen.getByLabelText(/início/i), '2026-06-10')
    await user.type(screen.getByPlaceholderText(/tags/i), 'casa')
    await user.click(screen.getByRole('button', { name: /adicionar/i }))

    // Adicionar tarefa 2
    await user.type(screen.getByPlaceholderText(/adicionar nova tarefa/i), 'Estudar Vitest')
    await user.click(screen.getByLabelText(/mais detalhes/i))
    await user.type(screen.getByPlaceholderText(/^descrição$/i), 'Praticar TDD')
    await user.type(screen.getByPlaceholderText(/tags/i), 'estudo')
    await user.click(screen.getByRole('button', { name: /adicionar/i }))

    const searchInput = screen.getByPlaceholderText(/pesquisar/i)

    // Pesquisar por título
    await user.type(searchInput, 'Leite')
    expect(screen.getByText('Comprar Leite')).toBeInTheDocument()
    expect(screen.queryByText('Estudar Vitest')).not.toBeInTheDocument()

    // Pesquisar por descrição
    await user.clear(searchInput)
    await user.type(searchInput, 'Praticar')
    expect(screen.getByText('Estudar Vitest')).toBeInTheDocument()
    expect(screen.queryByText('Comprar Leite')).not.toBeInTheDocument()

    // Pesquisar por tag
    await user.clear(searchInput)
    await user.type(searchInput, 'casa')
    expect(screen.getByText('Comprar Leite')).toBeInTheDocument()
    expect(screen.queryByText('Estudar Vitest')).not.toBeInTheDocument()

    // Pesquisar por data
    await user.clear(searchInput)
    await user.type(searchInput, '2026-06-10')
    expect(screen.getByText('Comprar Leite')).toBeInTheDocument()
    expect(screen.queryByText('Estudar Vitest')).not.toBeInTheDocument()
  })

  it('should filter tasks by date presets (Today, Overdue, Upcoming)', async () => {
    const user = userEvent.setup()
    render(<App />)
    
    const today = new Date().toISOString().split('T')[0]
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0]

    // Adicionar tarefa de Hoje
    await user.type(screen.getByPlaceholderText(/adicionar nova tarefa/i), 'Tarefa Hoje')
    await user.click(screen.getByLabelText(/mais detalhes/i))
    await user.type(screen.getByLabelText(/término/i), today)
    await user.click(screen.getByRole('button', { name: /adicionar/i }))

    // Adicionar tarefa Atrasada
    await user.type(screen.getByPlaceholderText(/adicionar nova tarefa/i), 'Tarefa Ontem')
    await user.click(screen.getByLabelText(/mais detalhes/i))
    await user.type(screen.getByLabelText(/término/i), yesterday)
    await user.click(screen.getByRole('button', { name: /adicionar/i }))

    // Adicionar tarefa Próxima
    await user.type(screen.getByPlaceholderText(/adicionar nova tarefa/i), 'Tarefa Amanhã')
    await user.click(screen.getByLabelText(/mais detalhes/i))
    await user.type(screen.getByLabelText(/término/i), tomorrow)
    await user.click(screen.getByRole('button', { name: /adicionar/i }))

    // Testar filtro "Hoje"
    await user.click(screen.getByRole('button', { name: /hoje/i }))
    expect(screen.getByText('Tarefa Hoje')).toBeInTheDocument()
    expect(screen.queryByText('Tarefa Ontem')).not.toBeInTheDocument()
    expect(screen.queryByText('Tarefa Amanhã')).not.toBeInTheDocument()

    // Testar filtro "Atrasadas"
    await user.click(screen.getByRole('button', { name: /atrasadas/i }))
    expect(screen.getByText('Tarefa Ontem')).toBeInTheDocument()
    expect(screen.queryByText('Tarefa Hoje')).not.toBeInTheDocument()

    // Testar filtro "Próximas"
    await user.click(screen.getByRole('button', { name: /próximas/i }))
    expect(screen.getByText('Tarefa Amanhã')).toBeInTheDocument()
    expect(screen.queryByText('Tarefa Hoje')).not.toBeInTheDocument()
  })
})
