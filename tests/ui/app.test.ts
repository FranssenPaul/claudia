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
const texts = () => [...root.querySelectorAll('li')].map((item) => item.textContent)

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
