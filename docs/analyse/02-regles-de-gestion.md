# 2. Règles de gestion

Chaque règle porte un numéro (RG01, RG02…) à citer dans le code, les tests et les commits. Une règle de gestion décrit **quoi** calculer, pas **comment** le coder.

Convention de signe dans tout le projet : **montant négatif = argent qui sort du compte**, montant positif = argent qui entre.

## Import

**RG01 — Format accepté**
- Le fichier est un CSV de relevé Monabanq (format détaillé dans [l'étude du CSV](03-etude-csv-monabanq.md)).
- Il doit contenir une ligne d'en-tête avec au moins les colonnes date, libellé, débit et crédit.
- S'il manque une colonne, si le fichier est vide ou s'il n'est pas lisible, **tout l'import est refusé** et rien n'est enregistré. Le message dit ce qui manque.
- Taille maximale : 2 Mo.

**RG02 — Lecture d'une ligne**
- Date : format `JJ/MM/AAAA`, date de l'opération (pas la date de valeur).
- Montant = crédit − débit, en valeur absolue dans chaque colonne. Une ligne a soit un débit, soit un crédit.
- Les nombres sont au format français : virgule décimale, point ou espace éventuel pour les milliers (`1.635,49`, `1 635,49`, `35,20`).
- Une ligne dont la date ou le montant est illisible, ou qui a à la fois un débit et un crédit, est **rejetée** : elle n'est pas importée et apparaît dans le rapport avec son numéro et la raison. Les autres lignes sont importées.
- Les lignes vides sont ignorées sans être comptées comme rejetées.

**RG03 — Normalisation du libellé**
On garde le libellé brut tel qu'il est, et on calcule un libellé normalisé utilisé par les règles et l'affichage :
1. mise en majuscules ;
2. chaque point `.` devient une espace (`APPLE.COM` → `APPLE COM`) ;
3. les espaces multiples sont réduits à une seule, et les espaces en début et en fin sont retirés.

Les accents sont conservés.

**RG04 — Doublons**
- Une opération est identifiée par sa **clé d'unicité** : compte + date + libellé brut + montant + **rang d'occurrence**.
- Le rang d'occurrence sert aux opérations identiques du même jour (deux cafés à 1,50 € le même jour chez le même commerçant) : dans un fichier, la première a le rang 1, la deuxième le rang 2, etc.
- À l'import, une ligne dont la clé existe déjà en base est un **doublon** : elle est ignorée et comptée dans le rapport.
- Ainsi, deux relevés qui se chevauchent n'enregistrent jamais deux fois la même opération, et les deux cafés restent bien deux opérations.

**RG05 — Import et rapport**
- Un import enregistre : le compte, le nom du fichier, la date et l'heure, la période couverte (date de la première et de la dernière opération du fichier), le nombre de lignes lues, importées, en doublon et rejetées.
- L'enregistrement des opérations d'un import se fait en une seule transaction : en cas d'erreur technique au milieu, rien n'est enregistré.
- Le rapport rendu à l'utilisateur contient aussi le détail des lignes rejetées et le nombre d'opérations tombées dans « Autres ».

## Catégories et classement

**RG06 — Groupes**
Chaque catégorie appartient à un seul groupe :

| Groupe | Sens | Exemples de catégories |
|---|---|---|
| REVENU | Argent gagné | Salaire, Aides, Remboursements santé |
| BESOIN | Dépense nécessaire | Loyer, Courses, Transport, Santé, Forfait mobile, Assurance, Frais bancaires |
| ENVIE | Dépense de plaisir | Restos & sorties, Shopping, Abonnements, Jeux & loisirs, Espèces, Autres |
| EPARGNE | Vers ou depuis ses propres comptes d'épargne | Livrets, Compte-titres |
| ECHANGE | Virements entre particuliers, hors budget | Échanges entre particuliers |

**RG07 — Catégorie par défaut**
- La catégorie **« Autres »** (groupe ENVIE) existe toujours. Elle ne peut être ni supprimée, ni renommée, ni changée de groupe.
- Toute opération a une catégorie : quand aucune règle ne correspond, c'est « Autres ».
- Elle est rangée dans les envies pour ne pas sous-estimer les dépenses de plaisir : tant qu'une opération n'est pas classée, elle compte comme une envie.

**RG08 — Règles de classement**
- Une règle contient : un **motif** (expression régulière), un **montant** facultatif, une **catégorie**, une **priorité** (un entier, 1 = la plus forte) et un état **active** ou non.
- Une règle correspond à une opération si le motif est trouvé quelque part dans le libellé normalisé (recherche, pas correspondance du libellé entier) et, si un montant est indiqué, si la valeur absolue du montant de l'opération est exactement égale à ce montant.
- Les règles actives sont essayées par priorité croissante ; **la première qui correspond gagne**.
- La recherche ne tient pas compte de la casse (le libellé normalisé est déjà en majuscules).
- Deux règles ne peuvent pas avoir la même priorité. Réordonner les règles renumérote les priorités de 1 à n.

Exemples de règles (fictifs, à mettre dans les données initiales) :

| Priorité | Motif | Montant | Catégorie |
|---|---|---|---|
| 1 | `VIR LIVRET A\|VIR LDDS` | | Livrets |
| 2 | `SALAIRE` | | Salaire |
| 3 | `LOYER` | | Loyer |
| 4 | `CAF ` | | Aides |
| 5 | `CPAM` | | Remboursements santé |
| 6 | `CARREFOUR\|LIDL\|MONOPRIX\|AUCHAN\|LECLERC\|FRANPRIX` | | Courses |
| 7 | `SNCF\|NAVIGO\|RATP\|IDFM` | | Transport |
| 8 | `PHARMA\|DOCTEUR` | | Santé |
| 9 | `FREE MOBILE\|ORANGE\|SFR\|BOUYGUES` | | Forfait mobile |
| 10 | `NETFLIX\|SPOTIFY\|AMAZON PRIME\|APPLE COM` | | Abonnements |
| 11 | `PAYPAL` | `49.90` | Abonnements |
| 12 | `UBER\|DELIVEROO\|MC ?DONALD\|KFC` | | Restos & sorties |
| 13 | `AMAZON\|DECATHLON\|FNAC` | | Shopping |
| 14 | `STEAM\|WARHAMMER` | | Jeux & loisirs |
| 15 | `RETRAIT DAB` | | Espèces |
| 16 | `COTIS\|COMMISSION\|AGIOS` | | Frais bancaires |
| 17 | `VIR INST\|WERO\|VIR SEPA` | | Échanges entre particuliers |

L'ordre compte : la règle 10 (`AMAZON PRIME`) passe avant la règle 13 (`AMAZON`), et les règles 1 à 3 (`VIR LIVRET A`, `VIR SEPA SALAIRE…`, `VIR SEPA LOYER…`) passent avant la règle 17 (`VIR SEPA`).

**RG09 — Classement automatique**
- À l'import, chaque nouvelle opération reçoit la catégorie de la première règle qui correspond (RG08), sinon « Autres » (RG07).
- Son mode de classement est **AUTO**.

**RG10 — Correction manuelle**
- Quand l'utilisateur change la catégorie d'une opération, son mode de classement devient **MANUELLE**.
- Une opération MANUELLE n'est jamais modifiée par le classement automatique (RG11).
- L'utilisateur peut remettre une opération en AUTO : elle est alors reclassée tout de suite.

**RG11 — Reclassement**
- Sur demande, toutes les opérations AUTO sont reclassées avec les règles actuelles.
- Les opérations MANUELLE ne bougent pas.
- Le résultat indique le nombre d'opérations dont la catégorie a changé.

## Calculs du tableau de bord

**RG12 — Mois complet**
- Le **mois de référence** est le mois de la dernière opération importée (tous comptes confondus).
- Un mois est **complet** s'il est strictement antérieur au mois de référence.
- Le mois de référence lui-même est **incomplet** : il s'affiche, mais n'entre dans aucune moyenne.
- Exemple : si la dernière opération est datée du 16/11/2026, novembre 2026 est incomplet et octobre 2026 est le dernier mois complet.

**RG13 — Totaux d'un mois**
Pour un mois donné, sur les opérations du compte courant :
- **revenus** = somme des montants des opérations REVENU ;
- **besoins** = − somme des montants des opérations BESOIN ;
- **envies** = − somme des montants des opérations ENVIE ;
- **épargne nette** = − somme des montants des opérations EPARGNE ;
- **échanges** = somme des montants des opérations ECHANGE (signée : positive si on a plus reçu qu'envoyé).

Un remboursement (montant positif dans une catégorie de dépense, par exemple un article renvoyé) diminue donc le total de sa catégorie. Une épargne nette négative veut dire qu'on a repris plus d'argent sur ses livrets qu'on n'en a versé.

**Contrôle de cohérence** (à vérifier dans les tests) :
revenus − besoins − envies − épargne nette + échanges = somme de tous les montants du mois = variation du solde du compte sur le mois.

**RG14 — Paramètres du budget**
- Salaire net de référence : strictement positif, en euros.
- Parts besoins, envies, épargne : chacune entre 0 et 1, et leur somme vaut exactement 1 (soit 100 %).
- Valeurs par défaut : 0,50 / 0,20 / 0,30.
- Nombre de mois pour les moyennes : entre 1 et 12, 6 par défaut.
- Il n'existe qu'un seul jeu de paramètres.

**RG15 — Règle 50 / 20 / 30**
- On prend les **N derniers mois complets** (N = paramètre de RG14). S'il y en a moins de N, on prend ceux qui existent ; s'il n'y en a aucun, les cartes affichent « pas encore de mois complet ».
- Pour chaque poste (besoins, envies, épargne nette) :
  - **moyenne** = somme des totaux mensuels (RG13) ÷ nombre de mois pris ;
  - **cible** = salaire net × part du poste ;
  - **part réelle** = moyenne ÷ salaire net ;
  - **écart** = moyenne − cible.
- Besoins et envies sont des **plafonds** : le poste est respecté si écart ≤ 0.
- L'épargne est un **minimum** : le poste est respecté si écart ≥ 0.

**RG16 — Dépenses par catégorie**
- Sur les mêmes N derniers mois complets, pour chaque catégorie BESOIN ou ENVIE :
  moyenne mensuelle = − somme des montants de la catégorie ÷ nombre de mois pris.
- On n'affiche que les catégories dont la moyenne est strictement positive, triées de la plus grande à la plus petite.

**RG17 — Prélèvements récurrents**
- On ne regarde que les opérations **sortantes** (montant négatif) hors groupes EPARGNE et ECHANGE, sur les 12 derniers mois.
- **Clé de rapprochement** d'une opération : son libellé normalisé dont on retire les chiffres et les espaces en trop (pour ignorer les numéros de mandat et les dates collés aux libellés).
- Deux opérations sont **du même prélèvement** si elles ont la même clé de rapprochement et si leurs montants diffèrent de 10 % au plus.
- Un prélèvement est **récurrent mensuel** s'il apparaît dans au moins **2 mois consécutifs**.
- On affiche pour chacun : le libellé normalisé de la dernière occurrence, son montant, la fréquence (« mensuelle »), la catégorie, la date du dernier prélèvement et le nombre d'occurrences.
- Un récurrent dont la dernière occurrence est antérieure au dernier mois complet est signalé **« absent du dernier mois »** (abonnement arrêté, ou prélèvement à vérifier).
- Tri : du plus gros montant au plus petit.

**RG18 — Cashflow**
- Périodes : 1, 3, 6 ou 12 **derniers mois complets** (1M, 3M, 6M, 1A).
- **Entrées** (côté gauche) : pour chaque catégorie, la somme des montants positifs de la période. Exemples : Salaire, Aides, Remboursements santé, retraits des livrets (catégorie Livrets), virements reçus, remboursements d'achats.
- **Sorties** (côté droit) : pour chaque catégorie, la somme des valeurs absolues des montants négatifs de la période.
- Une même catégorie peut donc apparaître des deux côtés (Livrets : versements à droite, retraits à gauche).
- **Équilibrage** : si entrées − sorties > 0, on ajoute une sortie « Reste sur le compte » ; si c'est < 0, on ajoute une entrée « Pris sur le compte ». Les deux côtés ont alors le même total.
- **Vue par catégorie** : un poste par catégorie. **Vue par groupe** : les sorties sont regroupées par groupe (BESOIN, ENVIE, EPARGNE, ECHANGE), les entrées restent par catégorie.
- **Totaux** sous le graphique, calculés avec RG13 sur la période : revenus, dépenses (besoins + envies), épargne nette, part d'épargne (épargne nette ÷ revenus, vide si revenus = 0), variation du compte (entrées − sorties).

## Règles techniques communes

**RG19 — Montants**
- Tous les montants sont en euros, stockés et calculés en décimal exact (`BigDecimal` en Java, `NUMERIC(12,2)` en base), jamais en `double`.
- Les résultats sont arrondis à 2 décimales, arrondi commercial (`HALF_UP`), **à la fin** du calcul et pas à chaque étape.
- Les parts (pourcentages) sont rendues avec 4 décimales (0,4833 = 48,33 %).

**RG20 — Suppressions**
- Supprimer un import supprime toutes ses opérations.
- Une catégorie utilisée par au moins une opération ou une règle ne peut pas être supprimée.
- Supprimer une règle ne change pas les opérations déjà classées (il faut lancer un reclassement, RG11).

**RG21 — Validation d'une règle**
- Le motif est obligatoire, fait au plus 200 caractères et doit être une expression régulière valide.
- Le montant, s'il est donné, est strictement positif avec au plus 2 décimales.
- La catégorie doit exister.
