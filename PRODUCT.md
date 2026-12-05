# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Marchands Shopify (produit SaaS public, inscription ouverte), pas forcément comptables. Ils suivent la santé financière de leur(s) boutique(s) et tiennent leur compta courante : usage desktop principal, mobile en consultation. Les deux usages, consulter les chiffres et saisir/rapprocher des données, sont fréquents à parts égales.

## Product Purpose
Donner aux propriétaires de boutiques Shopify une vue comptable claire : statistiques du trimestre en cours et historique par trimestre, revenus par produit, trésorerie et montant investissable, avec la saisie des achats, commandes, transactions bancaires, caisse, redevances et impôts. Succès : comprendre en quelques secondes où en est la boutique, et tenir la compta sans friction.

## Operating Context
- Connexion d'une boutique via l'installation Shopify (OAuth), puis synchronisation des données.
- Un compte peut avoir plusieurs boutiques ; toute l'app est ensuite scopée par boutique (`/store/:id`).
- Backend REST séparé : shopify-accountancy-api.

## Capabilities and Constraints
- Frontend existant : Vite 8, React 19, TypeScript, MUI v9, React Router v7, i18next, MUI X Charts / Date Pickers, tests Vitest (seuil 80 %), CI lint/test/build, déploiement Vercel.
- Trois langues obligatoires : fr_FR (fallback), en_US, en_GB.
- Routes et contenus à conserver : accueil (liste des boutiques), login/register, install et callback Shopify, puis par boutique : stats (trimestre actuel, évolution par trimestre, produits) et config (produits, achats, commandes, transactions bancaires, caisse, redevances, impôts).
- Le choix de la stack de refonte est délégué (MUI conservé ou non à la discrétion de la refonte).
- Pas de contenu marketing ni de preuves sociales existants : ne rien inventer.

## Brand Commitments
Nom : « Shopify Accountancy ». Aucun logo ni identité visuelle imposés. Couleur primaire actuelle (#5C6BC0) à titre d'incumbent, pas d'engagement.

## Product Principles
- Les chiffres d'abord : l'information clé est lisible avant toute décoration.
- Même architecture d'information, navigation repensée : on retrouve les choses au même endroit logique.
- La saisie est aussi importante que la consultation : tableaux et formulaires efficaces.
- Multilingue et multi-boutiques par nature.
- Confiance : un outil de compta doit paraître précis et fiable.

## Accessibility & Inclusion
Standard WCAG AA visé par défaut ; trois langues dont formats de nombres/dates localisés.
