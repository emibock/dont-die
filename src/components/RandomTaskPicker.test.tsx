import { describe, it, expect, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { RandomTaskPicker } from './RandomTaskPicker'
import { useTaskStore } from '../stores/useTaskStore'
import type { Task } from '../types/task'

// Mock the task store
vi.mock('../stores/useTaskStore')

describe('RandomTaskPicker', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders button with correct text when tasks exist', () => {
    const mockTasks: Task[] = [
      {
        id: '1',
        content: 'Task 1',
        notes: '',
        links: [],
        completed: false,
        completedAt: null,
        parentId: null,
        orderIndex: 1,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
      {
        id: '2',
        content: 'Task 2',
        notes: '',
        links: [],
        completed: false,
        completedAt: null,
        parentId: null,
        orderIndex: 2,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    ]

    // Mock Zustand selector - return the value based on the selector function
    vi.mocked(useTaskStore).mockImplementation((selector: any) => {
      const mockState = {
        tasks: mockTasks,
        expandTask: vi.fn(),
      }
      return selector(mockState)
    })

    render(<RandomTaskPicker />)
    expect(screen.getByText('🎲 Pick a random task')).toBeInTheDocument()
  })

  it('renders button disabled when no tasks exist', () => {
    vi.mocked(useTaskStore).mockImplementation((selector: any) => {
      const mockState = {
        tasks: [],
        expandTask: vi.fn(),
      }
      return selector(mockState)
    })

    render(<RandomTaskPicker />)
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    expect(button).toHaveTextContent('🎲 No tasks to pick from')
  })

  it('renders correct text when only one task exists', () => {
    const mockTasks: Task[] = [
      {
        id: '1',
        content: 'Task 1',
        notes: '',
        links: [],
        completed: false,
        completedAt: null,
        parentId: null,
        orderIndex: 1,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    ]

    vi.mocked(useTaskStore).mockImplementation((selector: any) => {
      const mockState = {
        tasks: mockTasks,
        expandTask: vi.fn(),
      }
      return selector(mockState)
    })

    render(<RandomTaskPicker />)
    expect(screen.getByText('🎲 Pick the only task')).toBeInTheDocument()
  })

  it('filters out completed tasks', () => {
    const mockTasks: Task[] = [
      {
        id: '1',
        content: 'Task 1',
        notes: '',
        links: [],
        completed: true,
        completedAt: Date.now(),
        parentId: null,
        orderIndex: 1,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
      {
        id: '2',
        content: 'Task 2',
        notes: '',
        links: [],
        completed: true,
        completedAt: Date.now(),
        parentId: null,
        orderIndex: 2,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    ]

    vi.mocked(useTaskStore).mockImplementation((selector: any) => {
      const mockState = {
        tasks: mockTasks,
        expandTask: vi.fn(),
      }
      return selector(mockState)
    })

    render(<RandomTaskPicker />)
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
  })

  it('calls expandTask when button is clicked', async () => {
    const user = userEvent.setup()
    const mockExpandTask = vi.fn()
    const mockTasks: Task[] = [
      {
        id: '1',
        content: 'Task 1',
        notes: '',
        links: [],
        completed: false,
        completedAt: null,
        parentId: null,
        orderIndex: 1,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    ]

    // Mock Math.random to always return 0 (first task)
    const mathRandomSpy = vi.spyOn(Math, 'random').mockReturnValue(0)

    vi.mocked(useTaskStore).mockImplementation((selector: any) => {
      const mockState = {
        tasks: mockTasks,
        expandTask: mockExpandTask,
      }
      return selector(mockState)
    })

    render(<RandomTaskPicker />)
    const button = screen.getByRole('button')

    await user.click(button)

    expect(mockExpandTask).toHaveBeenCalledWith('1')
    mathRandomSpy.mockRestore()
  })

  it('shows hint after picking a task', async () => {
    const user = userEvent.setup()
    const mockExpandTask = vi.fn()
    const mockTasks: Task[] = [
      {
        id: '1',
        content: 'Task 1',
        notes: '',
        links: [],
        completed: false,
        completedAt: null,
        parentId: null,
        orderIndex: 1,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    ]

    vi.mocked(useTaskStore).mockImplementation((selector: any) => {
      const mockState = {
        tasks: mockTasks,
        expandTask: mockExpandTask,
      }
      return selector(mockState)
    })

    render(<RandomTaskPicker />)
    const button = screen.getByRole('button')

    await user.click(button)

    expect(screen.getByText('Scroll to find your randomly selected task!')).toBeInTheDocument()
  })

  it('has accessible label', () => {
    vi.mocked(useTaskStore).mockImplementation((selector: any) => {
      const mockState = {
        tasks: [],
        expandTask: vi.fn(),
      }
      return selector(mockState)
    })

    render(<RandomTaskPicker />)
    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('aria-label', 'Pick a random task from your backlog')
  })
})
