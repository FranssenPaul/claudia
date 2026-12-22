import { addTask, type Task } from '../core/tasks'
import { loadTasks, saveTasks } from './storage'

export function mountApp(root: HTMLElement): void {
  let tasks = loadTasks()

  const title = document.createElement('h1')
  title.textContent = 'Mes tâches'

  const label = document.createElement('label')
  label.htmlFor = 'new-task'
  label.textContent = 'Nouvelle tâche'

  const input = document.createElement('input')
  input.id = 'new-task'
  input.type = 'text'
  input.autocomplete = 'off'

  const button = document.createElement('button')
  button.textContent = 'Ajouter'

  const form = document.createElement('form')
  form.append(label, input, button)

  const message = document.createElement('p')
  message.setAttribute('role', 'alert')

  const list = document.createElement('ul')
  renderTasks(list, tasks)

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const updated = addTask(tasks, input.value)
    if (updated !== tasks) {
      tasks = updated
      renderTasks(list, tasks)
      message.textContent = saveTasks(tasks) ? '' : 'La liste ne peut pas être enregistrée.'
    }
    input.value = ''
    input.focus()
  })

  root.replaceChildren(title, form, message, list)
}

function renderTasks(list: HTMLElement, tasks: readonly Task[]): void {
  list.replaceChildren(
    ...tasks.map((task) => {
      const item = document.createElement('li')
      item.textContent = task.text
      return item
    }),
  )
}
