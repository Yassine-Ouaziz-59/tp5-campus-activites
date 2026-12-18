# TP5 - CampusActivités

Application mobile réalisée avec **Expo** et **Expo Router** dans le cadre du TP5 (Développement mobile, IAIL S5).

## Description

CampusActivités permet de consulter le programme des activités du campus (ateliers, conférences, visites, forums) et d'ouvrir le détail d'une activité.

Fonctionnalités principales :
- Navigation par onglets : **Accueil**, **Activités**, **Infos**.
- Statistiques calculées à partir des données locales (nombre d'activités, activités complètes, places restantes).
- Liste des activités avec cartes réutilisables.
- Filtres par paramètres d'URL : `categorie` et `disponibles=1` (séparés ou combinés).
- Détail dynamique par identifiant (`/activites/[id]`) avec gestion du cas introuvable.
- Données locales uniquement (pas d'API, pas de base de données).

## Structure du projet

```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      infos.tsx
      activites/
        _layout.tsx
        index.tsx
        [id].tsx
  components/
    CarteActivite.tsx
  data/
    activites.ts
```

## Lancer le projet

```bash
npm install
npx expo start
```

## Technologies

- Expo
- Expo Router
- React Native
- TypeScript
