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

const texts = () => [...root.querySelectorAll('li label')].map((item) => item.textContent)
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

describe('garder les tâches cochées', () => {
  const boxes = () => [...root.querySelectorAll<HTMLInputElement>('li input[type="checkbox"]')]
  const checked = () => boxes().map((box) => box.checked)

  test('après un rechargement, les tâches cochées le sont toujours', () => {
    openPage()
    add('Lire')
    add('Acheter du pain')
    boxes()[0].click()
    openPage()
    expect(texts()).toEqual(['Lire', 'Acheter du pain'])
    expect(checked()).toEqual([true, false])
  })

  // Avant le rechargement, c'est le navigateur qui montre la case cochée : seule la
  // liste relue prouve que la bonne tâche a été retenue.
  test('avec deux textes identiques, la tâche retenue est celle qui a été cochée', () => {
    openPage()
    add('Acheter du pain')
    add('Acheter du pain')
    boxes()[1].click()
    openPage()
    expect(checked()).toEqual([false, true])
  })

  test('après un rechargement, une tâche décochée le reste', () => {
    openPage()
    add('Lire')
    boxes()[0].click()
    openPage()
    boxes()[0].click()
    openPage()
    expect(checked()).toEqual([false])
  })

  // Clé et format de la fiche 002 : les listes déjà enregistrées en dépendent.
  test('une liste enregistrée avant les cases est conservée, sans tâche cochée', () => {
    localStorage.setItem('claudia.tasks', '[{"text":"Lire"},{"text":"Acheter du pain"}]')
    openPage()
    expect(texts()).toEqual(['Lire', 'Acheter du pain'])
    expect(checked()).toEqual([false, false])
  })

  test('si l’enregistrement est refusé, la tâche est cochée quand même, avec le message', () => {
    openPage()
    add('Lire')
    expect(message()).toBe('')
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(refuse)
    boxes()[0].click()
    expect(checked()).toEqual([true])
    expect(message()).toBe(refusal)

    setItem.mockRestore()
    boxes()[0].click()
    expect(message()).toBe('')
  })
})

describe('garder les suppressions', () => {
  const removeButtons = () => [...root.querySelectorAll<HTMLButtonElement>('li button')]

  test('après un rechargement, la tâche supprimée ne revient pas', () => {
    openPage()
    add('Lire')
    add('Acheter du pain')
    add('Courir')
    removeButtons()[1].click()
    openPage()
    expect(texts()).toEqual(['Lire', 'Courir'])
  })

  test('après un rechargement, la dernière tâche de la liste ne revient pas non plus', () => {
    openPage()
    add('Lire')
    openPage()
    removeButtons()[0].click()
    expect(texts()).toEqual([])
    openPage()
    expect(texts()).toEqual([])
    expect(message()).toBe('')
  })

  test('si l’enregistrement est refusé, la tâche disparaît quand même, avec le message', () => {
    openPage()
    add('Lire')
    add('Acheter du pain')
    expect(message()).toBe('')
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(refuse)
    removeButtons()[0].click()
    expect(texts()).toEqual(['Acheter du pain'])
    expect(message()).toBe(refusal)
  })
})
