# 4. Cas d'utilisation et séquences

Les diagrammes sont écrits en [Mermaid](https://mermaid.js.org/) : GitHub les affiche directement. Mermaid n'a pas de diagramme de cas d'utilisation UML ; on l'imite avec un schéma de flux (acteur à gauche, cas d'utilisation en ovales).

## Diagramme de cas d'utilisation

```mermaid
flowchart LR
    U[Utilisateur]

    subgraph APP[budget-analyzer]
        UC1([Importer un relevé])
        UC2([Annuler un import])
        UC3([Consulter les opérations])
        UC4([Corriger une catégorie])
        UC5([Créer une règle depuis une opération])
        UC6([Gérer les règles])
        UC7([Tester un libellé])
        UC8([Reclasser les opérations])
        UC9([Gérer les catégories])
        UC10([Paramétrer le budget])
        UC11([Consulter le tableau de bord])
        CL([Classer automatiquement])
    end

    U --- UC1
    U --- UC2
    U --- UC3
    U --- UC6
    U --- UC8
    U --- UC9
    U --- UC10
    U --- UC11

    UC1 -.->|«include»| CL
    UC8 -.->|«include»| CL
    UC4 -.->|«extend»| UC3
    UC5 -.->|«extend»| UC4
    UC7 -.->|«extend»| UC6
```

- **«include»** : le cas inclus fait toujours partie du cas de départ. Importer un relevé classe toujours les opérations.
- **«extend»** : le cas est une option possible depuis le cas de départ. Depuis la liste des opérations, on peut corriger une catégorie ; depuis une correction, on peut créer une règle.

Le tableau de bord (UC11) regroupe US11 à US15.

## Description du cas principal : importer un relevé

| | |
|---|---|
| **Acteur** | Utilisateur |
| **User story** | US01 |
| **Préconditions** | Au moins un compte existe. La catégorie « Autres » existe. |
| **Postconditions** | Les nouvelles opérations sont enregistrées et classées, l'import est enregistré avec son rapport. |

**Scénario nominal**
1. L'utilisateur ouvre l'écran Import, choisit le compte et sélectionne un fichier CSV.
2. Il lance l'import.
3. Le système vérifie le format du fichier (RG01).
4. Le système lit chaque ligne (RG02), normalise le libellé (RG03) et calcule la clé d'unicité (RG04).
5. Le système écarte les doublons (RG04).
6. Le système classe chaque nouvelle opération (RG08, RG09).
7. Le système enregistre l'import et les opérations en une seule transaction (RG05).
8. Le système affiche le rapport d'import.

**Scénarios alternatifs**
- **3a. Format invalide** (colonne manquante, fichier vide ou illisible, plus de 2 Mo) : le système affiche la raison, rien n'est enregistré. Fin du cas.
- **4a. Ligne illisible** : la ligne est ajoutée aux lignes rejetées du rapport, la lecture continue.
- **5a. Toutes les lignes sont des doublons** : l'import est quand même enregistré avec 0 opération importée, et le rapport le dit.
- **7a. Erreur technique pendant l'enregistrement** : la transaction est annulée, rien n'est enregistré, un message d'erreur s'affiche.

## Diagramme de séquence : importer un relevé

Les noms des classes sont indicatifs : l'organisation exacte des packages se décide au développement. Le principe à retenir : le contrôleur ne fait que recevoir et répondre, la logique est dans les services, et seuls les repositories parlent à la base.

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant F as Front React
    participant C as ImportController
    participant S as ImportService
    participant P as LecteurCsvReleve
    participant K as ClassementService
    participant R as Repositories
    participant DB as PostgreSQL

    U->>F: choisit le compte et le fichier
    F->>C: POST /api/imports (multipart)
    C->>S: importer(compteId, fichier)
    S->>P: lire(fichier)
    alt format invalide (RG01)
        P-->>S: FormatReleveInvalideException
        S-->>C: exception
        C-->>F: 400 + message
    else format valide
        P-->>S: lignes valides + lignes rejetées
        S->>R: clés d'unicité déjà connues ? (RG04)
        R->>DB: SELECT
        DB-->>R: clés existantes
        R-->>S: clés existantes
        S->>K: classer(nouvelles opérations) (RG09)
        K->>R: règles actives par priorité
        R-->>K: règles
        K-->>S: opérations classées
        S->>R: save(import + opérations) en une transaction (RG05)
        R->>DB: INSERT
        S-->>C: rapport d'import
        C-->>F: 201 + RapportImportDto
    end
    F-->>U: affiche le rapport
```

## Diagramme de séquence : corriger une catégorie

```mermaid
sequenceDiagram
    actor U as Utilisateur
    participant F as Front React
    participant C as OperationController
    participant S as OperationService
    participant R as Repositories

    U->>F: choisit une autre catégorie
    F->>C: PATCH /api/operations/{id} {categorieId}
    C->>S: changerCategorie(id, categorieId)
    S->>R: findById(id), findById(categorieId)
    alt opération ou catégorie introuvable
        S-->>C: exception
        C-->>F: 404
    else trouvées
        S->>S: catégorie = nouvelle, mode = MANUELLE (RG10)
        S->>R: save(opération)
        S-->>C: opération modifiée
        C-->>F: 200 + OperationDto
        F->>F: recharge les données du tableau de bord
    end
```
