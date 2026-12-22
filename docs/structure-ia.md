# Structure de code « full IA » : résumé et plan de départ

Résumé d'une conversation du 22 décembre 2026 entre Paul et Claude, révisé le même jour dans Claude Code avant la création du dépôt.

**Plan terminé le 22 décembre 2026 : les 9 étapes sont faites.** L'étape 8 (`/coder`) a été faite avant l'étape 7 (le relecteur), car la procédure s'était déjà répétée. L'étape 9 a donné le dépôt modèle [`modele-ia`](https://github.com/FranssenPaul/modele-ia). Ce fichier reste comme trace de l'apprentissage.

## Pour l'agent qui lit ce fichier

Ces consignes valaient pendant l'apprentissage.

- Paul pilote, l'IA écrit le code.
- Le but de ce premier projet est **d'apprendre la structure**, pas de produire vite. Le code lui-même n'a pas d'importance.
- Monte **une seule brique à la fois** (voir « Plan d'apprentissage »). Avant chaque brique, explique le concept. Après, montre ce qu'elle change dans ton comportement. Attends l'accord de Paul avant de passer à la suivante.
- Reste simple : peu de skills, pas de dépendance inutile, réponses concises et en français.
- Commence par interroger Paul pour écrire `AGENTS.md`.
- Ce dépôt est public : n'y écris rien de confidentiel.

## Ce que Paul a décidé

Voir [`decisions.md`](decisions.md) pour les décisions et leur raison, et [`vision.md`](vision.md) pour l'application.

## Ce qui reste à décider

- Le jeu lui-même. Idée la plus discutée : un tower defense avec les nombres premiers (voir « Pour plus tard : l'idée du jeu »).

Tout ce qui suit est **recommandé par Claude**, à ajuster avec Paul.

## L'idée centrale

Ce qui permet à l'IA de coder seule, ce sont des règles vérifiées par des machines, plus que les skills ou les sous-agents.

| Type | Exemples | Garantie |
|---|---|---|
| Consigne | `AGENTS.md`, skill, prompt | L'IA la suit presque toujours |
| Contrôle | test, types, hook, règle GitHub | S'exécute à chaque fois |

Une règle sans exception doit devenir un contrôle.

## La structure

```
AGENTS.md          commandes et règles, une page maximum
CLAUDE.md          une ligne : @AGENTS.md
docs/              vision et décisions, jamais une description du code
specs/             une fiche par fonctionnalité
src/core/          logique pure, sans affichage
src/ui/            affichage
tests/
.claude/           hooks, un relecteur, un ou deux skills
.github/workflows/ contrôles à chaque pull request
```

- **AGENTS.md** : seulement ce que l'IA ne peut pas deviner en lisant le code, c'est-à-dire les commandes et les règles propres au projet. Il renvoie vers `docs/`.
- **docs/** : ce qui ne se lit pas dans le code. La vision, et les décisions avec leur raison. Pas de description du code : l'IA le lit elle-même, et une description vieillit.
- **core / ui** : `core` n'importe jamais `ui` ni une bibliothèque d'affichage. L'IA peut donc tout tester sans écran. Un test vérifie cette règle. Dans le futur jeu, `ui` deviendra `render`, avec PixiJS.
- **Tests** : écrits depuis les critères de la fiche, avant le code. L'IA ne modifie pas un test pour le faire passer.
- **Hook Stop** : lance les types et les tests quand l'IA veut s'arrêter, et la renvoie au travail en cas d'échec. Il est borné de trois façons : il ne tourne que si des fichiers ont changé, il ne lance que des contrôles rapides, et un garde l'empêche de renvoyer l'IA au travail en boucle.
- **Relecteur** : sous-agent en lecture seule, qui n'a pas écrit le code. Il compare le résultat à la fiche, vérifie qu'aucun test n'a été affaibli ou supprimé, et ignore le style. Claude Code propose aussi une relecture intégrée, `/code-review` : construire le sien sert à comprendre, puis on compare les deux.
- **Skills** : à créer quand une procédure se répète, pas avant.

## Le contexte

L'IA ne garde rien d'une session à l'autre, et une longue conversation dilue son attention.

- **Une session par tranche.** On repart d'une session neuve pour chaque fiche.
- **La mémoire est dans le dépôt.** La fiche et `docs/` portent ce qu'il faut retenir, pas la conversation. Une décision prise en discutant s'écrit dans `docs/` avant de fermer la session.
- **Mode plan avant le code.** L'IA lit la fiche et le code, propose son plan sans rien modifier, et Paul l'accepte ou le corrige.

## Modèle de fiche (`specs/`)

```markdown
# Titre de la tranche

## But
Ce que l'utilisateur peut faire à la fin.

## Critères d'acceptation
- [ ] Exemple précis : entrée, résultat attendu
- [ ] Cas limite

## Hors périmètre
Ce qu'on ne fait pas maintenant.
```

## Le circuit d'une fonctionnalité

1. **Fiche** : l'IA interroge Paul, puis écrit la fiche. Paul la valide. Elle devient une issue GitHub.
2. **Branche et session neuve** : travail isolé, dans un worktree si plusieurs tâches avancent en parallèle.
3. **Plan** : en mode plan, l'IA propose sa démarche. Paul l'accepte.
4. **Tests** : écrits depuis les critères de la fiche, dans un commit séparé, avant le code.
5. **Code** : jusqu'à ce que les tests passent, sans les affaiblir ni les supprimer.
6. **Pull request** : petite, une seule tranche, avec la sortie des tests comme preuve.
7. **Contrôles GitHub** : types, tests, séparation `core` / `ui`, compilation.
8. **Relecture** par le sous-agent.
9. **Fusion par Paul uniquement**, après essai. L'IA ne fusionne jamais.

Si l'IA se trompe deux fois sur la même chose, ajouter un test, un contrôle ou une règle.

## GitHub : ce qu'il faut savoir

- On ne peut pas approuver sa propre pull request, et celles de l'IA passent sous le compte de Paul. Réglage conseillé : pull request obligatoire, contrôles verts obligatoires, zéro approbation requise.
- La protection de `main` est gratuite sur un dépôt public. Sur un dépôt privé, elle demande GitHub Pro (environ 4 dollars par mois) et se règle dépôt par dépôt.
- Pour l'entraînement : dépôt public. La protection de `main` et GitHub Actions y sont gratuits, donc l'interdiction de pousser sur `main` devient un vrai contrôle, posé à l'étape 6. Avant cette étape, l'IA passe déjà par des branches et des pull requests, mais ce n'est qu'une consigne. Le code est visible par tous, ce qui ne gêne pas ici.
- Pour le jeu à vendre : dépôt privé et GitHub Pro.
- Tester d'abord en local, c'est plus rapide. GitHub refait le contrôle final. Sur un dépôt privé, cela économise aussi les minutes.
- Aperçus en ligne : Cloudflare Pages, plutôt que GitHub Pages.

## Plan d'apprentissage

| Étape | Brique | Ce que Paul doit comprendre |
|---|---|---|
| 1 | `AGENTS.md` et `CLAUDE.md` | Ce que l'IA lit au démarrage, et pourquoi c'est court |
| 2 | `docs/` | Écrire ce qui ne se lit pas dans le code, plutôt qu'un manuel |
| 3 | Première fiche, session neuve et mode plan | Piloter par des critères vérifiables ; la mémoire est dans le dépôt, pas dans la conversation |
| 4 | Tests et séparation `core` / `ui` | Comment l'IA vérifie son propre travail, et pourquoi elle ne touche pas aux tests pour les faire passer |
| 5 | Hook Stop borné | Différence entre consigne et contrôle |
| 6 | Issue, branche, pull request, contrôles GitHub, protection de `main` | Le circuit complet |
| 7 | Relecteur, comparé à `/code-review` | L'intérêt d'un regard neuf |
| 8 | Un skill, si une procédure se répète | Quand un skill est utile |
| 9 | Dépôt modèle tiré de claudia | Ce qui se réutilise (la structure) et ce qui est propre à chaque projet (vision, décisions, fiches) |

À régler à l'étape 6, pour économiser les minutes de GitHub Actions : un seul déclenchement par changement, annulation des exécutions dépassées, durée maximale, et pas de tests pour un simple texte, sans bloquer la fusion.

Exercice utile à l'étape 5 : introduire volontairement une erreur de type et observer le hook renvoyer l'IA au travail.

## Limites connues

- Personne ne sait encore bien comment un code entièrement écrit par l'IA vieillit sur plusieurs années. OpenAI le dit de sa propre expérience.
- Une étude de 2026 trouve que les fichiers d'instructions n'améliorent pas en général la réussite des agents et augmentent les coûts de plus de 20 %. Les consignes y sont bien suivies, mais les descriptions générales du dépôt n'aident pas. D'où un `AGENTS.md` minimal, fait de commandes et de règles propres au projet.
- Pour le jeu, aucun test ne dira s'il est amusant.

## Pour plus tard : l'idée du jeu

Tower defense avec les nombres premiers. Les monstres portent un nombre, par exemple 60. Les tours 2, 3 et 5 le divisent, et il meurt en arrivant à 1. Une tour chère achève les grands nombres premiers. Une cagnotte limite les achats.

Ce jeu se fera dans un autre dépôt, privé. Cette note sert de rappel.

## Sources

- OpenAI, Harness engineering : https://openai.com/index/harness-engineering/
- Claude Code, bonnes pratiques : https://code.claude.com/docs/en/best-practices
- Claude Code et GitHub Actions : https://code.claude.com/docs/en/github-actions
- GitHub, règles de branches : https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets
- Étude sur AGENTS.md : https://arxiv.org/abs/2602.11988
