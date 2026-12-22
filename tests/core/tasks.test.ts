import { describe, expect, test } from 'vitest'
import { addTask, parseTasks, removeTask, toggleTask, type Task } from '../../src/core/tasks'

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

describe('relire la liste enregistrée', () => {
  test('les tâches gardent leur ordre', () => {
    expect(parseTasks('[{"text":"Lire"},{"text":"Acheter du pain"}]')).toEqual([
      { text: 'Lire' },
      { text: 'Acheter du pain' },
    ])
  })

  test('sans rien d’enregistré, la liste est vide', () => {
    expect(parseTasks(null)).toEqual([])
  })

  test.each([
    '',
    '[{"text":"Li',
    'null',
    '{"text":"Lire"}',
    '["Lire"]',
    '[null]',
    '[{"text":1}]',
    '[{"text":"Lire"},{}]',
  ])('le texte illisible « %s » donne une liste vide', (saved) => {
    expect(parseTasks(saved)).toEqual([])
  })
})

describe('cocher une tâche', () => {
  const states = (tasks: readonly Task[]) =>
    tasks.map(({ text, done }) => `${done ? 'x' : '-'} ${text}`)

  const list = [{ text: 'Lire' }, { text: 'Acheter du pain' }]

  test('une tâche ajoutée n’est pas cochée', () => {
    expect(states(addTask([], 'Lire'))).toEqual(['- Lire'])
  })

  test('la tâche est cochée et l’ordre ne change pas', () => {
    expect(states(toggleTask(list, 0))).toEqual(['x Lire', '- Acheter du pain'])
  })

  test('une tâche cochée peut être décochée', () => {
    expect(states(toggleTask(toggleTask(list, 0), 0))).toEqual(['- Lire', '- Acheter du pain'])
  })

  test('avec deux textes identiques, une seule tâche est cochée', () => {
    const twins = [{ text: 'Acheter du pain' }, { text: 'Acheter du pain' }]
    expect(states(toggleTask(twins, 1))).toEqual(['- Acheter du pain', 'x Acheter du pain'])
  })

  test('ajouter une tâche ne décoche pas les autres', () => {
    const updated = addTask(toggleTask(list, 0), 'Courir')
    expect(states(updated)).toEqual(['x Lire', '- Acheter du pain', '- Courir'])
  })

  test('une liste relue garde ses tâches cochées', () => {
    const saved = JSON.stringify(toggleTask(list, 0))
    expect(states(parseTasks(saved))).toEqual(['x Lire', '- Acheter du pain'])
  })

  test('une liste enregistrée avant les cases est relue sans tâche cochée', () => {
    expect(states(parseTasks('[{"text":"Lire"}]'))).toEqual(['- Lire'])
  })

  test.each(['[{"text":"Lire","done":"oui"}]', '[{"text":"Lire","done":null}]'])(
    'le texte illisible « %s » donne une liste vide',
    (saved) => {
      expect(parseTasks(saved)).toEqual([])
    },
  )
})

describe('supprimer une tâche', () => {
  test('la tâche disparaît et l’ordre des autres ne change pas', () => {
    const list = [{ text: 'Lire' }, { text: 'Acheter du pain' }, { text: 'Courir' }]
    expect(removeTask(list, 1)).toEqual([{ text: 'Lire' }, { text: 'Courir' }])
  })

  test('les autres tâches restent cochées ou non cochées', () => {
    const list = [
      { text: 'Lire', done: true },
      { text: 'Acheter du pain' },
      { text: 'Courir', done: false },
      { text: 'Dormir', done: true },
    ]
    expect(removeTask(list, 1)).toEqual([
      { text: 'Lire', done: true },
      { text: 'Courir', done: false },
      { text: 'Dormir', done: true },
    ])
  })

  test('avec deux textes identiques, seule la tâche choisie est supprimée', () => {
    const twins = [{ text: 'Acheter du pain' }, { text: 'Acheter du pain', done: true }]
    expect(removeTask(twins, 0)).toEqual([{ text: 'Acheter du pain', done: true }])
    expect(removeTask(twins, 1)).toEqual([{ text: 'Acheter du pain' }])
  })

  test('supprimer la seule tâche donne une liste vide', () => {
    expect(removeTask([{ text: 'Lire' }], 0)).toEqual([])
  })
})
