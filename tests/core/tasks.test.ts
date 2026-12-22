import { describe, expect, test } from 'vitest'
import { addTask } from '../../src/core/tasks'

describe('ajouter une tâche', () => {
  test('la nouvelle tâche est en bas de la liste', () => {
    expect(addTask([{ text: 'Lire' }], 'Acheter du pain')).toEqual([
      { text: 'Lire' },
      { text: 'Acheter du pain' },
    ])
  })

  test.each(['', '   '])('le texte vide « %s » n’ajoute rien', (input) => {
    expect(addTask([{ text: 'Lire' }], input)).toEqual([{ text: 'Lire' }])
  })

  test('les espaces du début et de la fin sont retirés', () => {
    expect(addTask([], '   pain   ')).toEqual([{ text: 'pain' }])
  })

  test('ajouter deux fois le même texte donne deux tâches', () => {
    const once = addTask([], 'Acheter du pain')
    expect(addTask(once, 'Acheter du pain')).toEqual([
      { text: 'Acheter du pain' },
      { text: 'Acheter du pain' },
    ])
  })
})
