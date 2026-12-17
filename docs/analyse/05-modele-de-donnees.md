# 5. Modèle de données

## Ce qui est stocké, ce qui est calculé

On **stocke** seulement ce qui ne peut pas être recalculé : les comptes, les imports, les opérations, les catégories, les règles et les paramètres.

On **calcule à la demande** tout le tableau de bord (totaux par mois, moyennes, récurrents, cashflow). Il n'y a donc jamais de chiffre périmé à mettre à jour après une correction. Avec quelques milliers d'opérations, ces calculs sont instantanés.

## Modèle entité-association

Ce schéma montre déjà les clés étrangères : il est donc entre le MCD de Merise, qui n'en a pas, et le modèle logique.

```mermaid
erDiagram
    COMPTE ||--o{ RELEVE_IMPORT : "reçoit"
    COMPTE ||--o{ OPERATION : "contient"
    RELEVE_IMPORT ||--o{ OPERATION : "a créé"
    CATEGORIE ||--o{ OPERATION : "classe"
    CATEGORIE ||--o{ REGLE_CLASSEMENT : "est choisie par"

    COMPTE {
        long id PK
        string nom
        string type "COURANT ou LIVRET"
        string banque
    }
    RELEVE_IMPORT {
        long id PK
        long compte_id FK
        string nom_fichier
        datetime importe_le
        date premiere_operation
        date derniere_operation
        int lignes_lues
        int importees
        int doublons
        int rejetees
    }
    OPERATION {
        long id PK
        long compte_id FK
        long import_id FK
        date date_operation
        string libelle_brut
        string libelle_normalise
        decimal montant
        int rang_occurrence
        long categorie_id FK
        string mode_classement "AUTO ou MANUELLE"
    }
    CATEGORIE {
        long id PK
        string nom UK
        string groupe "REVENU, BESOIN, ENVIE, EPARGNE, ECHANGE"
        boolean systeme
    }
    REGLE_CLASSEMENT {
        long id PK
        string motif
        decimal montant "facultatif"
        int priorite
        boolean active
        long categorie_id FK
    }
    PARAMETRES_BUDGET {
        long id PK
        decimal salaire_net
        decimal part_besoins
        decimal part_envies
        decimal part_epargne
        int nb_mois_moyenne
    }
```

Lecture des cardinalités :
- un compte reçoit 0 à n imports et contient 0 à n opérations ;
- un import crée 0 à n opérations, et chaque opération vient d'exactement un import ;
- une catégorie classe 0 à n opérations, et chaque opération a exactement une catégorie (RG07) ;
- une catégorie est choisie par 0 à n règles, et chaque règle pointe vers exactement une catégorie.

`PARAMETRES_BUDGET` n'a qu'une seule ligne (RG14) et n'est relié à rien.

## Modèle logique (tables PostgreSQL)

| Table | Colonne | Type | Contraintes |
|---|---|---|---|
| `compte` | `id` | `BIGINT` | PK, identity |
| | `nom` | `VARCHAR(100)` | NOT NULL |
| | `type` | `VARCHAR(20)` | NOT NULL, `COURANT` ou `LIVRET` |
| | `banque` | `VARCHAR(100)` | NOT NULL |
| `releve_import` | `id` | `BIGINT` | PK, identity |
| | `compte_id` | `BIGINT` | NOT NULL, FK → `compte` |
| | `nom_fichier` | `VARCHAR(255)` | NOT NULL |
| | `importe_le` | `TIMESTAMP` | NOT NULL |
| | `premiere_operation` | `DATE` | NULL si aucune ligne valide |
| | `derniere_operation` | `DATE` | NULL si aucune ligne valide |
| | `lignes_lues`, `importees`, `doublons`, `rejetees` | `INTEGER` | NOT NULL, ≥ 0 |
| `operation` | `id` | `BIGINT` | PK, identity |
| | `compte_id` | `BIGINT` | NOT NULL, FK → `compte` |
| | `import_id` | `BIGINT` | NOT NULL, FK → `releve_import`, ON DELETE CASCADE (RG20) |
| | `date_operation` | `DATE` | NOT NULL, indexée |
| | `libelle_brut` | `VARCHAR(255)` | NOT NULL |
| | `libelle_normalise` | `VARCHAR(255)` | NOT NULL |
| | `montant` | `NUMERIC(12,2)` | NOT NULL, ≠ 0 |
| | `rang_occurrence` | `INTEGER` | NOT NULL, ≥ 1 |
| | `categorie_id` | `BIGINT` | NOT NULL, FK → `categorie`, indexée |
| | `mode_classement` | `VARCHAR(10)` | NOT NULL, `AUTO` ou `MANUELLE` |
| | | | UNIQUE (`compte_id`, `date_operation`, `libelle_brut`, `montant`, `rang_occurrence`) : RG04 |
| `categorie` | `id` | `BIGINT` | PK, identity |
| | `nom` | `VARCHAR(60)` | NOT NULL, UNIQUE |
| | `groupe` | `VARCHAR(10)` | NOT NULL |
| | `systeme` | `BOOLEAN` | NOT NULL, `true` seulement pour « Autres » (RG07) |
| `regle_classement` | `id` | `BIGINT` | PK, identity |
| | `motif` | `VARCHAR(200)` | NOT NULL |
| | `montant` | `NUMERIC(12,2)` | NULL |
| | `priorite` | `INTEGER` | NOT NULL, ≥ 1 |
| | `active` | `BOOLEAN` | NOT NULL, défaut `true` |
| | `categorie_id` | `BIGINT` | NOT NULL, FK → `categorie` |
| `parametres_budget` | `id` | `BIGINT` | PK, toujours 1 |
| | `salaire_net` | `NUMERIC(12,2)` | NOT NULL, > 0 |
| | `part_besoins`, `part_envies`, `part_epargne` | `NUMERIC(5,4)` | NOT NULL, entre 0 et 1 |
| | `nb_mois_moyenne` | `INTEGER` | NOT NULL, entre 1 et 12 |

Remarques :
- Les clés étrangères vers `categorie` n'ont **pas** de `ON DELETE CASCADE` : la base refuse de supprimer une catégorie utilisée, ce qui applique RG20. Le service vérifie quand même avant, pour renvoyer un message clair (409).
- L'unicité des priorités de règles (RG08) est garantie par le service et **pas** par une contrainte `UNIQUE` en base : réordonner les règles ferait sinon échouer les mises à jour intermédiaires (deux règles ont brièvement la même priorité).
- Les énumérations sont stockées en texte (`@Enumerated(EnumType.STRING)` en JPA), jamais en nombre : ajouter une valeur ne casse pas les données existantes.
- Le schéma est créé par des scripts Flyway (`V1__schema.sql`, `V2__donnees_initiales.sql`…), jamais par Hibernate (`spring.jpa.hibernate.ddl-auto=validate`).

## Données initiales (fictives)

- **Compte** : « Compte courant », type `COURANT`, banque « Monabanq ».
- **Paramètres** : salaire net 1 800,00 € (valeur d'exemple, à changer dans l'appli), parts 0,50 / 0,20 / 0,30, 6 mois.
- **Catégories** :

| Groupe | Catégories |
|---|---|
| REVENU | Salaire, Aides, Remboursements santé |
| BESOIN | Loyer, Courses, Transport, Santé, Forfait mobile, Assurance, Impôts & taxes, Frais bancaires |
| ENVIE | Restos & sorties, Cafés & snacks, Shopping, Abonnements, Jeux & loisirs, Coiffure & bien-être, Cadeaux, Espèces, Autres (système) |
| EPARGNE | Livrets, Compte-titres |
| ECHANGE | Échanges entre particuliers |

- **Règles** : celles de l'exemple de RG08.

Les règles personnelles (avec un nom ou un employeur réels) se créent depuis l'appli et restent dans la base locale.

## Diagramme de classes du domaine

```mermaid
classDiagram
    direction LR

    class Compte {
        Long id
        String nom
        TypeCompte type
        String banque
    }
    class ReleveImport {
        Long id
        String nomFichier
        LocalDateTime importeLe
        LocalDate premiereOperation
        LocalDate derniereOperation
        int lignesLues
        int importees
        int doublons
        int rejetees
    }
    class Operation {
        Long id
        LocalDate dateOperation
        String libelleBrut
        String libelleNormalise
        BigDecimal montant
        int rangOccurrence
        ModeClassement modeClassement
        +estSortie() boolean
        +corrigerCategorie(Categorie c)
        +classerAutomatiquement(Categorie c)
    }
    class Categorie {
        Long id
        String nom
        Groupe groupe
        boolean systeme
    }
    class RegleClassement {
        Long id
        String motif
        BigDecimal montant
        int priorite
        boolean active
        +correspond(String libelleNormalise, BigDecimal montant) boolean
    }
    class ParametresBudget {
        BigDecimal salaireNet
        BigDecimal partBesoins
        BigDecimal partEnvies
        BigDecimal partEpargne
        int nbMoisMoyenne
        +cible(Groupe g) BigDecimal
    }
    class TypeCompte {
        <<enumeration>>
        COURANT
        LIVRET
    }
    class Groupe {
        <<enumeration>>
        REVENU
        BESOIN
        ENVIE
        EPARGNE
        ECHANGE
    }
    class ModeClassement {
        <<enumeration>>
        AUTO
        MANUELLE
    }

    Compte "1" <-- "*" ReleveImport : compte
    Compte "1" <-- "*" Operation : compte
    ReleveImport "1" <-- "*" Operation : releveImport
    Categorie "1" <-- "*" Operation : categorie
    Categorie "1" <-- "*" RegleClassement : categorie
    Compte --> TypeCompte
    Categorie --> Groupe
    Operation --> ModeClassement
```

Les flèches vont dans le sens de la navigation en Java : une `Operation` connaît sa `Categorie` (`@ManyToOne`), mais une `Categorie` n'a pas de liste de ses opérations. C'est plus simple et évite de charger des milliers d'objets par erreur. Pour « les opérations d'une catégorie », on passe par une requête du repository.

Les méthodes indiquées portent une règle métier simple directement sur l'objet. Par exemple, `RegleClassement.correspond(…)` applique RG08 et se teste avec JUnit sans base ni Spring.
