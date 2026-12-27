import { expect, it } from 'vitest'
import { creerSerie, estJuste, textePages } from './serie'
import type { Question } from './types'

const question = (id: string, bonnes: string[]): Question => ({
  id,
  cours: 1,
  theme: '',
  type: bonnes.length > 1 ? 'multiple' : 'unique',
  question: id,
  choix: ['a', 'b', 'c', 'd'].map((c) => ({ id: c, texte: c })),
  bonnes_reponses: bonnes,
  explication: '',
  pages: [1],
})

it('exige toutes les bonnes réponses, sans erreur et sans ordre imposé', () => {
  const q = question('q', ['a', 'c'])
  expect(estJuste(q, ['c', 'a'])).toBe(true)
  expect(estJuste(q, ['a'])).toBe(false)
  expect(estJuste(q, ['a', 'b'])).toBe(false)
  expect(estJuste(q, ['a', 'b', 'c'])).toBe(false)
})

it('crée une série sans doublon, limitée au nombre demandé', () => {
  const questions = Array.from({ length: 30 }, (_, i) => question(`q${i}`, ['a']))
  const serie = creerSerie(questions, 10)
  expect(new Set(serie.elements.map((e) => e.id)).size).toBe(10)
  expect([...serie.elements[0].ordre].sort()).toEqual(['a', 'b', 'c', 'd'])
  expect(creerSerie(questions).elements).toHaveLength(30)
})

it('écrit les pages en toutes lettres', () => {
  expect(textePages([3])).toBe('page 3')
  expect(textePages([3, 4])).toBe('pages 3 et 4')
  expect(textePages([3, 4, 5])).toBe('pages 3 à 5')
  expect(textePages([3, 7, 8, 9, 12])).toBe('pages 3, 7 à 9 et 12')
})
