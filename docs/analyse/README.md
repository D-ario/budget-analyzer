# Analyse et conception — budget-analyzer (V1)

Version 1 · 1er décembre 2026 · rédigée par Claude, à relire avant le développement

Ce dossier contient tout ce qu'il faut savoir **avant d'écrire du code** : ce que l'appli doit faire, les règles de calcul, le format des données et la forme du code à produire. Pendant le développement, une question du type « comment je calcule l'épargne ? » trouve sa réponse ici, avec un numéro de règle (RG) ou de user story (US) à citer.

## Ordre de lecture

| # | Document | Répond à la question |
|---|---|---|
| 1 | [Besoin et user stories](01-besoin-user-stories.md) | Que doit faire l'appli, et pour qui ? |
| 2 | [Règles de gestion](02-regles-de-gestion.md) | Comment chaque chiffre est-il calculé ? |
| 3 | [Étude du CSV Monabanq](03-etude-csv-monabanq.md) | À quoi ressemble le fichier importé ? |
| 4 | [Cas d'utilisation et séquences](04-cas-d-utilisation.md) | Qui fait quoi, et dans quel ordre ? |
| 5 | [Modèle de données](05-modele-de-donnees.md) | Quelles tables et quelles classes ? |
| 6 | [Maquettes](06-maquettes.md) | À quoi ressemblent les écrans ? |
| 7 | [Contrat d'API](07-contrat-api.md) | Quels endpoints entre le back et le front ? |
| 8 | [Diagrammes UML draw.io](diagrammes/README.md) | Diagramme métier, DCLAA, DSEG, diagramme de classes |

## Le projet en une phrase

Une appli web locale qui importe des relevés bancaires CSV, classe chaque opération dans une catégorie grâce à des règles modifiables, et affiche un tableau de bord budget fondé sur la règle 50 / 20 / 30.

## Périmètre de la V1

**Dans la V1**
- Import d'un relevé CSV Monabanq (compte courant), avec rapport d'import et détection des doublons.
- Classement automatique des opérations par règles (mot-clé ou expression régulière sur le libellé), correction manuelle, gestion des règles et des catégories.
- Paramètres du budget : salaire net de référence et parts 50 / 20 / 30.
- Tableau de bord : règle 50 / 20 / 30, mois par mois, dépenses par catégorie, prélèvements récurrents, cashflow (sankey).

**Hors V1** (pistes pour la suite)
- Livret A, objectif de matelas de sécurité et projection d'épargne.
- Plan d'épargne mensuel et répartition boursière.
- Patrimoine (Finary ou autre).
- Import PDF et autres banques.
- Comptes utilisateurs et connexion (Spring Security) : la V1 est mono-utilisateur et tourne en local.
- Déploiement en ligne.

## Données personnelles

Le dépôt est hébergé sur GitHub et peut devenir public. **Aucune donnée réelle n'y entre** : ni relevé, ni libellé contenant un nom, ni salaire réel. Tous les exemples de ce dossier sont fictifs. Les règles de classement personnelles (nom d'employeur, virements à son propre nom…) se créent depuis l'appli, dans la base locale, et ne sont jamais versionnées.

## Glossaire

| Terme | Sens dans ce projet |
|---|---|
| Opération | Une ligne du relevé : une date, un libellé, un montant signé (négatif = sortie d'argent). |
| Libellé normalisé | Le libellé mis en forme pour les règles (majuscules, points remplacés par des espaces…), voir RG03. |
| Catégorie | Le classement fin d'une opération : Courses, Transport, Salaire… |
| Groupe | Le classement large d'une catégorie : REVENU, BESOIN, ENVIE, EPARGNE ou ECHANGE. |
| Règle de classement | « Si le libellé correspond à ce motif (et éventuellement à ce montant), alors cette catégorie ». |
| Mois complet | Un mois dont toutes les opérations sont importées, voir RG12. |
| Épargne nette | Ce qui est parti vers ses propres comptes d'épargne, moins ce qui en est revenu. |
| Échange | Un virement entre particuliers (rembourser un ami…) : ni revenu ni dépense. |
| Prélèvement récurrent | Une dépense qui revient chaque mois avec un montant proche, voir RG17. |
