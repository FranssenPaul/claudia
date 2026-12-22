# Garder la liste

## But

Paul ferme la page, la rouvre plus tard, et reprend sa liste là où il en était.

## Critères d'acceptation

- [x] La liste contient « Lire », puis « Acheter du pain ». Après un rechargement
      de la page, elle contient les mêmes tâches, dans le même ordre.
- [x] Même résultat après avoir fermé puis rouvert le navigateur.
- [x] L'enregistrement se fait tout seul à chaque ajout, sans bouton.
- [x] À la toute première ouverture, la liste est vide et aucun message ne
      s'affiche.
- [x] Si les données enregistrées sont illisibles, la page s'ouvre avec une liste
      vide et on peut ajouter des tâches.
- [x] Si le navigateur refuse d'enregistrer, la tâche apparaît quand même et la
      page affiche « La liste ne peut pas être enregistrée. »

## Hors périmètre

- Retrouver la liste dans un autre navigateur ou sur un autre appareil.
- La page ouverte dans deux onglets à la fois : le dernier qui enregistre
  l'emporte.
- Cocher, supprimer, modifier ou trier les tâches.
