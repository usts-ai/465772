# NEW HOPE - Plateforme de Tirage au Sort Moderne

## Description

NEW HOPE est une dmo d'application React TypeScript moderne prsentant une plateforme de tirage au sort interactive. L'application offre une exprience utilisateur poustouflante avec des animations fluides, un design responsive et des effets visuels modernes inspirs des sites prim s.

## Fonctionnalits

- **Design Moderne** : Interface inspir e des sites prim s avec effets "wow"
- **Responsive** : Parfaitement adapt  aux mobiles, tablettes et desktop
- **Animations Fluides** : Utilisation de Framer Motion pour des transitions poustouflantes
- **Effets Visuels** : Parallax, d grad s, animations de hover et transitions
- **Pr sentation Produits** : Section coffrets avec cards interactives
- **Statistiques Anim es** : Compteurs et indicateurs dynamiques
- **Navigation Fluide** : Menu responsive avec animations

## Structure du projet

src/
components/     # Composants r utilisables
pages/          # Pages de l'application
    Homepage.tsx # Page principale avec toutes les sections
data/           # Donn es mock es et constantes

## Sections de la Homepage

1. **Header Dynamique** - Navigation responsive avec animations
2. **Section Hero** - Introduction avec parallax et effets visuels
3. **Pr sentation** - Description du projet NEW HOPE
4. **Coffrets** - 3 types de coffrets avec animations de hover
5. **Comment a marche** - Processus en 3 tapes avec animations
6. **Statistiques** - Chiffres cl s avec animations d'apparition
7. **Footer Interactif** - Links et newsletter avec micro-interactions

## Palette de Couleurs

**E-commerce Premium** :
- `#E60023` (Rouge principal)
- `#FF6F00` (Orange accent)
- `#4CAF50` (Vert validation)
- `#000000` / `#FFFFFF` (Contrastes)
- D grad s : `from-red-500 to-orange-500`

## Scripts disponibles

### `npm start`
Lance l'application en mode d veloppement avec fermeture automatique apr s 30 secondes.

### `npm run start:no-browser`
Lance l'application en mode d veloppement sans ouvrir le navigateur automatiquement.

### `npm run build`
Construit l'application pour la production dans le dossier `build`.

### `npm test`
Lance les tests en mode interactif.

## Technologies utilis es

- **React 19.1.0** avec TypeScript
- **Tailwind CSS** (via CDN) pour le styling
- **Framer Motion** pour les animations avanc es
- **React Scripts 5.0.1** pour la configuration
- **Images Unsplash** libres de droits

## Installation

```bash
# Installer les d pendances
npm install

# Installer Framer Motion (d j  install )
npm install framer-motion

# Lancer l'application
npm run start:no-browser
```

## Configuration Tailwind CSS

Tailwind CSS est configur  via CDN dans le fichier `public/index.html` :
```html
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
```

## 🚀 Déploiement

Pour déployer l'application :

```bash
# Construire pour la production
npm run build

# Servir les fichiers statiques
npx serve -s build -l 3002
```

L'application sera accessible sur `http://localhost:3002`

## 📱 Responsive Design

L'application est entièrement responsive avec :
- **Mobile First** : Design optimisé pour les petits écrans
- **Breakpoints Tailwind** : `sm:`, `md:`, `lg:`, `xl:`
- **Menu Mobile** : Navigation adaptée avec animations
- **Images Optimisées** : Tailles adaptées selon l'écran
- **Typography Responsive** : Tailles de texte fluides

## 🎬 Animations Incluses

- Animations d'entrée avec `framer-motion`
- Effets de parallax sur la section hero
- Transitions de hover sur les cards
- Animations de scroll avec `whileInView`
- Menu mobile avec animations d'ouverture/fermeture
- Compteurs animés pour les statistiques
- Effets de float pour les éléments décoratifs

## 🖼️ Images Utilisées

Toutes les images proviennent d'**Unsplash** et sont libres de droits :
- Images de coffrets et cadeaux
- Photos d'équipe et professionnelles
- Visuels adaptés au secteur e-commerce

## 🌍 Environnement

- **Node.js** version 16+
- **Navigateurs modernes** (Chrome, Firefox, Safari, Edge)
- **Support mobile** complet iOS/Android

## 🎨 Effet "Wow" Garanti

Cette démo présente :
- Transitions fluides et modernes
- Effets visuels captivants
- Interface immersive et engageante
- Performance optimisée
- Code propre et maintenable

---

**🚀 Prêt à l'emploi !** L'application est entièrement fonctionnelle et peut être déployée immédiatement en production.
