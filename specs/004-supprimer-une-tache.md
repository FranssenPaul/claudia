# Supprimer une tâche

## But

Paul supprime une tâche dont il n'a plus besoin. Elle disparaît tout de suite.

## Critères d'acceptation

- [ ] Chaque tâche a un bouton « Supprimer ».
- [ ] La liste contient « Lire », « Acheter du pain », puis « Courir ». Supprimer
      « Acheter du pain » laisse « Lire », puis « Courir ».
- [ ] La tâche disparaît au premier clic, sans demande de confirmation.
- [ ] Les autres tâches restent cochées ou non cochées, comme avant.
- [ ] Avec deux tâches « Acheter du pain », dont seule la seconde est cochée,
      supprimer la première laisse celle qui est cochée.
- [ ] Après un rechargement de la page, la tâche supprimée ne revient pas, même si
      c'était la dernière de la liste.
- [ ] Si le navigateur refuse d'enregistrer, la tâche disparaît quand même et la
      page affiche « La liste ne peut pas être enregistrée. »
- [ ] Après une suppression, le champ « Nouvelle tâche » est actif.

## Hors périmètre

- Annuler une suppression ou retrouver une tâche supprimée.
- Supprimer d'un coup toutes les tâches, ou toutes les tâches cochées.
- Modifier ou trier les tâches.
