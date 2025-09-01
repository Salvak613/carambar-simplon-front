# Frontend — Carambar (React + Vite + TypeScript)

Interface minimale pour afficher une blague aléatoire depuis l'API backend.

## Prérequis

- Node.js 18+

## Installation

```bash
npm install
```

## Configuration

Créez un fichier `.env.local` (non commité) avec :

```
VITE_API_URL=your adress
```

Ou configurez un proxy dans `vite.config.ts` pour `/api` (optionnel) et utilisez des routes relatives.

## Démarrer en dev

```bash
npm run dev
```

L'application est servie sur http://localhost:5173.

## Scripts

- `npm run dev` — serveur de dev Vite
- `npm run build` — build de production
- `npm run preview` — prévisualisation du build

## Structure (extraits)

- `src/ui/randomJoke.tsx` — composant UI qui affiche une blague et un bouton “Nouvelle blague”
- `src/ui/randomJoke.module.css` — styles scoped du composant
- `src/lib/getRandomJoke.ts` — appel HTTP vers `${VITE_API_URL}/api/blagues/random`
- `src/types/Joke.ts` — type TypeScript de la blague

## Notes

- Pendant le chargement d'une nouvelle blague, la précédente reste affichée.
- En cas d'erreur réseau, un message s'affiche et le bouton est réactivé.
