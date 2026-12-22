export type Task = { text: string }

export function addTask(tasks: readonly Task[], input: string): readonly Task[] {
  const text = input.trim()
  return text === '' ? tasks : [...tasks, { text }]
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
    typeof value === 'object' && value !== null && 'text' in value && typeof value.text === 'string'
  )
}
