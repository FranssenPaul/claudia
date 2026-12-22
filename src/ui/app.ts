import { addTask, type Task } from '../core/tasks'

export function mountApp(root: HTMLElement): void {
  let tasks: readonly Task[] = []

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

  const list = document.createElement('ul')

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    tasks = addTask(tasks, input.value)
    renderTasks(list, tasks)
    input.value = ''
    input.focus()
  })

  root.replaceChildren(title, form, list)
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
