# Décisions

Une entrée par décision de Paul, avec sa raison. Quand une décision change,
modifier son entrée et dire pourquoi.

## Projet

- **S'entraîner sur une liste de tâches, sans jeu.** Pour apprendre la structure
  avant de se lancer dans un vrai projet.
- **Ensuite, un jeu commercialisable en TypeScript et PixiJS**, en code pur, sans
  éditeur visuel. Il se fera dans un autre dépôt, privé.
- **La structure réutilisable est dans un dépôt à part, `modele-ia`.** Un nouveau
  projet part ainsi d'une base propre, sans la liste de tâches. Claudia reste le
  terrain d'essai.

## Application

- **Page web sans serveur, tâches gardées dans le navigateur.** C'est la forme la
  plus proche du futur jeu. Conséquence acceptée : pas de synchronisation entre
  appareils.
- **TypeScript, sans framework d'interface.** TypeScript est le langage prévu
  pour le jeu. L'application est trop petite pour avoir besoin d'un framework.

## Outils

- **pnpm.** Il signale une bibliothèque utilisée sans être déclarée, et Paul s'en
  sert déjà dans adtabulam.
- **Vite et Vitest.** Vite sert la page pendant le développement et construit les
  fichiers finaux ; Vitest réutilise sa configuration.
- **jsdom, pour les tests seulement.** Il simule une page, ce qui permet de
  revérifier à chaque changement le formulaire, le champ vidé et le focus. Il ne
  simule pas la vraie touche Entrée : elle s'essaie dans un navigateur. Raison de
  Paul : pas de navigateur à installer pour les tests, pour rester économe sur
  GitHub Actions.
- **Claude Code, sans Copilot.**

## Méthode

- **GitHub et pull requests, dans un dépôt public.** La protection de `main` et
  GitHub Actions y sont gratuits.
- **Code en anglais ; textes affichés, documents, fiches et commits en
  français.**
- **Branches et pull requests dès l'étape 2**, sans attendre la protection de
  `main` à l'étape 6. Paul relit ainsi chaque changement avant qu'il n'entre dans
  `main`.
- **Hook Stop avec un seul renvoi au travail.** Il lance `pnpm check` quand l'IA
  veut s'arrêter, pour que ce contrôle ne dépende pas d'elle. Il ne fait rien si
  le code n'a pas changé, et prévient Paul si l'erreur persiste, plutôt que de
  faire tourner l'IA en boucle.
- **GitHub refait les contrôles, et `main` les exige.** Il part d'une machine
  neuve et vérifie toute pull request, même faite hors de Claude Code. Une seule
  exécution par changement et rien à installer pour un simple texte, pour
  économiser les minutes. Zéro approbation requise : Paul ne peut pas approuver
  une pull request ouverte sous son propre compte.
- **Un skill `/coder`, que Paul seul peut lancer.** Il fixe l'ordre du travail,
  répété à l'identique pour les fiches 001 et 002, et laisse Paul choisir le
  moment. Il attend son accord sur le plan. Le hook et GitHub restent en dehors :
  ils vérifient même si une étape est sautée.
- **Un relecteur maison, `reviewer`, plutôt que `/code-review` dans `/coder`.** Il
  part de la fiche et n'a aucun outil pour modifier ou lancer quoi que ce soit.
  Essayé une fois sur un code piégé, il a trouvé le test affaibli et la fonction en
  trop ; `/code-review` n'a signalé que le test. `/code-review` reste utile à la
  demande.
- **Un hook demande l'accord de Paul avant de pousser un test changé ou supprimé.**
  Des tests affaiblis restent verts : ni le hook Stop ni GitHub ne le voient. Il
  compare les fichiers au moment du push, car l'IA peut les modifier de plusieurs
  façons. Ajouter un test ne demande rien.
- **Fusion par Paul uniquement.** C'est lui qui essaie le résultat avant de
  l'accepter.
