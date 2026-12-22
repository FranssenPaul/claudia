import { parseTasks, type Task } from '../core/tasks'

// Tous les projets essayés sur localhost peuvent partager ce stockage : le
// préfixe évite de mélanger leurs données.
const key = 'claudia.tasks'

// Selon ses réglages, le navigateur peut refuser jusqu'à l'accès à localStorage.
export function loadTasks(): readonly Task[] {
  try {
    return parseTasks(localStorage.getItem(key))
  } catch {
    return []
  }
}

export function saveTasks(tasks: readonly Task[]): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(tasks))
    return true
  } catch {
    return false
  }
}
