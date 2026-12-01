import { useState } from 'react'
import { useTaskStore } from '../stores/useTaskStore.ts'
import type { TaskId } from '../types/task.ts'
import './RandomTaskPicker.css'

export function RandomTaskPicker() {
  const tasks = useTaskStore(state => state.tasks)
  const expandTask = useTaskStore(state => state.expandTask)
  const [lastPickedId, setLastPickedId] = useState<TaskId | null>(null)
  const [isAnimating, setIsAnimating] = useState(false)

  const handlePickRandom = () => {
    // Get all incomplete tasks (root + subtasks)
    const incompleteTasks = tasks.filter(t => !t.completed)

    if (incompleteTasks.length === 0) {
      alert('No tasks in your backlog! Add some tasks to get started.')
      return
    }

    // Pick a random task
    const randomIndex = Math.floor(Math.random() * incompleteTasks.length)
    const randomTask = incompleteTasks[randomIndex]

    // Expand the task to show its notepad
    expandTask(randomTask.id)
    setLastPickedId(randomTask.id)

    // Trigger animation
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 500)

    // Scroll to the task and highlight it
    setTimeout(() => {
      const taskElement = document.querySelector(`[data-task-id="${randomTask.id}"]`)
      if (taskElement) {
        // Add highlight class
        taskElement.classList.add('random-task-highlight')

        // Scroll to task
        taskElement.scrollIntoView({ behavior: 'smooth', block: 'center' })

        // Remove highlight after animation
        setTimeout(() => {
          taskElement.classList.remove('random-task-highlight')
        }, 3000)
      }
    }, 100)
  }

  const incompleteTasks = tasks.filter(t => !t.completed)
  const buttonText = incompleteTasks.length === 0
    ? 'No tasks to pick from'
    : incompleteTasks.length === 1
    ? 'Pick the only task'
    : 'Pick a random task'

  return (
    <div className="random-task-picker">
      <button
        onClick={handlePickRandom}
        disabled={incompleteTasks.length === 0}
        className={`random-task-button ${isAnimating ? 'animating' : ''}`}
        aria-label="Pick a random task from your backlog"
      >
        🎲 {buttonText}
      </button>
      {lastPickedId && (
        <p className="random-task-hint">
          Scroll to find your randomly selected task!
        </p>
      )}
    </div>
  )
}
