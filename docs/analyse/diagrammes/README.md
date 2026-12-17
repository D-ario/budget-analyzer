# Diagrammes UML (draw.io)

Les fichiers `.drawio` s'ouvrent avec [draw.io](https://app.diagrams.net/) (en ligne, ou l'appli de bureau, ou l'extension VS Code « Draw.io Integration »). Un fichier peut contenir plusieurs pages : les onglets sont en bas de la fenêtre.

| Fichier | Contenu | Pages |
|---|---|---|
| `01-diagramme-metier.drawio` | **Diagramme métier** : les notions du domaine et leurs liens, sans aucune technique (pas de types, pas de méthodes). C'est le vocabulaire commun. | 1 |
| `02-dclaa.drawio` | **DCLAA** (diagrammes de classes d'analyse) : pour chaque cas d'utilisation, les objets **dialogue** (écrans), **contrôle** (traitements) et **entité** (données) qui y participent. | 3 : importer un relevé, corriger une catégorie, tableau de bord |
| `03-dseg.drawio` | **DSEG** (diagrammes de séquence) : les messages échangés entre ces mêmes objets d'analyse, dans l'ordre, avec les numéros de règles de gestion. | 3 : mêmes cas que les DCLAA |
| `04-diagramme-de-classes.drawio` | **Diagramme de classes** : les entités Java avec leurs attributs typés, leurs méthodes, les énumérations et le sens de navigation des associations. | 1 |

## Le fil entre les diagrammes

1. Le **diagramme métier** fixe les mots : Opération, Catégorie, Règle de classement…
2. Chaque **DCLAA** reprend ces mots comme **entités** et ajoute les écrans et les traitements d'un cas d'utilisation.
3. Chaque **DSEG** montre ces mêmes objets en action, message par message.
4. Le **diagramme de classes** transforme les entités en classes Java. Les contrôles des DCLAA deviendront les services Spring, et les dialogues les écrans React et les endpoints REST (voir `07-contrat-api.md`).

Correspondance indicative pour le développement :

| Objet d'analyse | Devient en Java / React |
|---|---|
| dialogue « Écran Import » | page React + `ImportController` (REST) |
| contrôle « Contrôle Import » | `ImportService` |
| contrôle « Lecture du CSV » | `LecteurCsvReleve` |
| contrôle « Classement » | `ClassementService` |
| contrôle « Totaux mensuels », « Règle 50/20/30 »… | méthodes d'un `TableauDeBordService` |
| entité « Opération »… | entité JPA `Operation` + `OperationRepository` |

## Afficher les diagrammes sur GitHub

GitHub n'affiche pas les `.drawio`. Pour les voir dans le dépôt tout en gardant un fichier modifiable : dans draw.io, **Fichier → Exporter en → PNG**, cocher **« Inclure une copie de mon diagramme »**, et enregistrer en `.drawio.png` à côté du fichier. L'image s'affiche sur GitHub et se rouvre dans draw.io pour être modifiée.

Les schémas Mermaid de `04-cas-d-utilisation.md` et `05-modele-de-donnees.md` restent en place : GitHub les affiche directement.
