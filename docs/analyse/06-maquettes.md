# 6. Maquettes

Maquettes **filaires** : elles fixent le contenu et la disposition des écrans, pas les couleurs ni les polices. Le style visuel reprend le tableau de bord « Mon budget & épargne » : fond clair, cartes à bord fin et coins arrondis, gros chiffres, graphiques sobres.

## Charte de base

| Élément | Choix |
|---|---|
| Couleurs par groupe | une couleur fixe par groupe, la même dans tous les graphiques : Revenus, Besoins, Envies, Épargne, Échanges |
| Respecté / dépassé | vert si le poste est dans les clous, rouge sinon (RG15) |
| Montants | format français : `1 050 €` dans les cartes, `1 050,00 €` dans les tableaux ; sorties en négatif dans la liste des opérations |
| Mois incomplet | affiché plus pâle, avec la mention « en cours » (RG12) |
| Chargement | blocs gris animés à la place des chiffres |
| Erreur de chargement | message court dans la carte concernée, le reste de la page fonctionne |
| Écran vide | phrase d'aide + bouton vers l'écran Import |

## Navigation

Une barre en haut, présente sur tous les écrans :

```
┌──────────────────────────────────────────────────────────────────────────┐
│ budget-analyzer   Tableau de bord   Opérations   Import   Règles   Paramètres │
└──────────────────────────────────────────────────────────────────────────┘
```

## E1 — Tableau de bord (US11 à US15)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Mon budget                                                               │
│ Sur les 6 derniers mois complets : épargne moyenne 412 €/mois (23 %),    │
│ pour un objectif de 30 %.                                                │
├──────────────────────────────────────────────────────────────────────────┤
│ Règle 50 / 20 / 30                                                       │
│ ┌──────────────────────┐ ┌──────────────────────┐ ┌──────────────────────┐│
│ │ Besoins · 50 %       │ │ Envies · 20 %        │ │ Épargne · 30 %       ││
│ │ 870 € / mois         │ │ 450 € / mois         │ │ 412 € / mois         ││
│ │ 48 % · cible 900 €   │ │ 25 % · cible 360 €   │ │ 23 % · cible 540 €   ││
│ │ [██████████████▏  ]  │ │ [███████████████▏██] │ │ [██████████▏      ]  ││
│ │ −30 € dans les clous │ │ +90 € au-dessus      │ │ −128 € sous la cible ││
│ └──────────────────────┘ └──────────────────────┘ └──────────────────────┘│
│   (le trait ▏ dans la jauge marque la cible)                             │
├──────────────────────────────────────────────────────────────────────────┤
│ Cashflow                       ( 1M | 3M | 6M | 1A )  ( Catégories | 50/20/30 ) │
│ août 2026 – oct. 2026 · mois complets uniquement                         │
│ ┌──────────────────────────────────────────────────────────────────────┐ │
│ │ Salaire 5 400 € ═══╗                 ╔═══ Loyer 3 150 €               │ │
│ │ Aides     300 € ═══╬═══════ █ ═══════╬═══ Courses 720 €               │ │
│ │ Remb. santé 60 € ══╝                 ╠═══ Livrets 900 €               │ │
│ │                                      ╚═══ Reste sur le compte 210 €  │ │
│ └──────────────────────────────────────────────────────────────────────┘ │
│  Revenus 5 760 €   Dépenses 4 020 €   Épargne nette 1 530 € (27 %)  Compte +210 € │
├──────────────────────────────────────────────────────────────────────────┤
│ Mois par mois                                                            │
│ ┌──────────────────────────────────────────────────────────────────────┐ │
│ │  €  ▇                                                                │ │
│ │     ▇ ▅   ▇     ▇ ▃ ▅   ▇ ▅ ▃   ...                 ░ ░              │ │
│ │     ▇ ▅ ▃ ▇ ▅ ▃ ▇ ▃ ▅   ▇ ▅ ▃                       ░ ░ ░            │ │
│ │    déc.   janv.  févr.   mars    ...                 nov. (en cours) │ │
│ └──────────────────────────────────────────────────────────────────────┘ │
│   légende : Besoins · Envies · Épargne nette — détail au survol          │
├────────────────────────────────────┬─────────────────────────────────────┤
│ Dépenses par catégorie             │ Prélèvements récurrents             │
│ Moyenne mensuelle, 6 mois          │ Libellé          Fréq.     Montant  │
│ Loyer         ████████████ 1 050 € │ LOYER AGENCE     mensuelle 1 050,00 │
│ Courses       ███ 240 €            │ FREE MOBILE      mensuelle    19,99 │
│ Restos        ██ 130 €             │ NETFLIX          mensuelle    13,49 │
│ Transport     █ 75 €               │ ⚠ SPOTIFY  absent du dernier mois  │
│ …                                  │                                     │
└────────────────────────────────────┴─────────────────────────────────────┘
```

Tous les chiffres sont des exemples fictifs.

## E2 — Import (US01, US02)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Importer un relevé                                                       │
│                                                                          │
│ Compte   [ Compte courant (Monabanq) ▾ ]                                 │
│ ┌──────────────────────────────────────────────────────────────────────┐ │
│ │        Glissez votre fichier CSV ici, ou  [ Choisir un fichier ]     │ │
│ └──────────────────────────────────────────────────────────────────────┘ │
│                                                      [ Importer ]        │
├──────────────────────────────────────────────────────────────────────────┤
│ Rapport d'import — releve-novembre.csv                                   │
│  58 lignes lues   52 importées   4 doublons ignorés   2 rejetées         │
│  3 opérations dans « Autres »  → [ Voir et corriger ]                    │
│                                                                          │
│  Lignes rejetées                                                         │
│  Ligne 16  « CB PHARMACIE… ;12,abc; »   Montant illisible                │
│  Ligne 17  « CB MONOPRIX… ;10,00;5,00 » Débit et crédit remplis          │
├──────────────────────────────────────────────────────────────────────────┤
│ Imports précédents                                                       │
│  Date        Fichier                 Période             Opérations      │
│  01/12/2026  releve-novembre.csv     01/11 – 30/11/2026  52     [ 🗑 ]   │
│  03/11/2026  releve-octobre.csv      01/10 – 31/10/2026  61     [ 🗑 ]   │
└──────────────────────────────────────────────────────────────────────────┘
```

- Le bouton « Importer » reste grisé tant qu'aucun fichier n'est choisi.
- « Voir et corriger » ouvre E3 filtré sur la catégorie « Autres ».
- La corbeille demande une confirmation : « Supprimer cet import et ses 52 opérations ? »

## E3 — Opérations (US03, US04, US05, US08)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Opérations                                         [ Reclasser (auto) ]  │
│ Mois [ nov. 2026 ▾ ]  Groupe [ Tous ▾ ]  Catégorie [ Toutes ▾ ]  🔍 [        ] │
├────────────┬───────────────────────────────┬────────────┬────────────────┤
│ Date       │ Libellé                       │    Montant │ Catégorie      │
├────────────┼───────────────────────────────┼────────────┼────────────────┤
│ 25/11/2026 │ COTIS CARTE BANCAIRE          │     −3,00  │ [Frais banc. ▾]│
│ 21/11/2026 │ CB BOUTIQUE INCONNUE 21/11    │    −18,00  │ [Autres ▾]  ⊕  │
│ 18/11/2026 │ VIR INST M DUPONT REMBOURSE…  │    +15,00  │ [Échanges ▾]   │
│ 14/11/2026 │ CB LIDL 14/11                 │    −31,08  │ [Courses ▾] ✎  │
│ …          │                               │            │                │
├────────────┴───────────────────────────────┴────────────┴────────────────┤
│                     ‹ Précédent   Page 1 / 3   Suivant ›                  │
└──────────────────────────────────────────────────────────────────────────┘
```

- Changer la valeur de la liste déroulante enregistre tout de suite (US04).
- ✎ indique une catégorie mise à la main (MANUELLE). Au survol : « Mise à la main · [Repasser en auto] ».
- ⊕ « Créer une règle » ouvre le formulaire de E4 prérempli (US05).
- « Reclasser (auto) » affiche ensuite « 12 opérations ont changé de catégorie ».

## E4 — Règles de classement (US06, US07)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Règles de classement                                  [ + Nouvelle règle ]│
│ La première règle qui correspond gagne. Pensez à reclasser après un changement. │
├────┬────────────────────────────────┬─────────┬──────────────┬─────┬──────┤
│ #  │ Motif                          │ Montant │ Catégorie    │ Act.│      │
├────┼────────────────────────────────┼─────────┼──────────────┼─────┼──────┤
│ 1  │ VIR LIVRET A|VIR LDDS          │         │ Livrets      │ ☑   │ ↑↓✎🗑│
│ 2  │ SALAIRE                        │         │ Salaire      │ ☑   │ ↑↓✎🗑│
│ 11 │ PAYPAL                         │  49,90  │ Abonnements  │ ☑   │ ↑↓✎🗑│
│ …  │                                │         │              │     │      │
├────┴────────────────────────────────┴─────────┴──────────────┴─────┴──────┤
│ Tester un libellé                                                        │
│ Libellé [ PRLV SEPA APPLE.COM/BILL      ]  Montant [ 2,99 ]  [ Tester ]  │
│ → Normalisé : PRLV SEPA APPLE COM/BILL                                   │
│ → Règle n° 10 « NETFLIX|SPOTIFY|AMAZON PRIME|APPLE COM » → Abonnements   │
└──────────────────────────────────────────────────────────────────────────┘

Formulaire (fenêtre) :
┌───────────────────────────────────────────┐
│ Nouvelle règle                            │
│ Motif *     [ CB CAFE DU COIN          ]  │
│             expression régulière, ex. A|B │
│ Montant     [          ] (facultatif)     │
│ Catégorie * [ Cafés & snacks ▾ ]          │
│ Priorité    [ à la fin ▾ ]                │
│ ☑ Active                                  │
│               [ Annuler ]  [ Enregistrer ]│
└───────────────────────────────────────────┘
```

- Un motif invalide affiche le message sous le champ, sans fermer la fenêtre (RG21).

## E5 — Paramètres (US09, US10)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ Budget                                                                   │
│ Salaire net de référence  [ 1 800,00 ] €                                 │
│ Besoins [ 50 ] %   Envies [ 20 ] %   Épargne [ 30 ] %     Total : 100 % ✓ │
│ Moyennes calculées sur [ 6 ▾ ] mois complets                             │
│                                                     [ Enregistrer ]      │
├──────────────────────────────────────────────────────────────────────────┤
│ Catégories                                         [ + Nouvelle catégorie ]│
│ Nom                      Groupe        Opérations                        │
│ Salaire                  REVENU        12              ✎ 🗑              │
│ Courses                  BESOIN        148             ✎ 🗑              │
│ Autres (système)         ENVIE         3               —                 │
└──────────────────────────────────────────────────────────────────────────┘
```

- Le total des parts se met à jour pendant la saisie ; « Enregistrer » est grisé s'il ne fait pas 100 %.
- La corbeille d'une catégorie utilisée affiche : « Impossible : 148 opérations et 1 règle utilisent cette catégorie. »

## Graphiques côté React

Le choix de la bibliothèque se fait au développement. Il lui faut des barres groupées, des barres horizontales et un **sankey**. Recharts et Nivo proposent tous les trois ; il est aussi possible de dessiner le sankey à la main en SVG, comme dans le tableau de bord actuel.
