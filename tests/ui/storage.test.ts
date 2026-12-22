// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { mountApp } from '../../src/ui/app'

const refusal = 'La liste ne peut pas être enregistrée.'

let root: HTMLElement

// Remonter la page sur un élément neuf simule une ouverture ou un rechargement :
// seul ce que le navigateur a enregistré survit.
function openPage() {
  root = document.createElement('main')
  document.body.replaceChildren(root)
  mountApp(root)
}

const texts = () => [...root.querySelectorAll('li')].map((item) => item.textContent)
const message = () => root.querySelector('[role="alert"]')?.textContent ?? ''

function add(text: string) {
  root.querySelector('input')!.value = text
  root.querySelector('button')!.click()
}

function refuse(): never {
  throw new DOMException('refus', 'SecurityError')
}

beforeEach(() => {
  localStorage.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('garder la liste', () => {
  test('après un rechargement, les tâches sont les mêmes, dans le même ordre', () => {
    openPage()
    add('Lire')
    add('Acheter du pain')
    openPage()
    expect(texts()).toEqual(['Lire', 'Acheter du pain'])
  })

  test('chaque ajout est enregistré, y compris après un rechargement', () => {
    openPage()
    add('Lire')
    openPage()
    expect(texts()).toEqual(['Lire'])
    add('Acheter du pain')
    openPage()
    expect(texts()).toEqual(['Lire', 'Acheter du pain'])
  })

  test('à la première ouverture, la liste est vide et sans message', () => {
    openPage()
    expect(texts()).toEqual([])
    expect(message()).toBe('')
  })

  test('avec des données illisibles, la liste est vide et on peut ajouter des tâches', () => {
    openPage()
    add('Lire')
    expect(localStorage).toHaveLength(1)
    localStorage.setItem(localStorage.key(0)!, '[{"text":"Li')

    openPage()
    expect(texts()).toEqual([])
    add('Acheter du pain')
    expect(texts()).toEqual(['Acheter du pain'])
    openPage()
    expect(texts()).toEqual(['Acheter du pain'])
  })
})

describe('quand le navigateur refuse d’enregistrer', () => {
  test('la tâche apparaît quand même, avec le message', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(refuse)
    openPage()
    expect(message()).toBe('')
    add('Lire')
    expect(texts()).toEqual(['Lire'])
    expect(message()).toBe(refusal)
  })

  test('la page s’ouvre même si tout accès à l’enregistrement est refusé', () => {
    vi.spyOn(globalThis, 'localStorage', 'get').mockImplementation(refuse)
    openPage()
    expect(texts()).toEqual([])
    add('Lire')
    expect(texts()).toEqual(['Lire'])
    expect(message()).toBe(refusal)
  })

  test('le message disparaît dès qu’un ajout est enregistré', () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(refuse)
    openPage()
    add('Lire')
    expect(message()).toBe(refusal)
    setItem.mockRestore()
    add('Acheter du pain')
    expect(message()).toBe('')
    openPage()
    expect(texts()).toEqual(['Lire', 'Acheter du pain'])
  })
})
