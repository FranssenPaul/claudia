import { addTask, toggleTask, type Task } from '../core/tasks'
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

  function save(): void {
    message.textContent = saveTasks(tasks) ? '' : 'La liste ne peut pas être enregistrée.'
  }

  // Le navigateur a déjà coché la case : redessiner la liste lui ferait perdre le
  // focus.
  function toggle(index: number): void {
    tasks = toggleTask(tasks, index)
    save()
  }

  renderTasks(list, tasks, toggle)

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    const updated = addTask(tasks, input.value)
    if (updated !== tasks) {
      tasks = updated
      renderTasks(list, tasks, toggle)
      save()
    }
    input.value = ''
    input.focus()
  })

  root.replaceChildren(title, form, message, list)
}

function renderTasks(
  list: HTMLElement,
  tasks: readonly Task[],
  onToggle: (index: number) => void,
): void {
  list.replaceChildren(
    ...tasks.map((task, index) => {
      const box = document.createElement('input')
      box.type = 'checkbox'
      box.checked = task.done ?? false
      box.addEventListener('change', () => onToggle(index))

      const text = document.createElement('span')
      text.textContent = task.text

      const label = document.createElement('label')
      label.append(box, text)

      const item = document.createElement('li')
      item.append(label)
      return item
    }),
  )
}
