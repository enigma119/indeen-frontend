# Brother in Deen

Apprendre à lire l'arabe et le Coran, en famille, en partant du français ou de l'anglais.

Le projet est en phase pilote : on valide la pédagogie sur une leçon complète avant de construire la suite.

## Démarrer

Il faut Node.js 22 ou plus récent.

```bash
npm install
npm run dev
```

L'application s'ouvre sur <http://localhost:3000> et choisit la langue selon le navigateur.

## Commandes

| Commande            | Rôle                                         |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Lancer l'application en développement        |
| `npm run lint`      | Vérifier les règles de code                  |
| `npm run typecheck` | Vérifier les types                           |
| `npm test`          | Tests unitaires                              |
| `npm run build`     | Construire la version de production          |
| `npm run test:e2e`  | Tests dans un vrai navigateur, après `build` |
| `npm run format`    | Mettre le code en forme                      |

La première fois, installe le navigateur de test avec `npx playwright install chromium`.

## Travailler ensemble

1. Une branche par sujet, par exemple `feat/lecon-pilote`.
2. Des commits courts : `feat:`, `fix:`, `docs:`, `test:` ou `chore:`.
3. Une pull request vers `main`. La CI doit être verte avant la fusion.

Les choix techniques sont expliqués dans [docs/architecture.md](docs/architecture.md).

## L'ancien projet

Le code d'Indeen (profils de maîtres, réservation, appels vidéo) est conservé dans la branche [`archive/indeen-mentorat`](https://github.com/enigma119/indeen-frontend/tree/archive/indeen-mentorat). On y reprendra ce qui sert à l'espace du maître.
