# Apprendre GitLab avec budget-analyzer

Programme pour apprendre GitLab en l'utilisant pour de vrai sur ce projet. Chaque module se fait en une séance (30 min à 1 h), dans une conversation du projet Claude consacrée à GitLab. Claude explique, tu fais, puis vous vérifiez ensemble.

Coche une case quand l'étape est acquise : tu sais la refaire seul, sans aide.

## Module 0 — Préparer le poste
- [ ] Git installé et configuré (`git config --global user.name`, `user.email`, éditeur par défaut)
- [ ] Compte GitLab créé
- [ ] Clé SSH générée et ajoutée à GitLab, connexion testée (`ssh -T git@gitlab.com`)
- [ ] Comprendre la différence entre Git (l'outil, en local) et GitLab (le serveur et son site)

## Module 1 — Les bases de Git en local
- [ ] `git init`, `status`, `add`, `commit`, `log`, `diff` : à quoi sert chacun
- [ ] Les trois zones : répertoire de travail, index (staging), historique
- [ ] Écrire un bon message de commit selon la convention du projet (voir `CLAUDE.md`)
- [ ] Le `.gitignore` : `target/`, `node_modules/`, `.env`, `.idea/`, et pourquoi
- **Exercice** : initialiser le dépôt avec le contenu du zip (`CLAUDE.md`, `docs/`), premier commit `docs: ajoute l'analyse de la V1`

## Module 2 — Mettre le projet sur GitLab
- [ ] Créer un projet vide sur GitLab, choisir sa visibilité (privé pour commencer)
- [ ] Relier le dépôt local (`git remote add origin`) et pousser (`git push -u origin main`)
- [ ] Se repérer dans l'interface : fichiers, commits, branches, rendu des `.md` et des schémas Mermaid
- **Exercice** : pousser le dépôt et retrouver le diagramme de cas d'utilisation affiché dans `04-cas-d-utilisation.md`

## Module 3 — Protéger `main` et régler les merge requests
- [ ] Branche protégée : personne ne pousse directement sur `main`
- [ ] Réglages des merge requests : méthode de fusion, suppression de la branche source après fusion
- [ ] Comprendre pourquoi on travaille ainsi même seul : l'historique reste propre et chaque changement est relu
- **Exercice** : essayer un push direct sur `main` et lire le refus

## Module 4 — Organiser le travail : issues, labels, jalons, tableau
- [ ] Une issue par user story (US01 à US15), avec ses critères d'acceptation en liste à cocher
- [ ] Labels : priorité (Must, Should, Could) et type (back, front, doc)
- [ ] Un jalon (milestone) « V1 »
- [ ] Le tableau (issue board) : colonnes À faire, En cours, Fait
- **Exercice** : créer les issues US10 et US09, les premières à développer

## Module 5 — Le cycle complet d'une user story
- [ ] Créer une branche depuis une issue (`feat/us10-parametres-budget`)
- [ ] Commits réguliers, puis `git push`
- [ ] Ouvrir une merge request en brouillon (Draft) et la lier à l'issue (`Closes #12` dans la description)
- [ ] Faire relire la MR (Claude relit le diff et commente)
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

## Module 7 — L'intégration continue (CI)
- [ ] Le fichier `.gitlab-ci.yml` : stages, jobs, image Docker
- [ ] Un pipeline qui lance `./mvnw verify` (compilation et tests du back) à chaque push
- [ ] Ajouter le build et les tests du front
- [ ] Bloquer la fusion d'une MR si le pipeline échoue
- [ ] Lire les logs d'un job en échec
- **Exercice** : casser volontairement un test, voir le pipeline rouge, corriger, le voir passer au vert

## Module 8 — Aller plus loin
- [ ] Modèles d'issue et de merge request (`.gitlab/issue_templates/`, `.gitlab/merge_request_templates/`)
- [ ] Tags et releases : `v0.1.0` à la fin de la V1
- [ ] L'outil en ligne de commande `glab` (créer une MR ou lister les issues sans le navigateur)
- [ ] Faire le lien avec les conventions de l'équipe au travail : ce qui est pareil, ce qui diffère

---

## Pour lancer la première séance

Message à envoyer dans une nouvelle conversation du projet Claude :

> On commence l'apprentissage de GitLab avec le programme `docs/apprendre-gitlab.md`. Je suis au module 0. Je suis sur Windows 11 avec IntelliJ (et Fedora en double démarrage). Fais-moi faire étape par étape, et vérifie avec moi avant de passer à la suite.
