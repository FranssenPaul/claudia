export type Task = { text: string }

export function addTask(tasks: readonly Task[], input: string): readonly Task[] {
  const text = input.trim()
  return text === '' ? tasks : [...tasks, { text }]
}
