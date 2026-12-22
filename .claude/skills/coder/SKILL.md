---
name: coder
description: Coder une fiche de specs/, du plan à la pull request.
argument-hint: <numéro de la fiche>
disable-model-invocation: true
---

Coder la fiche `specs/$ARGUMENTS-*.md`, dans cet ordre. Les règles de `AGENTS.md`
s'appliquent à chaque étape.

1. **Départ.** Vérifier qu'aucun travail non commité ne traîne, puis mettre `main`
   à jour. La fiche doit y être et avoir des critères non cochés. Sinon, le dire à
   Paul et s'arrêter là.
2. **Plan.** Passer en mode plan et proposer la démarche à Paul. Y signaler ce que
   la fiche ne précise pas. Poser en une fois les questions sur une dépendance ou
   un test existant à modifier. Attendre son accord avant de toucher à un fichier.
3. **Tests.** Créer une branche. Écrire les tests depuis les critères, vérifier
   qu'ils échouent parce que le code manque, puis les commiter.
4. **Code.** L'écrire jusqu'à ce que `pnpm check` réussisse, sans retoucher les
   tests, puis le commiter. Si un test se révèle faux, demander à Paul.
5. **Essai.** Essayer chaque critère dans un vrai Chrome, avec un profil temporaire.
   Cocher dans la fiche seulement ceux qui ont été constatés et dire lesquels ne
   l'ont pas été. Arrêter ensuite ce qui a été lancé.
6. **Relecture.** Tout étant commité, écrire les commits de la branche dans un
   fichier :
   `mkdir -p node_modules/.cache/claudia && git log --reverse -p main..HEAD > node_modules/.cache/claudia/review.diff`.
   Appeler le sous-agent `reviewer` en lui donnant seulement la fiche et ce fichier,
   sans défendre le travail. Vérifier chaque point signalé et corriger ce qui est
   fondé. Si le code a changé, demander une seconde relecture, la dernière.
7. **Pull request.** Lancer `pnpm check` et `pnpm build`. Pousser une seule fois,
   avec `git push` seul dans sa commande : un hook demande l'accord de Paul si un
   test existant a changé. S'il refuse, ne pas contourner : corriger ou lui demander.
   Ouvrir la pull request avec les preuves et le résultat de la relecture. Attendre
   le résultat du contrôle GitHub.
8. **Compte rendu.** Donner à Paul le lien, les points à décider, ce qu'il doit
   essayer lui-même, pas à pas, et la commande pour lancer la page. Il fusionne s'il
   est satisfait.
