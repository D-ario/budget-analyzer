# 1. Besoin et user stories

## Le besoin

Aujourd'hui, suivre son budget à partir des relevés bancaires demande de recopier et de classer les opérations à la main chaque mois. L'appli doit faire ce travail : on lui donne le relevé CSV, elle range chaque opération dans une catégorie et montre si le budget respecte la règle 50 / 20 / 30 (50 % du salaire pour les besoins, 20 % pour les envies, 30 % pour l'épargne).

**Utilisateur** : une seule personne, qui utilise l'appli sur son ordinateur. Pas de connexion en V1.

**Objectifs mesurables de la V1**
- Importer un relevé d'un mois prend moins d'une minute, sans retouche du fichier.
- Au moins 90 % des opérations sont classées automatiquement après quelques semaines de règles.
- Le tableau de bord se recalcule seul après chaque import ou correction.

## Priorités

On utilise la méthode **MoSCoW** :
- **Must** : indispensable à la V1 ;
- **Should** : important, à faire dans la V1 si possible ;
- **Could** : bonus si le temps le permet.

## User stories

Format : *En tant qu'utilisateur, je veux… afin de…* Les critères d'acceptation disent quand la story est terminée, et chacun peut devenir un test.

### Import

**US01 — Importer un relevé** · Must · RG01 à RG05, RG09
> Je veux envoyer un fichier CSV de ma banque afin que ses opérations soient enregistrées et classées.
- Je choisis un fichier et le compte concerné, puis je lance l'import.
- Si le fichier n'a pas le format attendu, rien n'est importé et un message dit pourquoi.
- Sinon, je vois un rapport : lignes lues, opérations importées, doublons ignorés, lignes rejetées (avec numéro de ligne et raison), opérations tombées dans « Autres ».
- Réimporter le même fichier n'ajoute aucune opération (tout part en doublons).
- Deux relevés qui se chevauchent n'ajoutent pas deux fois les mêmes opérations.

**US02 — Annuler un import** · Should · RG20
> Je veux supprimer un import raté afin de repartir proprement.
- La liste des imports montre pour chacun : date, fichier, période couverte, nombre d'opérations.
- Après confirmation, l'import et toutes ses opérations sont supprimés.

### Opérations et classement

**US03 — Consulter les opérations** · Must
> Je veux voir la liste de mes opérations afin de vérifier ce qui a été importé.
- La liste est triée de la plus récente à la plus ancienne et paginée.
- Je peux filtrer par mois, par catégorie, par groupe, et chercher un texte dans le libellé.
- Chaque ligne montre la date, le libellé, le montant (sorties en négatif), la catégorie et si elle a été mise à la main.

**US04 — Corriger la catégorie d'une opération** · Must · RG10
> Je veux changer la catégorie d'une opération mal classée afin que mon budget soit juste.
- Je choisis une autre catégorie dans la liste ; la modification est enregistrée tout de suite.
- L'opération est marquée « manuelle » et ne sera plus jamais reclassée automatiquement.
- Le tableau de bord tient compte de la correction.

**US05 — Créer une règle depuis une opération** · Could · RG08
> Je veux transformer une correction en règle afin de ne pas refaire la même correction le mois prochain.
- Depuis une opération, un bouton ouvre le formulaire de règle prérempli (motif = libellé normalisé, catégorie = celle de l'opération).
- Je peux raccourcir le motif avant d'enregistrer.

**US06 — Gérer les règles de classement** · Must · RG08, RG21
> Je veux créer, modifier, supprimer et réordonner mes règles afin de contrôler le classement automatique.
- La liste montre les règles dans leur ordre de priorité, avec motif, montant éventuel, catégorie et état (active ou non).
- Un motif qui n'est pas une expression régulière valide est refusé avec un message clair.
- Je peux monter ou descendre une règle dans la liste.

**US07 — Tester un libellé** · Should · RG03, RG08
> Je veux taper un libellé et un montant pour voir quelle règle s'applique afin de mettre au point mes règles.
- Le résultat montre le libellé normalisé, la règle trouvée (ou aucune) et la catégorie obtenue.

**US08 — Reclasser les opérations** · Must · RG11
> Je veux relancer le classement après avoir changé mes règles afin que les anciennes opérations en profitent.
- Seules les opérations classées automatiquement sont reclassées.
- Un message dit combien d'opérations ont changé de catégorie.

**US09 — Gérer les catégories** · Should · RG06, RG07, RG20
> Je veux ajouter, renommer ou supprimer une catégorie et choisir son groupe afin d'adapter le classement à ma vie.
- Le nom d'une catégorie est unique.
- Une catégorie utilisée par une opération ou une règle ne peut pas être supprimée : un message l'explique.
- La catégorie « Autres » ne peut être ni supprimée ni changée de groupe.

### Paramètres

**US10 — Paramétrer le budget** · Must · RG14
> Je veux saisir mon salaire net et les parts de la règle afin que les cibles correspondent à ma situation.
- Les trois parts doivent faire 100 % ; sinon l'enregistrement est refusé.
- Le salaire doit être positif.
- Je peux choisir sur combien de mois complets les moyennes sont calculées (6 par défaut).

### Tableau de bord

**US11 — Voir la règle 50 / 20 / 30** · Must · RG15
> Je veux voir mes besoins, envies et épargne moyens face à leurs cibles afin de savoir si je tiens mon budget.
- Trois cartes : moyenne par mois, part du salaire, cible en euros, écart, et un indicateur « dans les clous » ou non.
- Le nombre de mois utilisés est affiché.

**US12 — Voir le budget mois par mois** · Must · RG12, RG13
> Je veux voir chaque mois mes besoins, envies et épargne nette afin de repérer les mois qui dérapent.
- Un graphique en barres groupées, un groupe de barres par mois, sur les 12 derniers mois.
- Le mois incomplet est affiché à part (plus pâle) et signalé.
- Le détail d'un mois (revenus compris) s'affiche au survol.

**US13 — Voir les dépenses par catégorie** · Must · RG16
> Je veux voir combien je dépense en moyenne par catégorie afin de savoir où agir.
- Barres horizontales triées de la plus grosse à la plus petite, couleur selon le groupe (besoin ou envie).

**US14 — Voir les prélèvements récurrents** · Should · RG17
> Je veux la liste de ce qui revient chaque mois afin de faire le tri dans mes abonnements.
- Tableau : libellé, montant, fréquence, catégorie, date du dernier prélèvement.
- Un prélèvement habituel absent du dernier mois complet est signalé.

**US15 — Voir le cashflow** · Should · RG18
> Je veux voir d'où vient l'argent et où il part sur une période afin de comprendre mes flux.
- Un diagramme sankey : entrées à gauche, sorties à droite.
- Je choisis la période (1, 3, 6 ou 12 derniers mois complets) et la vue (par catégorie ou par groupe).
- Sous le graphique : revenus, dépenses, épargne nette (et sa part des revenus), variation du compte courant.

## Ordre de réalisation conseillé

1. US10, US09 (paramètres et catégories : petites, utiles pour apprendre le CRUD).
2. US01, US03 (import et liste : le cœur de l'appli).
3. US06, US04, US08, US07 (classement).
4. US12, US11, US13 (premiers graphiques).
5. US14, US02, US05.
6. US15 (le sankey, le plus difficile, en dernier).
