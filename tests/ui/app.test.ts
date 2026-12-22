// @vitest-environment jsdom
import { beforeEach, describe, expect, test } from 'vitest'
import { mountApp } from '../../src/ui/app'

let root: HTMLElement

beforeEach(() => {
  localStorage.clear()
  root = document.createElement('main')
  document.body.replaceChildren(root)
  mountApp(root)
})

const field = () => root.querySelector('input')!
const button = () => root.querySelector('button')!
const texts = () => [...root.querySelectorAll('li label')].map((item) => item.textContent)

function addWithButton(text: string) {
  field().value = text
  button().focus() // comme un vrai clic, qui retire le focus du champ
  button().click()
}

describe('ajouter une tâche dans la page', () => {
  test('le bouton « Ajouter » ajoute la tâche en bas de la liste', () => {
    expect(button().textContent).toBe('Ajouter')
    addWithButton('Lire')
    addWithButton('Acheter du pain')
    expect(texts()).toEqual(['Lire', 'Acheter du pain'])
  })

  // jsdom ne simule pas la touche Entrée : on vérifie l'envoi du formulaire,
  // qu'elle déclenche dans un vrai navigateur.
  test('envoyer le formulaire ajoute la tâche', () => {
    field().value = 'Lire'
    root.querySelector('form')!.requestSubmit()
    expect(texts()).toEqual(['Lire'])
  })

  test('après un ajout, le champ est vide et reste actif', () => {
    addWithButton('Lire')
    expect(field().value).toBe('')
    expect(document.activeElement).toBe(field())
  })

  test.each(['', '   '])('le texte vide « %s » ne change rien à la page', (input) => {
    addWithButton('Lire')
    const before = root.innerHTML
    addWithButton(input)
    expect(root.innerHTML).toBe(before)
  })

  test('un texte fait seulement d’espaces vide le champ', () => {
    addWithButton('   ')
    expect(field().value).toBe('')
    expect(document.activeElement).toBe(field())
  })

  test('un texte qui ressemble à du HTML est affiché tel quel', () => {
    addWithButton('<b>Lire</b>')
    expect(texts()).toEqual(['<b>Lire</b>'])
  })
})

// jsdom ne charge pas la feuille de style : on vérifie l'état des cases. Le texte
// barré s'essaie dans un vrai navigateur.
describe('cocher une tâche dans la page', () => {
  const boxes = () => [...root.querySelectorAll<HTMLInputElement>('li input[type="checkbox"]')]
  const checked = () => boxes().map((box) => box.checked)

  test('chaque tâche a une case, qui n’est pas cochée à l’ajout', () => {
    addWithButton('Lire')
    addWithButton('Acheter du pain')
    expect(checked()).toEqual([false, false])
  })

  test('un clic sur la case coche la tâche sans changer l’ordre', () => {
    addWithButton('Lire')
    addWithButton('Acheter du pain')
    boxes()[0].click()
    expect(checked()).toEqual([true, false])
    expect(texts()).toEqual(['Lire', 'Acheter du pain'])
  })

  test('un clic sur le texte a le même effet, dans les deux sens', () => {
    addWithButton('Lire')
    const text = [...root.querySelectorAll<HTMLElement>('li *')].find(
      (element) => element.childElementCount === 0 && element.textContent === 'Lire',
    )!
    text.click()
    expect(checked()).toEqual([true])
    text.click()
    expect(checked()).toEqual([false])
  })

  test('un deuxième clic sur la case décoche la tâche', () => {
    addWithButton('Lire')
    boxes()[0].click()
    boxes()[0].click()
    expect(checked()).toEqual([false])
  })

  test('avec deux textes identiques, une seule tâche est cochée', () => {
    addWithButton('Acheter du pain')
    addWithButton('Acheter du pain')
    boxes()[1].click()
    expect(checked()).toEqual([false, true])
  })

  test('ajouter une tâche ne décoche pas les autres', () => {
    addWithButton('Lire')
    boxes()[0].click()
    addWithButton('Acheter du pain')
    expect(checked()).toEqual([true, false])
  })

  test('la case garde le focus, pour continuer au clavier', () => {
    addWithButton('Lire')
    const box = boxes()[0]
    box.focus()
    box.click()
    expect(document.activeElement).toBe(box)
  })
})

describe('supprimer une tâche dans la page', () => {
  const removeButtons = () => [...root.querySelectorAll<HTMLButtonElement>('li button')]
  const boxes = () => [...root.querySelectorAll<HTMLInputElement>('li input[type="checkbox"]')]
  const checked = () => boxes().map((box) => box.checked)

  test('chaque tâche a un bouton « Supprimer »', () => {
    addWithButton('Lire')
    addWithButton('Acheter du pain')
    const labels = [...root.querySelectorAll('li')].map((item) =>
      [...item.querySelectorAll('button')].map((each) => each.textContent),
    )
    expect(labels).toEqual([['Supprimer'], ['Supprimer']])
  })

  test('un seul clic supprime la tâche, et l’ordre des autres ne change pas', () => {
    addWithButton('Lire')
    addWithButton('Acheter du pain')
    addWithButton('Courir')
    removeButtons()[1].click()
    expect(texts()).toEqual(['Lire', 'Courir'])
  })

  test('les autres tâches restent cochées ou non cochées', () => {
    addWithButton('Lire')
    addWithButton('Acheter du pain')
    addWithButton('Courir')
    addWithButton('Dormir')
    boxes()[0].click()
    boxes()[3].click()
    removeButtons()[1].click()
    expect(texts()).toEqual(['Lire', 'Courir', 'Dormir'])
    expect(checked()).toEqual([true, false, true])
  })

  test('avec deux textes identiques, supprimer la première laisse celle qui est cochée', () => {
    addWithButton('Acheter du pain')
    addWithButton('Acheter du pain')
    boxes()[1].click()
    removeButtons()[0].click()
    expect(texts()).toEqual(['Acheter du pain'])
    expect(checked()).toEqual([true])
  })

  // Après une suppression, les tâches suivantes changent de position.
  test('après une suppression, les boutons et les cases visent la bonne tâche', () => {
    addWithButton('Lire')
    addWithButton('Acheter du pain')
    addWithButton('Courir')
    addWithButton('Dormir')
    removeButtons()[0].click()
    boxes()[2].click()
    removeButtons()[0].click()
    expect(texts()).toEqual(['Courir', 'Dormir'])
    expect(checked()).toEqual([false, true])
  })

  test('après une suppression, le champ est actif', () => {
    addWithButton('Lire')
    const remove = removeButtons()[0]
    remove.focus() // comme un vrai clic
    remove.click()
    expect(document.activeElement).toBe(field())
  })
})
