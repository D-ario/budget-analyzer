# 3. Étude du CSV Monabanq

## Ce que l'on sait

D'après les relevés déjà traités à la main :
- une colonne **date**, jour en premier (`JJ/MM/AAAA`) ;
- une colonne **libellé** ;
- une colonne **débit** et une colonne **crédit** séparées : une opération remplit l'une ou l'autre ;
- l'encodage est souvent **Windows-1252** (et pas UTF-8) : les accents s'affichent mal si on se trompe ;
- les nombres ont une **virgule décimale** ;
- les libellés contiennent des points à la place d'espaces (`A.B.C.D.`, `APPLE.COM`), d'où RG03.

## Ce qu'il faut vérifier sur un vrai export

À faire une fois, en ouvrant un vrai fichier dans un éditeur de texte (pas dans Excel, qui transforme l'affichage). **Ne pas commiter ce fichier.** Reporter seulement les réponses ici.

| Point à vérifier | Hypothèse de départ | Constaté |
|---|---|---|
| Séparateur | `;` | à remplir |
| Encodage | Windows-1252 | à remplir |
| Noms exacts des colonnes | `Date`, `Libellé`, `Débit`, `Crédit` | à remplir |
| Y a-t-il une date de valeur en plus ? | peut-être | à remplir |
| Lignes avant l'en-tête (nom du compte, période…) | peut-être | à remplir |
| Lignes de solde ou de total à la fin | peut-être | à remplir |
| Débit écrit en positif ou en négatif | positif | à remplir |
| Séparateur des milliers | aucun ou `.` | à remplir |
| Champs entre guillemets | non | à remplir |
| Ordre des lignes | de la plus récente à la plus ancienne | à remplir |

## Conséquences pour le code (lecteur robuste)

Pour supporter les variantes sans réécrire le code, le lecteur de CSV doit :
1. **Détecter l'encodage** : essayer UTF-8 (avec ou sans BOM) et, si des caractères invalides apparaissent, relire en Windows-1252.
2. **Trouver la ligne d'en-tête** : la première ligne qui contient une colonne date, une colonne libellé et une colonne débit ou crédit. Les lignes avant sont ignorées.
3. **Repérer les colonnes par leur nom**, sans tenir compte des accents ni de la casse : une colonne dont le nom contient `date` (la première, ou celle qui contient `op` s'il y en a deux), `libell`, `debit`, `credit`.
4. **Ignorer les lignes de fin** qui n'ont pas de date valide en première colonne utile, sans les compter comme rejetées si elles contiennent `solde` ou `total`.
5. **Lire les montants** au format français (RG02) en valeur absolue, puis calculer montant = crédit − débit.

Bibliothèques possibles : la lecture ligne par ligne avec `BufferedReader` suffit pour ce format simple, et c'est un bon exercice. Apache Commons CSV ou OpenCSV gèrent en plus les guillemets et les séparateurs dans les champs. Choix à faire au moment du développement.

## Fichier d'exemple fictif

[`exemple-releve-fictif.csv`](exemple-releve-fictif.csv) suit l'hypothèse de départ. Il est inventé et sert pour les tests. Il contient exprès des cas particuliers :

| Ligne | Cas | Règle |
|---|---|---|
| 3 et 4 | Deux opérations identiques le même jour | RG04 (rang d'occurrence) |
| 6 | Libellé avec des points | RG03 |
| 8 | Remboursement dans une catégorie de dépense | RG13 |
| 10 | Montant avec séparateur de milliers | RG02 |
| 12 | Versement vers le livret | RG06, RG13 |
| 14 | Retrait depuis le livret | RG18 |
| 16 | Montant illisible : ligne rejetée | RG02 |
| 17 | Débit et crédit remplis : ligne rejetée | RG02 |
| 18 | Libellé sans règle : catégorie « Autres » | RG07 |

Le fichier est enregistré en UTF-8. Pour le test d'encodage, il faudra en faire une copie en Windows-1252. Une fois le vrai format connu, il faudra adapter ce fichier en gardant les mêmes cas particuliers.

## Relevé fictif sur 12 mois

[`exemple-releve-fictif-12-mois.csv`](exemple-releve-fictif-12-mois.csv) a le même format et sert à remplir la base pour travailler sur le tableau de bord : 285 opérations, toutes valides, de décembre 2025 à novembre 2026 (novembre est incomplet, RG12).

- Avec les règles d'exemple de RG08, les totaux de chaque mois (RG13) sont exactement ceux de `frontend/src/data/moisParMois.ts` : le back est juste s'il renvoie les mêmes chiffres.
- Il contient les 16 opérations valides du petit fichier : importer le petit après le grand donne 0 opération importée, 16 doublons et 2 lignes rejetées (RG04).
- Netflix s'arrête en juillet 2026 : récurrent « absent du dernier mois » (RG17).
- 39 opérations tombent dans « Autres » (RG07).

## Tests à prévoir pour le lecteur

- Le fichier d'exemple donne 16 opérations valides et 2 lignes rejetées (lignes 16 et 17).
- Les lignes 3 et 4 donnent deux opérations avec les rangs d'occurrence 1 et 2.
- Avec les règles d'exemple de RG08, 3 opérations tombent dans « Autres » (lignes 3, 4 et 18) et la ligne 6 va dans « Abonnements ».
- Ligne 10 : le montant lu vaut −1 050,00 €.
- Importer deux fois le fichier : le deuxième import donne 0 opération importée et 16 doublons.
- Un fichier sans colonne crédit est refusé en entier (RG01).
- Un fichier en Windows-1252 et le même en UTF-8 donnent exactement les mêmes libellés.
