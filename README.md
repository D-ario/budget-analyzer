# budget-analyzer

Appli web qui importe des relevés Monabanq (CSV), classe les opérations par catégorie et affiche un tableau de bord budget (règle 50 / 20 / 30). Projet personnel pour apprendre Java, Spring et React.

Analyse et conception : [`docs/analyse/`](docs/analyse/README.md).

## Lancer le front

```bash
cd frontend
npm ci
npm run dev
```

Il utilise pour l'instant des données fictives. Le back (`backend/`, Spring Boot) n'est qu'un squelette.

## Contribuer

Une fois après le clone : `git config core.hooksPath .githooks`.

Une branche par US ou correction, puis une pull request vers `main`, fusionnée en « Squash and merge » quand la CI est verte.
