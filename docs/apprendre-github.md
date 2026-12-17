# Apprendre GitHub avec budget-analyzer

Programme pour apprendre GitHub en l'utilisant pour de vrai sur ce projet. Chaque module se fait en une séance (30 min à 1 h), dans une conversation du projet Claude consacrée à GitHub. Claude explique, tu fais, puis vous vérifiez ensemble.

Coche une case quand l'étape est acquise : tu sais la refaire seul, sans aide.

## De GitLab à GitHub

| GitLab (au travail) | GitHub (ici) |
|---|---|
| Merge request (MR) | Pull request (PR) |
| Branche protégée | Ruleset |
| `.gitlab-ci.yml`, pipeline | `.github/workflows/`, GitHub Actions |
| Issue board | Projects |
| `glab` | `gh` |

## Module 0 — Préparer le poste
- [ ] Git installé et configuré (`git config --global user.name`, `user.email`, éditeur par défaut)
- [ ] `gh` connecté à son compte (`gh auth status`)
- [ ] Comprendre la différence entre Git (l'outil, en local) et GitHub (le serveur et son site)

## Module 1 — Les bases de Git en local
- [ ] `status`, `add`, `commit`, `log`, `diff` : à quoi sert chacun
- [ ] Les trois zones : répertoire de travail, index (staging), historique
- [ ] Écrire un bon message de commit selon la convention du projet (voir `CLAUDE.md`)
- [ ] Le `.gitignore` : `target/`, `node_modules/`, `.env`, `.idea/`, `*.csv`, et pourquoi
- **Exercice** : sur une branche `docs/essai`, modifier une ligne du `README.md`, lire le `diff`, commiter

## Module 2 — Se repérer sur GitHub
- [ ] Le dépôt distant : `git remote -v`, `fetch`, `pull`, `push`
- [ ] Se repérer dans l'interface : fichiers, commits, branches, rendu des `.md` et des schémas Mermaid
- [ ] Public ou privé : ce que ça change ici (tout le monde peut lire le code et son historique)
- **Exercice** : retrouver le diagramme de cas d'utilisation affiché dans `04-cas-d-utilisation.md`

## Module 3 — Protéger `main` et régler les pull requests
- [ ] Ruleset : personne ne pousse directement sur `main` (voir `.github/ruleset-main.json`)
- [ ] Le hook `.githooks/pre-push` et son activation après un clone (`git config core.hooksPath .githooks`)
- [ ] Réglages des pull requests : « Squash and merge », suppression de la branche après fusion
- [ ] Comprendre pourquoi on travaille ainsi même seul : l'historique reste propre et chaque changement est relu
- **Exercice** : essayer un push direct sur `main` et lire le refus

## Module 4 — Organiser le travail : issues, labels, jalons, tableau
- [ ] Une issue par user story (US01 à US15), avec ses critères d'acceptation en liste à cocher
- [ ] Labels : priorité (Must, Should, Could) et type (back, front, doc)
- [ ] Un jalon (milestone) « V1 »
- [ ] Un tableau GitHub Projects : colonnes À faire, En cours, Fait
- **Exercice** : créer les issues US10 et US09, les premières à développer

## Module 5 — Le cycle complet d'une user story
- [ ] Créer une branche depuis une issue (`feat/us10-parametres-budget`)
- [ ] Commits réguliers, puis `git push`
- [ ] Ouvrir une pull request en brouillon (Draft) et la lier à l'issue (`Closes #12` dans la description)
- [ ] Faire relire la PR (Claude relit le diff et commente)
- [ ] Fusionner, vérifier que l'issue s'est fermée toute seule
- [ ] Nettoyer en local : `git switch main`, `git pull`, supprimer la branche
- **Exercice** : faire tout le cycle sur la première vraie US du projet

## Module 6 — Se sortir des situations courantes
- [ ] Résoudre un conflit de fusion
- [ ] Mettre sa branche à jour avec `main` : merge ou rebase, et quand choisir l'un ou l'autre
- [ ] Corriger le dernier commit (`--amend`) avant de pousser
- [ ] Annuler proprement un commit déjà poussé (`git revert`)
- [ ] Mettre de côté un travail en cours (`git stash`)
- [ ] Savoir pourquoi `push --force` et `reset --hard` sont dangereux, et comment s'en passer
- **Exercice** : provoquer volontairement un conflit sur deux branches et le résoudre

## Module 7 — L'intégration continue (GitHub Actions)
- [ ] Lire `.github/workflows/ci.yml` : déclencheurs, jobs, étapes, service PostgreSQL
- [ ] Comprendre pourquoi un seul job `CI` résume le résultat
- [ ] Voir comment le ruleset bloque la fusion d'une PR si `CI` échoue
- [ ] Lire les logs d'un job en échec
- **Exercice** : casser volontairement un test, voir la CI rouge, corriger, la voir passer au vert

## Module 8 — Aller plus loin
- [ ] Modèles d'issue et de pull request (`.github/ISSUE_TEMPLATE/`, `.github/pull_request_template.md`)
- [ ] Tags et releases : `v0.1.0` à la fin de la V1
- [ ] L'outil en ligne de commande `gh` (créer une PR ou lister les issues sans le navigateur)
- [ ] Faire le lien avec les conventions GitLab de l'équipe au travail : ce qui est pareil, ce qui diffère

---

## Pour lancer la première séance

Message à envoyer dans une nouvelle conversation du projet Claude :

> On commence l'apprentissage de GitHub avec le programme `docs/apprendre-github.md`. Je suis au module 0. Je suis sur Windows 11 avec IntelliJ (et Fedora en double démarrage). Fais-moi faire étape par étape, et vérifie avec moi avant de passer à la suite.
