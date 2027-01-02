# QCM de révision

Application React (Vite, TypeScript) pour réviser des cours par QCM. Elle n'a pas de serveur : une fois construite, c'est un dossier de fichiers statiques.

## Lancer en local

Il faut Node.js 22.12 ou plus récent.

```sh
npm install
npm run dev
```

Ouvre ensuite l'adresse affichée, en général http://localhost:5173.

## Déployer

Chaque envoi sur la branche `main` lance les tests, construit le site et le publie sur GitHub Pages (`.github/workflows/deployer.yml`). Si un fichier de questions est mal formé, la publication s'arrête et le site en ligne ne change pas.

À faire une seule fois, dans le dépôt : **Settings > Pages > Source > GitHub Actions**.

Le site est accessible à toute personne qui a l'adresse. La page demande seulement aux moteurs de recherche de ne pas la référencer.

## Ajouter des questions ou un cours

Modifie le fichier de la matière dans `src/matieres` : ajoute les questions dans `questions`, le cours dans `cours` si besoin, et mets à jour les deux `nombre_questions`. `npm test` signale les oublis.

## Ajouter une matière

1. Dépose un fichier dans `src/matieres`, par exemple `histoire.json`, avec la même structure que `litterature.json`.
2. Lance `npm test` : les identifiants, les bonnes réponses et les nombres de questions sont contrôlés.
3. Envoie le tout sur `main`. Le choix de la matière apparaît sur l'accueil dès qu'il y en a deux.

Le nom du fichier sert à enregistrer la progression. Garde aussi les `id` des questions existantes, sinon leur historique est perdu.

```json
{
  "id": "lit-c1-001",
  "cours": 1,
  "theme": "Karagöz",
  "type": "unique",
  "question": "Que signifie le nom « karagöz » en turc ?",
  "choix": [{ "id": "a", "texte": "L’œil noir" }, { "id": "b", "texte": "La boîte à merveilles" }],
  "bonnes_reponses": ["a"],
  "explication": "Karagöz signifie « l’œil noir ».",
  "pages": [3]
}
```

`type` vaut `unique`, `multiple` ou `vrai_faux`.

Un champ facultatif `passage` affiche sous la question un texte en arabe à compléter, de droite à gauche. `arabe-affaires.json` sert d'exemple.

Un cours avec `"transversal": true` n'a pas de `fichier` : chacune de ses questions remplace `pages` par `sources`, une liste de `{ "fichier": "….pdf", "pages": [3, 4] }`. Pour un fichier `.docx`, `pages` est facultatif.

## Ajouter un sujet à rédiger

La liste `sujets`, facultative, ajoute la page « S'entraîner à l'écrit » à la matière. Chaque sujet a un `genre` (`connaissance`, `reflexion` ou `redaction`), une `duree` en minutes, un `plan` (ou un `exemple` de réponse en arabe, affiché à sa place), des points `attendus` et ses `sources`. `litterature.json` sert d'exemple.

## Organisation du code

- `src/composants` : accueil, quiz, résultat, sujets à rédiger
- `src/lib` : types, correction, création des séries, progression
- `src/matieres` : les questions

La progression est enregistrée dans le navigateur (localStorage). Elle ne passe pas d'un appareil à l'autre.
