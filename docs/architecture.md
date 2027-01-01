# Choix techniques

## En place

| Besoin          | Choix                                           | Raison                                                         |
| --------------- | ----------------------------------------------- | -------------------------------------------------------------- |
| Application web | Next.js 16, React 19, TypeScript strict         | Pages prêtes à l'avance, donc rapides sur un téléphone modeste |
| Style           | Tailwind CSS 4                                  | Couleurs et polices définies à un seul endroit, `globals.css`  |
| Langues         | Dictionnaires JSON et adresses `/fr` et `/en`   | Méthode conseillée par Next.js, sans dépendance supplémentaire |
| Personnages     | Dessins SVG originaux, sans traits du visage    | Légers, nets à toutes les tailles, aucun droit à demander      |
| Qualité         | ESLint, Prettier, Vitest, Playwright, CI GitHub | Chaque pull request est vérifiée avant la fusion               |

## Les lettres animées

Dans une page web, isoler une lettre arabe pour l'agrandir peut rompre sa liaison avec les voisines. On prépare donc chaque mot à l'avance : `npm run glyphs` met le mot en forme avec HarfBuzz, puis enregistre un tracé par lettre et par voyelle dans `src/content/glyphs`. L'application peut colorer ou agrandir une lettre, et le mot reste intact sur tous les appareils.

Pour ajouter un mot : l'ajouter dans `scripts/build-glyphs.mjs`, puis lancer `npm run glyphs`. La police est Scheherazade New, sous licence libre OFL.

Une leçon est un fichier de contenu dans `src/content/lessons`. Les textes existent en quatre versions : enfant et adulte, en français et en anglais. Les tests refusent une leçon incomplète.

## L'alphabet et les voix

Les 28 lettres sont décrites dans `src/content/alphabet/letters.ts` : nom, son, endroit de la bouche et mot d'exemple. Une fiche joue le son de la lettre avec une fatha, le même que dans les leçons. La voix du maître le remplace dès que son fichier est dans `public/audio/letters` et que la lettre est ajoutée à `recordings.ts`.

### Ajouter la voix du maître

1. Obtenir son accord écrit pour publier sa voix.
2. Il ouvre `/fr/record` (page sans lien ni référencement), enregistre les lettres, les syllabes, les mots et les combinaisons, puis télécharge `voix.zip`, en une ou plusieurs fois. Rien ne part vers un serveur.
3. Décompresser l'archive, puis lancer `npm run voices -- <dossier>` : ffmpeg coupe les silences, égalise le volume et écrit les MP3 dans `public/audio/letters` pour les lettres, et dans `public/audio/reading` pour le reste.
4. Écouter chaque fichier, puis ajouter les lettres à `recordings.ts`. Les autres sons remplacent ceux de la voix IA du même nom ; changer alors le message `recorded` dans `src/i18n`.

La liste des sons à enregistrer suit les leçons toute seule : voir `src/content/record.ts`. Un test signale les sons qui manquent quand on ajoute des mots.

## Le parcours de lecture

Le parcours suit un syllabus en étapes : un seul signe à la fois, puis des combinaisons, puis de vrais mots du Coran. Chaque étape a son fichier dans `src/content/reading` : `fatha.ts`, `kasra.ts`, `damma.ts`, `review.ts`, `long.ts`, `tanwin.ts`. `stages.ts` donne leur ordre.

- Une leçon ne déclare que ses nouvelles lettres et ses mots. `src/lib/reading.ts` en déduit la page, le test et les révisions. Un test refuse un mot qui contient une lettre pas encore apprise.
- Une leçon tient sur une seule page, comme dans un livre : on la lit seul, ou avec un professeur qui partage son écran. Le test est à part et facultatif.
- Les mots sont choisis par nous dans le Coran, pas repris d'un manuel. Les textes, l'ordre des lettres et la mise en page sont aussi les nôtres.
- Chaque mot existe dans le Coran et porte la référence d'un verset. Il est montré seul, dans l'orthographe courante.
- Une voyelle longue a plusieurs écritures : Alif, petit Alif, ى, ou Wâw suivi d'un Alif muet. `plain` les ramène à une seule, car elles se lisent pareil et partagent le même son.
- `awaited.json` liste les sons pas encore créés : la voix de l'appareil les lit. Un test échoue s'il manque un fichier qui n'y est pas.
- Les sons des leçons viennent de `public/audio/reading`, créés avec la voix IA « Brio » de Google AI Studio, en attendant celle du maître. Une partie des combinaisons est recollée à partir de deux lettres. La page des signes utilise la voix de l'appareil pour les signes qui n'ont pas de son.
- Les leçons finies et les réponses ratées sont gardées dans le navigateur (`localStorage`), en attendant les comptes.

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
- La prononciation s'enseigne avec la voix d'un maître, avec son accord. En attendant, une voix IA lit l'alphabet et les leçons, et la voix de l'appareil lit les signes sans son. Les deux sont annoncées comme automatiques. Aucune voix de synthèse ne récite un verset.
- Pour un enfant de moins de 14 ans, le compte est créé par un parent.
