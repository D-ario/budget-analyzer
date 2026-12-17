# 7. Contrat d'API

Le back expose une API REST en JSON sous `/api`. Le front React ne parle qu'à elle. Ce contrat sert de référence aux deux côtés : les DTO Java et les types TypeScript portent les mêmes noms de champs.

## Conventions

- Noms de champs en `camelCase`, en français comme le domaine.
- Dates : `"2026-11-25"` ; date et heure : `"2026-12-01T18:30:00"` ; mois : `"2026-11"`.
- Montants : nombres JSON avec 2 décimales (`-1050.00`), signés (négatif = sortie). Parts : nombres entre 0 et 1 avec 4 décimales (`0.4833`).
- Les identifiants sont des entiers.
- Les listes paginées ont la forme :
  ```json
  { "content": [ … ], "page": { "size": 50, "number": 0, "totalElements": 128, "totalPages": 3 } }
  ```
  C'est la forme que Spring Data produit avec `@EnableSpringDataWebSupport(pageSerializationMode = VIA_DTO)`. Paramètres : `page` (à partir de 0) et `size` (50 par défaut, 200 au plus).
- En développement, le front tourne sur un autre port que le back : il faudra soit un proxy dans l'outil de build du front, soit une configuration CORS côté Spring.

## Erreurs

Toutes les erreurs suivent le format standard **Problem Details** (RFC 9457), que Spring sait produire avec `ProblemDetail`. Type de contenu : `application/problem+json`.

```json
{
  "type": "about:blank",
  "title": "Requête invalide",
  "status": 400,
  "detail": "La somme des parts doit faire 100 %.",
  "instance": "/api/parametres",
  "erreurs": [
    { "champ": "partEpargne", "message": "doit être entre 0 et 1" }
  ]
}
```

| Statut | Quand |
|---|---|
| 400 | Données invalides (validation, motif de règle invalide, fichier au mauvais format) |
| 404 | Ressource introuvable |
| 409 | Conflit : catégorie utilisée, nom de catégorie déjà pris, catégorie système modifiée |
| 413 | Fichier trop gros (RG01) |
| 500 | Erreur inattendue (le détail technique reste dans les logs, pas dans la réponse) |

## Vue d'ensemble

| Méthode | Chemin | Rôle | US |
|---|---|---|---|
| GET | `/api/comptes` | Liste des comptes | US01 |
| POST | `/api/imports` | Importer un relevé | US01 |
| GET | `/api/imports` | Liste des imports | US02 |
| DELETE | `/api/imports/{id}` | Annuler un import | US02 |
| GET | `/api/operations` | Liste filtrée et paginée | US03 |
| PATCH | `/api/operations/{id}` | Corriger la catégorie ou repasser en auto | US04 |
| POST | `/api/operations/reclassement` | Reclasser les opérations AUTO | US08 |
| GET | `/api/categories` | Liste des catégories | US09 |
| POST | `/api/categories` | Créer | US09 |
| PUT | `/api/categories/{id}` | Modifier | US09 |
| DELETE | `/api/categories/{id}` | Supprimer | US09 |
| GET | `/api/regles` | Liste par priorité | US06 |
| POST | `/api/regles` | Créer | US05, US06 |
| PUT | `/api/regles/{id}` | Modifier | US06 |
| DELETE | `/api/regles/{id}` | Supprimer | US06 |
| PUT | `/api/regles/ordre` | Réordonner | US06 |
| POST | `/api/regles/test` | Tester un libellé | US07 |
| GET | `/api/parametres` | Lire les paramètres | US10 |
| PUT | `/api/parametres` | Modifier les paramètres | US10 |
| GET | `/api/tableau-de-bord/regle-50-20-30` | Cartes 50 / 20 / 30 | US11 |
| GET | `/api/tableau-de-bord/mois` | Totaux mois par mois | US12 |
| GET | `/api/tableau-de-bord/categories` | Dépenses par catégorie | US13 |
| GET | `/api/tableau-de-bord/recurrents` | Prélèvements récurrents | US14 |
| GET | `/api/tableau-de-bord/cashflow` | Cashflow | US15 |

## Comptes

### `GET /api/comptes` → 200
```json
[ { "id": 1, "nom": "Compte courant", "type": "COURANT", "banque": "Monabanq" } ]
```

## Imports

### `POST /api/imports` → 201
Requête `multipart/form-data` : `fichier` (le CSV), `compteId` (entier).

```json
{
  "id": 12,
  "compteId": 1,
  "nomFichier": "exemple-releve-fictif.csv",
  "importeLe": "2026-12-01T18:30:00",
  "premiereOperation": "2026-10-28",
  "derniereOperation": "2026-11-25",
  "lignesLues": 18,
  "importees": 16,
  "doublons": 0,
  "rejetees": [
    { "ligne": 16, "contenu": "19/11/2026;CB PHARMACIE CENTRALE 19/11;12,abc;", "raison": "Montant illisible" },
    { "ligne": 17, "contenu": "20/11/2026;CB MONOPRIX 20/11;10,00;5,00", "raison": "Débit et crédit remplis" }
  ],
  "nonClassees": 3
}
```
`nonClassees` = nombre d'opérations importées tombées dans « Autres ». Erreurs : 400 (format, RG01), 404 (compte), 413 (taille).

### `GET /api/imports` → 200
Liste du plus récent au plus ancien, mêmes champs que ci-dessus sauf `rejetees` (remplacé par le nombre) et `nonClassees`.
```json
[ { "id": 12, "compteId": 1, "nomFichier": "exemple-releve-fictif.csv", "importeLe": "2026-12-01T18:30:00",
    "premiereOperation": "2026-10-28", "derniereOperation": "2026-11-25",
    "lignesLues": 18, "importees": 16, "doublons": 0, "rejetees": 2 } ]
```

### `DELETE /api/imports/{id}` → 204
Supprime l'import et ses opérations (RG20). Erreur : 404.

## Opérations

### `GET /api/operations` → 200
Paramètres facultatifs : `mois` (`2026-11`), `categorieId`, `groupe` (`BESOIN`…), `q` (texte cherché dans le libellé normalisé, sans tenir compte de la casse), `page`, `size`. Tri : date décroissante, puis id décroissant.

```json
{
  "content": [
    {
      "id": 431,
      "compteId": 1,
      "date": "2026-11-21",
      "libelle": "CB BOUTIQUE INCONNUE 21/11",
      "libelleBrut": "CB BOUTIQUE INCONNUE 21/11",
      "montant": -18.00,
      "categorie": { "id": 27, "nom": "Autres", "groupe": "ENVIE" },
      "modeClassement": "AUTO"
    }
  ],
  "page": { "size": 50, "number": 0, "totalElements": 16, "totalPages": 1 }
}
```

### `PATCH /api/operations/{id}` → 200
Deux formes possibles :
```json
{ "categorieId": 14 }
```
→ change la catégorie, `modeClassement` devient `MANUELLE` (RG10).
```json
{ "modeClassement": "AUTO" }
```
→ repasse l'opération en automatique et la reclasse tout de suite.

Réponse : l'opération modifiée (même forme qu'une ligne de la liste). Erreurs : 400 (aucun des deux champs, ou les deux), 404 (opération ou catégorie).

### `POST /api/operations/reclassement` → 200
Pas de corps. Reclasse les opérations AUTO (RG11).
```json
{ "examinees": 1240, "modifiees": 12 }
```

## Catégories

### `GET /api/categories` → 200
Triées par groupe puis par nom.
```json
[ { "id": 6, "nom": "Courses", "groupe": "BESOIN", "systeme": false, "nbOperations": 148, "nbRegles": 1 } ]
```

### `POST /api/categories` → 201 · `PUT /api/categories/{id}` → 200
```json
{ "nom": "Cafés & snacks", "groupe": "ENVIE" }
```
Validation : `nom` obligatoire, 1 à 60 caractères ; `groupe` obligatoire. Erreurs : 400, 404, 409 (nom déjà pris ; catégorie système, RG07).

### `DELETE /api/categories/{id}` → 204
Erreurs : 404 ; 409 si la catégorie est utilisée ou système (RG07, RG20), avec un `detail` du type « 148 opérations et 1 règle utilisent cette catégorie ».

## Règles de classement

### `GET /api/regles` → 200
Triées par priorité.
```json
[ { "id": 11, "priorite": 11, "motif": "PAYPAL", "montant": 49.90,
    "categorie": { "id": 22, "nom": "Abonnements", "groupe": "ENVIE" }, "active": true } ]
```

### `POST /api/regles` → 201 · `PUT /api/regles/{id}` → 200
```json
{ "motif": "CB CAFE DU COIN", "montant": null, "categorieId": 21, "active": true }
```
À la création, la règle est placée en dernière priorité. Validation : RG21. Erreurs : 400 (motif invalide, montant invalide), 404.

### `DELETE /api/regles/{id}` → 204
Les priorités des règles suivantes sont renumérotées pour rester de 1 à n.

### `PUT /api/regles/ordre` → 200
Le corps donne **tous** les identifiants de règles dans le nouvel ordre ; les priorités deviennent 1, 2, 3…
```json
{ "ids": [3, 1, 2, 4, 5] }
```
Réponse : la liste des règles dans le nouvel ordre. Erreur : 400 si la liste ne contient pas exactement toutes les règles.

### `POST /api/regles/test` → 200
```json
{ "libelle": "PRLV SEPA APPLE.COM/BILL", "montant": -2.99 }
```
```json
{
  "libelleNormalise": "PRLV SEPA APPLE COM/BILL",
  "regle": { "id": 10, "priorite": 10, "motif": "NETFLIX|SPOTIFY|AMAZON PRIME|APPLE COM" },
  "categorie": { "id": 22, "nom": "Abonnements", "groupe": "ENVIE" }
}
```
Si aucune règle ne correspond, `regle` vaut `null` et `categorie` est « Autres ».

## Paramètres

### `GET /api/parametres` → 200 · `PUT /api/parametres` → 200
```json
{ "salaireNet": 1800.00, "partBesoins": 0.5000, "partEnvies": 0.2000, "partEpargne": 0.3000, "nbMoisMoyenne": 6 }
```
Validation : RG14. Erreur : 400.

## Tableau de bord

Tous ces endpoints sont en lecture seule et calculés à la demande.

### `GET /api/tableau-de-bord/regle-50-20-30` → 200 (RG15)
```json
{
  "salaireNet": 1800.00,
  "nbMois": 6,
  "premierMois": "2026-05",
  "dernierMois": "2026-10",
  "postes": [
    { "groupe": "BESOIN",  "moyenne": 870.00, "cible": 900.00, "partReelle": 0.4833, "partCible": 0.5000, "ecart": -30.00,  "sens": "PLAFOND", "respecte": true },
    { "groupe": "ENVIE",   "moyenne": 450.00, "cible": 360.00, "partReelle": 0.2500, "partCible": 0.2000, "ecart": 90.00,   "sens": "PLAFOND", "respecte": false },
    { "groupe": "EPARGNE", "moyenne": 412.00, "cible": 540.00, "partReelle": 0.2289, "partCible": 0.3000, "ecart": -128.00, "sens": "MINIMUM", "respecte": false }
  ]
}
```
S'il n'y a aucun mois complet : `nbMois` vaut 0, `premierMois` et `dernierMois` valent `null`, et `postes` est vide.

### `GET /api/tableau-de-bord/mois?nb=12` → 200 (RG12, RG13)
`nb` : nombre de mois rendus en partant du plus récent (12 par défaut, 24 au plus). Du plus ancien au plus récent.
```json
[
  { "mois": "2026-10", "complet": true,  "revenus": 1860.00, "besoins": 905.30, "envies": 402.10, "epargneNette": 450.00, "echanges": -20.00 },
  { "mois": "2026-11", "complet": false, "revenus": 0.00,    "besoins": 1181.64, "envies": 22.40, "epargneNette": 200.00, "echanges": 15.00 }
]
```

### `GET /api/tableau-de-bord/categories` → 200 (RG16)
```json
{
  "nbMois": 6,
  "categories": [
    { "categorieId": 4, "nom": "Loyer",   "groupe": "BESOIN", "moyenneMensuelle": 1050.00 },
    { "categorieId": 6, "nom": "Courses", "groupe": "BESOIN", "moyenneMensuelle": 240.15 }
  ]
}
```

### `GET /api/tableau-de-bord/recurrents` → 200 (RG17)
```json
[
  { "libelle": "PRLV SEPA FREE MOBILE", "montant": 19.99, "frequence": "MENSUELLE",
    "categorie": { "id": 9, "nom": "Forfait mobile", "groupe": "BESOIN" },
    "dernierPrelevement": "2026-11-05", "occurrences": 8, "absentDernierMois": false }
]
```

### `GET /api/tableau-de-bord/cashflow?periode=3M&vue=CATEGORIES` → 200 (RG18)
`periode` : `1M`, `3M`, `6M` ou `1A` (1A par défaut). `vue` : `CATEGORIES` ou `GROUPES` (`CATEGORIES` par défaut).
```json
{
  "periode": "3M",
  "vue": "CATEGORIES",
  "premierMois": "2026-08",
  "dernierMois": "2026-10",
  "entrees": [
    { "poste": "Salaire", "groupe": "REVENU",  "montant": 5400.00 },
    { "poste": "Livrets", "groupe": "EPARGNE", "montant": 100.00 }
  ],
  "sorties": [
    { "poste": "Loyer",               "groupe": "BESOIN",  "montant": 3150.00 },
    { "poste": "Livrets",             "groupe": "EPARGNE", "montant": 1000.00 },
    { "poste": "Reste sur le compte", "groupe": null,      "montant": 210.00 }
  ],
  "totaux": {
    "revenus": 5760.00, "depenses": 4020.00, "epargneNette": 1530.00,
    "partEpargne": 0.2656, "variationCompte": 210.00
  }
}
```
Dans la vue `GROUPES`, chaque sortie a pour `poste` le nom du groupe (« Besoins », « Envies », « Épargne », « Échanges »), sauf « Reste sur le compte ». Les postes d'équilibrage ont `groupe: null`. Les listes ci-dessus sont raccourcies : en vrai, entrées et sorties ont le même total.
