# Choix techniques

## En place

| Besoin          | Choix                                           | Raison                                                         |
| --------------- | ----------------------------------------------- | -------------------------------------------------------------- |
| Application web | Next.js 16, React 19, TypeScript strict         | Pages prêtes à l'avance, donc rapides sur un téléphone modeste |
| Style           | Tailwind CSS 4                                  | Couleurs et polices définies à un seul endroit, `globals.css`  |
| Langues         | Dictionnaires JSON et adresses `/fr` et `/en`   | Méthode conseillée par Next.js, sans dépendance supplémentaire |
| Personnages     | Dessins SVG originaux, sans traits du visage    | Légers, nets à toutes les tailles, aucun droit à demander      |
| Qualité         | ESLint, Prettier, Vitest, Playwright, CI GitHub | Chaque pull request est vérifiée avant la fusion               |

## Prévu, pas encore installé

| Besoin                     | Piste                                       | Quand                             |
| -------------------------- | ------------------------------------------- | --------------------------------- |
| Comptes et progression     | Supabase : PostgreSQL et authentification   | Après le pilote                   |
| Enregistrements des élèves | Stockage privé, avec accès limité au maître | Avec l'espace du maître           |
| Hébergement                | Vercel                                      | Quand la leçon pilote est validée |
| Récitation des versets     | API Quran Foundation, minutage mot par mot  | Module de mémorisation            |

Supabase est déjà utilisé dans l'ancien projet Indeen, ce qui facilitera la reprise de l'espace du maître.

## Règles de contenu

- Le texte du Coran n'est jamais modifié. Les couleurs sont un affichage, pas un changement du texte.
- Aucun livre, vidéo ou dessin d'un tiers dans ce dépôt sans accord écrit. Le dépôt est public.
- Aucune voix de synthèse pour enseigner la prononciation : seulement celle d'un maître, avec son accord.
- Pour un enfant de moins de 14 ans, le compte est créé par un parent.
