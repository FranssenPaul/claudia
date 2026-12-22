// `done` est facultatif : les listes enregistrées avant les cases ne l'ont pas.
export type Task = { text: string; done?: boolean }

export function addTask(tasks: readonly Task[], input: string): readonly Task[] {
  const text = input.trim()
  return text === '' ? tasks : [...tasks, { text }]
}

// La position distingue deux tâches qui ont le même texte.
export function toggleTask(tasks: readonly Task[], index: number): readonly Task[] {
  return tasks.map((task, i) => (i === index ? { ...task, done: !task.done } : task))
}

export function removeTask(tasks: readonly Task[], index: number): readonly Task[] {
  return tasks.filter((_, i) => i !== index)
}

export function parseTasks(saved: string | null): readonly Task[] {
  if (saved === null) return []
  try {
    const data: unknown = JSON.parse(saved)
    return Array.isArray(data) && data.every(isTask) ? data : []
  } catch {
    return []
  }
}

function isTask(value: unknown): value is Task {
  return (
    typeof value === 'object' &&
    value !== null &&
    'text' in value &&
    typeof value.text === 'string' &&
    (!('done' in value) || typeof value.done === 'boolean')
  )
}
