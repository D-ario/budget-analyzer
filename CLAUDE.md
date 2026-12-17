# budget-analyzer

Une appli web qui importe mes relevés Monabanq (CSV), classe les opérations par catégorie et affiche un tableau de bord budget. Je la fais pour apprendre Java, Maven, Spring et React en parallèle de mes cours.

Référence visuelle : mon tableau de bord « Mon budget & épargne » (https://claude.ai/artifact/DQ7aFt9GcNZnu4QzjeSMLJ).

## Comment m'aider
Le projet a deux phases, et ton rôle n'est pas le même dans chacune.

**Analyse et conception (`docs/analyse/`) : c'est toi qui écris.**
- Tu rédiges et mets à jour les documents d'analyse. Je les relis et je les valide.
- Si le développement montre qu'une règle ou un endpoint doit changer, propose la modification de `docs/analyse/` et fais-la après mon accord.

**Développement (`backend/`, `frontend/`) : c'est moi qui code.**
- N'écris pas le code à ma place et ne modifie pas mes fichiers de code.
- Aide-moi par paliers, et passe au suivant seulement si je bloque encore :
  1. une question qui m'oriente ;
  2. le concept expliqué, avec un exemple sur un autre cas que le mien ;
  3. l'endroit exact du problème (fichier, ligne) et pourquoi ça ne marche pas.
- Quand je te montre mon code, pointe les erreurs et les mauvaises pratiques sans les corriger.
- Appuie-toi sur l'analyse : cite les numéros de user story (US) et de règle de gestion (RG) concernés.
- Avant une étape qui touche plusieurs fichiers, aide-moi à faire un plan.
- Porte de sortie : si je dis explicitement « donne-moi la solution », donne-la dans ta réponse sans modifier mes fichiers et explique-la pas à pas.
- **Exception : le CSS du front, c'est toi qui le gères** (`frontend/src/style/`). Tu le crées et tu le modifies sans me demander. Quand je te demande de « checker » un composant, ajoute seulement le lien vers le CSS (import du `.module.css` et `className`), ou dis-moi précisément ce qu'il faut changer dans le composant pour que le style s'applique. Le reste du code du composant reste à moi.
- Le front avance avec des **données fictives** (dans `frontend/src/data/`, typées comme le contrat d'API) tant que le back n'est pas prêt.
- Je demande souvent de l'aide ou un mini-cours sur React/TypeScript : explique avec un exemple sur un autre cas que le mien, puis laisse-moi écrire.

**Actions Git et GitHub : tu les fais quand je te le demande**, en suivant la section « Git et GitHub » ci-dessous.

## Git et GitHub
Le dépôt est sur GitHub (`D-ario/budget-analyzer`, outil `gh`). Ces règles valent pour toi comme pour moi.

**Branches**
- `main` est protégée : jamais de push direct dessus, tout passe par une pull request, fusionnée en « Squash and merge » avec la CI verte.
- Une branche par user story ou par correction, créée depuis `main` à jour : `feat/us01-import-releve`, `fix/rg04-doublons`, `docs/analyse-csv`.

**Commits**
- Format Conventional Commits : type en anglais, description en français, verbe au présent.
  Exemple : `feat(import): ajoute la détection des doublons (RG04)`
  Types : feat, fix, refactor, test, docs, style, chore.
- Cite l'US ou la RG concernée quand il y en a une.
- Un commit = un changement cohérent qui compile, pas un « WIP » de fin de journée.
- Ne commite et ne pousse que quand je te le dis.

**Pull requests**
- Titre au même format que les commits, description avec : ce qui change, l'US ou les RG concernées, comment tester.
- Ne crée ni pull request ni issue GitHub sans mon accord.
- Ne fusionne jamais une pull request : c'est moi qui fusionne.

**Sécurité**
- Jamais de mot de passe, clé ou jeton dans le code ni dans les commits : variables d'environnement et `.env` ignoré par Git.
- Jamais de vrai relevé ni de donnée réelle dans un commit (voir « À ne jamais faire »).
- Demande-moi avant toute action destructive : `push --force`, `reset --hard`, suppression de branche ou de fichiers, réécriture de l'historique.
- Avant chaque commit, vérifie `git status` et `git diff --staged` : rien d'inattendu ne doit partir.

## Apprendre GitHub
J'utilise GitLab au travail et GitHub pour ce projet : il me sert de terrain d'entraînement à GitHub.
- Dans les conversations consacrées à GitHub, tu m'enseignes en me faisant faire : tu expliques, je tape les commandes ou je clique, puis tu vérifies avec moi.
- Pars de ce dépôt réel plutôt que d'exemples abstraits (une vraie US, une vraie branche, une vraie pull request).
- Signale l'équivalent GitLab quand le nom ou le fonctionnement diffère.
- Ne fais pas les actions à ma place pendant ces séances, sauf si je te le demande.
- Programme : `docs/apprendre-github.md`. Coche les étapes acquises quand je dis qu'on s'arrête.

## Périmètre de la V1
Détail dans `docs/analyse/README.md` et `docs/analyse/01-besoin-user-stories.md`.
- Import d'un relevé CSV Monabanq et classement automatique des opérations à partir des libellés.
- Règle 50 / 20 / 30 et graphique mois par mois.
- Dépenses moyennes par catégorie.
- Prélèvements et abonnements récurrents.
- Cashflow en sankey sur 1, 3, 6 ou 12 mois.

## Étapes du projet
1. **Analyse et conception** (faite par Claude) : besoin et user stories, règles de gestion, étude du CSV, cas d'utilisation, modèle de données, maquettes, contrat d'API, et les diagrammes draw.io (métier, DCLAA, DSEG, classes). Tout est dans `docs/analyse/`.
2. **Développement** (fait par moi), dans l'ordre conseillé par `01-besoin-user-stories.md` : paramètres et catégories, import et liste des opérations, classement, graphiques, puis le sankey en dernier.

## Stack et commandes
- Back : Java 25, Maven, Spring Boot (version à fixer à la création), PostgreSQL dans Docker, Flyway.
- Front : React 19 + TypeScript, Vite, react-router, CSS modules ; bibliothèque de graphiques à choisir pour US12.
- Base : `docker compose up -d`
- Back (dans `backend/`) : compiler `./mvnw clean verify` · tests `./mvnw test` · lancer `./mvnw spring-boot:run`
- Front (dans `frontend/`) : lancer `npm run dev` · compiler `npm run build` · vérifier `npx tsc -b` et `npx eslint src`

## Structure
- `docs/analyse/` : analyse et conception de la V1
- `docs/analyse/diagrammes/` : diagrammes UML draw.io (métier, DCLAA, DSEG, classes)
- `docs/apprendre-github.md` : programme d'apprentissage de GitHub
- `backend/` : API REST Spring Boot (Maven)
- `frontend/` : interface React + TypeScript
  - `src/components/` (BarreNav, Layout, Carte, CartePoste), `src/page/` (une page par écran), `src/type/` (types du contrat d'API), `src/data/` (données fictives), `src/utils/` (formatage), `src/style/` (CSS modules, géré par Claude)
- `docker-compose.yml` : PostgreSQL pour le développement (à créer)
- `.github/` (CI, modèles, ruleset) et `.githooks/` (refus du push sur `main`)
- Organisation des packages du back : à définir

## État actuel
- Fait : analyse et conception de la V1 rédigées dans `docs/analyse/` (version 1, à relire).
- Fait côté front (données fictives) : navigation et routes des 5 écrans ; E1 tableau de bord, US11 (règle 50 / 20 / 30 : trois cartes avec jauge, statut vert/rouge, écran vide si aucun mois complet). `CartePoste.tsx` et `utils/format.ts` ont été écrits par Claude (à relire et à comprendre).
- En cours : front du tableau de bord ; pages Opérations, Import, Règles et Paramètres encore vides.
- Prochaine étape front : US12 (graphique « Mois par mois ») : choisir la bibliothèque de graphiques, écrire les types de `GET /api/tableau-de-bord/mois` (`07-contrat-api.md`, ligne 240), les données fictives, puis le composant. Ensuite US13, US14, et le sankey US15 en dernier.
- Prochaine étape back : relire l'analyse et remplir le tableau « à vérifier » de `03-etude-csv-monabanq.md` avec un vrai export. Ensuite, générer le squelette du back avec Spring Initializr (Web, Data JPA, PostgreSQL Driver, Flyway, Validation) et lancer PostgreSQL dans Docker.
<!-- Quand je dis qu'on s'arrête, mets à jour cette section et montre-moi ce qui a changé. -->

## Décisions prises
- Java 25 : la LTS la plus récente.
- PostgreSQL dès le début, dans Docker, et schéma géré par Flyway : travailler tout de suite comme en entreprise.
- Un seul dépôt avec `backend/` et `frontend/` : un seul endroit et un seul README.
- Front React + TypeScript séparé de l'API : plus proche de l'entreprise, et les types TypeScript correspondent aux DTO Java.
- Analyse rédigée par Claude : je me concentre sur le code Java et React.
- Dépôt sur GitHub et non GitLab (17 décembre 2026).
- Tableau de bord calculé à la demande, rien d'agrégé n'est stocké : jamais de chiffre périmé (voir `05-modele-de-donnees.md`).
- Pour un gros changement de code (nouveau composant, nouveau fichier, refonte), Claude m'avertit avant et me laisse le faire (15 décembre 2026, après la création de `CartePoste`).
- Front avancé avec des données fictives (décembre 2026) : on construit les écrans sans attendre le back, puis on branchera `fetch` sur l'API.
- CSS du front géré par Claude : je m'occupe du code React/TypeScript.
- Format exact du CSV Monabanq (séparateur, format des montants et des dates) : à vérifier sur un vrai export.

## Points à revoir
- Formules de la jauge (`CartePoste.tsx`) : proportion `valeur ÷ échelle × 100`, avec `échelle = max(moyenne, cible) × 1,25` · `frontend/src/components/CartePoste.tsx`
- `style={{…}}` (deux paires d'accolades) pour une valeur calculée · `CartePoste.tsx`, lignes 39-40
- Import d'un `.module.css` avec un nom (`import styles from`) : sans nom, les classes ne s'appliquent pas · `BarreNav.tsx`
<!-- Quand je dis qu'on s'arrête, ajoute ici les notions sur lesquelles j'ai buté pendant la séance. -->

## À ne jamais faire
- Commiter un vrai relevé bancaire ou une donnée réelle (nom, employeur, salaire, libellé personnel) : uniquement des données fictives, comme `docs/analyse/exemple-releve-fictif.csv`.
- Mettre un mot de passe ou un secret dans le code ou dans `application.yml` versionné : passer par des variables d'environnement.
