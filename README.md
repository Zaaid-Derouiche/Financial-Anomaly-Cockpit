# FLOWS — Mini-écran de consultation des anomalies financières

Exercice technique frontend : interface autonome de consultation et de qualification
d'anomalies financières, réalisée avec **Angular** et **TypeScript**.
Aucun backend, aucune API distante : les données sont chargées depuis un fichier JSON local.

## Prérequis

L'Angular CLI global n'est pas obligatoire : `npx ng ...` fonctionne à la place de `ng ...`.
Pour l'installer : `npm install -g @angular/cli`.

## Installation

Depuis la racine du projet :

```bash
npm install
```

Cette commande installe toutes les dépendances listées dans `package.json`
(le dossier `node_modules` n'est pas fourni dans l'archive).

## Lancement

```bash
ng serve
```

Puis ouvrir http://localhost:4200. Le rechargement est automatique à chaque modification.

Autres commandes utiles :

| Commande                | Rôle                                    |
| ----------------------- | --------------------------------------- |
| `ng serve`              | Serveur de développement                |
| `ng build`              | Build de production (dossier `dist/`)   |
| `ng test --watch=false` | Lance les tests une fois, puis s'arrête |
| `ng test`               | Tests en mode surveillance              |

## Paquets utilisés

Dépendances principales (voir `package.json` pour les versions exactes) :

| Paquet            | Usage                                                          |
| ----------------- | -------------------------------------------------------------- |
| `@angular/*`      | Framework (standalone components, signals, détection zoneless) |
| `primeng`         | Composants UI : tableau, listes déroulantes, dialogue, boutons |
| `primeicons`      | Icônes (`pi pi-...`)                                           |
| `@primeng/themes` | Thème PrimeNG                                                  |
| `tailwindcss`     | Mise en page et styles utilitaires                             |
| `rxjs`            | Utilisé uniquement pour la requête HTTP de chargement du JSON  |

Tests : Vitest, intégré au CLI Angular (`ng test`).

## Fonctionnalités

| Demandé                       | Réalisé                                                                                  |
| ----------------------------- | ---------------------------------------------------------------------------------------- |
| 3 indicateurs calculés        | Total, critiques, montants HT **par devise** (EUR et MAD jamais additionnés)             |
| Tableau des anomalies         | Facture, fournisseur, entité, catégorie, gravité, statut, montant HT ; tri et pagination |
| Filtres combinables           | Gravité, catégorie, statut (combinés en ET)                                              |
| Recherche                     | Par référence de facture ou nom de fournisseur (insensible à la casse et aux accents)    |
| Détail d'une anomalie         | Fenêtre modale ouverte au clic sur une ligne                                             |
| Modification locale du statut | Ouverte / En cours / Résolue, depuis la fenêtre de détail                                |

Un compteur « X anomalies affichées sur Y » et un message d'état vide complètent l'écran.

## Architecture

```
src/
├── app/
│   ├── core/
│   │   ├── models/
│   │   │   └── anomaly.model.ts          # Types, constantes (SEVERITIES, STATUSES, CATEGORIES)
│   │   ├── services/
│   │   │   └── anomaly.service.ts        # État, filtres, KPI, actions (+ spec)
│   │   ├── utils/
│   │   │   └── anomaly-styles.ts         # Couleurs des badges gravité / statut
│   │   └── layout/
│   │       ├── sidebar/                  # Barre latérale fixe (décorative)
│   │       └── header/                   # En-tête
│   ├── features/anomalies/
│   │   ├── components/
│   │   │   ├── anomaly-kpis/             # 3 indicateurs
│   │   │   ├── anomaly-filters/          # Recherche + filtres
│   │   │   ├── anomaly-list/             # Tableau
│   │   │   └── anomaly-detail/           # Modale de détail + changement de statut
│   │   └── pages/
│   │       └── anomaly-dashboard/        # Assemblage de l'écran
│   ├── app.ts
│   └── app.config.ts                     # Providers (HttpClient, PrimeNG, zoneless)
├── public/
│   └── data/02_Dataset_Anomalies.json    # Jeu de données fourni
└── styles.css                            # Tailwind + styles globaux
```

### Flux de données

```
02_Dataset_Anomalies.json
        │  HttpClient (chargement au démarrage)
        ▼
  AnomalyService ── signals privés : anomalies, filtres, id sélectionné
        │  computed : filteredAnomalies, selectedAnomaly, kpis
        ▼
 ┌──────────────┬────────────────┬────────────────┬────────────────┐
 │ anomaly-kpis │ anomaly-filters│  anomaly-list  │ anomaly-detail │
 │  (lecture)   │ (patchFilters) │ (select)       │ (updateStatus) │
 └──────────────┴────────────────┴────────────────┴────────────────┘
```

Les composants ne se parlent pas entre eux : ils lisent et modifient tous l'état via le service.

## Tests

```bash
ng test --watch=false
```

un petit jeu de données de test :

- chargement du jeu de données et gestion d'une erreur de chargement ;
- KPI : total, critiques, montants HT par devise (EUR et MAD jamais additionnés) ;
- combinaison des filtres gravité / catégorie / statut ;
- recherche par référence ou fournisseur (insensible à la casse et aux accents) ;
- réinitialisation des filtres ;
- changement local de statut ;
- anomalie sélectionnée conservée quand un filtre la masque après changement de statut.

## Utilisation d'outils d'IA

J'ai utilisé **Claude (Anthropic)** comme assistant,
