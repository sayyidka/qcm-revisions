export type TypeQuestion = 'unique' | 'multiple' | 'vrai_faux'

export interface Choix {
  id: string
  texte: string
}

/** Document à relire. `pages` est absent pour un fichier Word, dont la pagination varie. */
export interface Source {
  fichier: string
  pages?: number[]
}

export interface Question {
  id: string
  cours: number
  theme: string
  type: TypeQuestion
  question: string
  /** Passage en arabe à compléter, affiché sous la question de droite à gauche. */
  passage?: string
  choix: Choix[]
  bonnes_reponses: string[]
  explication: string
  /** Pages du PDF du cours. Remplacé par `sources` pour une question qui porte sur plusieurs PDF. */
  pages?: number[]
  sources?: Source[]
}

export interface Cours {
  id: number
  titre: string
  /** Absent pour un cours transversal, dont chaque question cite ses `sources`. */
  fichier?: string
  transversal?: boolean
  themes: string[]
  nombre_questions: number
}

export type GenreSujet = 'connaissance' | 'reflexion' | 'redaction'

/** Sujet d'examen à rédiger, avec son plan et ses points attendus. */
export interface Sujet {
  id: string
  genre: GenreSujet
  /** Durée conseillée, en minutes. */
  duree: number
  titre: string
  sujet: string
  documents?: { reference: string; texte: string }[]
  demande: string
  /** Exemple de réponse rédigée en arabe. Affiché à la place du plan. */
  exemple?: string
  plan?: { titre: string; points: string[] }[]
  attendus: string[]
  piege: string
  sources: Source[]
}

/** Travail sur un sujet : brouillon, corrigé ouvert ou non, points attendus cochés. */
export interface Ecrit {
  texte: string
  corrige: boolean
  coches: number[]
}

/** Contenu d'un fichier de src/matieres. */
export interface FichierMatiere {
  version: number
  matiere: string
  langue: string
  nombre_questions: number
  cours: Cours[]
  questions: Question[]
  sujets?: Sujet[]
}

/** Matière chargée. `cle` est le nom du fichier sans extension : la progression est enregistrée sous ce nom. */
export interface Matiere extends FichierMatiere {
  cle: string
}

/** Une question dans une série, avec l'ordre d'affichage de ses choix. */
export interface Element {
  id: string
  ordre: string[]
}

export interface Serie {
  elements: Element[]
  position: number
  reponses: Record<string, string[]>
}

export interface Reglages {
  cours: number[]
  types: TypeQuestion[]
  /** 0 signifie « toutes les questions ». */
  nombre: number
}

export interface Progression {
  reglages: Reglages
  serie: Serie | null
  /** Dernier résultat connu pour chaque question. */
  derniers: Record<string, boolean>
  signalees: string[]
  ecrits: Record<string, Ecrit>
}
