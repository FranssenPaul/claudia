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
6. **Pull request.** Lancer `pnpm check` et `pnpm build`, pousser une seule fois et
   ouvrir la pull request avec les preuves. Attendre le résultat du contrôle GitHub.
7. **Compte rendu.** Donner à Paul le lien, ce qu'il doit essayer lui-même, pas à
   pas, et la commande pour lancer la page. Il fusionne s'il est satisfait.
