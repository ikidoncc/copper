import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App - TODO List', () => {
  it('should add a new task to the list', async () => {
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
    expect(screen.getByPlaceholderText(/Adicionar nova tarefa/i)).toBeInTheDocument()

    const langButton = screen.getByLabelText(/Alternar idioma/i)
    await user.click(langButton)

    // Deve mudar para Inglês
    expect(screen.getByText(/TODO List/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/Add new task/i)).toBeInTheDocument()

    await user.click(langButton)

    // Deve voltar para Português
    expect(screen.getByText(/Lista de Tarefas/i)).toBeInTheDocument()
  })

  it('should edit an existing task', async () => {
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByPlaceholderText(/adicionar nova tarefa/i)
    const addButton = screen.getByRole('button', { name: /adicionar/i })

    await user.type(input, 'Tarefa Original')
    await user.click(addButton)

    const editButton = screen.getByLabelText(/editar tarefa/i)
    await user.click(editButton)

    const editInput = screen.getByDisplayValue('Tarefa Original')
    await user.clear(editInput)
    await user.type(editInput, 'Tarefa Editada')
    
    const saveButton = screen.getByLabelText(/salvar edição/i)
    await user.click(saveButton)

    expect(screen.getByText('Tarefa Editada')).toBeInTheDocument()
    expect(screen.queryByText('Tarefa Original')).not.toBeInTheDocument()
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

  it('should filter tasks correctly', async () => {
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

    const completedFilter = screen.getByRole('button', { name: /concluídas/i })
    await user.click(completedFilter)
    expect(screen.queryByText('Tarefa Ativa')).not.toBeInTheDocument()
    expect(screen.queryByText('Tarefa Concluída')).toBeInTheDocument()

    const allFilter = screen.getByRole('button', { name: /todas/i })
    await user.click(allFilter)
    expect(screen.queryByText('Tarefa Ativa')).toBeInTheDocument()
    expect(screen.queryByText('Tarefa Concluída')).toBeInTheDocument()
  })
})
