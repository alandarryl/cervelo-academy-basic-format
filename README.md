# Cervelo 🧠

Cervelo est une application web éducative conçue pour aider les étudiants à apprendre et progresser à travers des cours interactifs et des quiz adaptatifs. L'application utilise une approche gamifiée pour rendre l'apprentissage plus engageant.

## 🚀 Fonctionnalités

### 📱 Pages principales
- **Onboarding** (3 slides) : Présentation de l'application
- **Connexion/Inscription** : Accès sécurisé avec email
- **Accueil** : Tableau de bord avec cours et analyse IA
- **Résumé de cours** : Contenu éducatif structuré
- **Quiz** : 3 niveaux de difficulté (Facile, Moyen, Difficile)
- **Résultats** : Statistiques détaillées et progression
- **Profil** : Informations utilisateur et achievements

### 🎯 Caractéristiques principales
- **Design responsive** : Compatible mobile, tablette et bureau
- **Interface moderne** : Inspirée des applications mobiles natives
- **Gamification** : Points XP, niveaux, badges et achievements
- **Suivi de progression** : Statistiques détaillées et graphiques
- **Quiz adaptatifs** : Différents niveaux de difficulté
- **Simulation IA** : Zone d'upload de fichiers (simulation)

## 🛠️ Technologies utilisées

- **HTML5** : Structure sémantique et accessible
- **CSS3** : Design moderne avec animations et transitions
- **JavaScript (Vanilla)** : Logique interactive sans framework
- **LocalStorage** : Persistance des données utilisateur

## 📁 Structure du projet

```
cervelo/
├── index.html              # Page d'onboarding
├── login.html              # Page de connexion
├── home.html               # Page d'accueil principale
├── course-summary.html     # Résumé des cours
├── quiz.html               # Page de quiz
├── results.html            # Page des résultats
├── profile.html             # Profil utilisateur
├── css/
│   └── style.css           # Styles complets et responsive
├── js/
│   └── script.js           # Logique JavaScript
├── assets/
│   └── images/             # Images et mascottes
└── README.md               # Documentation
```

## 🎨 Design et UX

### Palette de couleurs
- **Violet** (#8B5CF6) : Couleur principale pour les actions
- **Noir** (#000) : Texte et éléments importants
- **Gris** (#666) : Texte secondaire
- **Blanc** (#fff) : Fond et espaces
- **Vert** (#10b981) : Succès et validation

### Typographie
- Police système moderne : `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto`
- Hiérarchie claire pour une meilleure lisibilité
- Tailles adaptatives pour tous les écrans

### Animations
- Transitions fluides (0.3s ease)
- Micro-interactions sur les boutons
- Animations de chargement et progression

## 🚀 Déploiement sur GitHub Pages

### Prérequis
- Un compte GitHub
- Un dépôt pour le projet

### Étapes de déploiement

1. **Cloner ou créer le dépôt**
   ```bash
   git clone https://github.com/votre-username/cervelo.git
   cd cervelo
   ```

2. **Ajouter les fichiers**
   ```bash
   git add .
   git commit -m "Initial commit - Cervelo app"
   git push origin main
   ```

3. **Activer GitHub Pages**
   - Allez dans les paramètres du dépôt
   - Section "Pages"
   - Source : "Deploy from a branch"
   - Branch : "main"
   - Dossier : "/ (root)"
   - Cliquez sur "Save"

4. **Accéder à l'application**
   - URL : `https://votre-username.github.io/cervelo/`

## 📱 Compatibilité

### Navigateurs supportés
- Chrome (dernière version)
- Firefox (dernière version)
- Safari (dernière version)
- Edge (dernière version)

### Appareils
- **Mobile** : iOS 12+, Android 8+
- **Tablette** : iPad, Android tablets
- **Bureau** : Windows, macOS, Linux

## 🔧 Personnalisation

### Ajouter vos propres images de mascotte
1. Placez vos fichiers PNG dans `assets/images/`
2. Remplacez les placeholders :
   - `brain-boxing.png` : Cerveau boxeur (page de connexion)
   - `brain-learning.png` : Cerveau qui apprend (onboarding)
   - `brain-champion.png` : Cerveau champion (onboarding)
   - `profile-placeholder.png` : Avatar par défaut

### Modifier les couleurs
Éditez les variables CSS dans `css/style.css` :
```css
:root {
    --primary-color: #8B5CF6;
    --secondary-color: #666;
    --success-color: #10b981;
    --warning-color: #f59e0b;
    --error-color: #ef4444;
}
```

### Ajouter des questions de quiz
Modifiez l'objet `sampleQuestions` dans `js/script.js` :
```javascript
const sampleQuestions = {
    easy: [
        {
            question: "Votre question ici",
            options: ["Option A", "Option B", "Option C", "Option D"],
            correct: 0  // Index de la bonne réponse
        }
    ],
    // ... autres niveaux
};
```

## 🎯 Fonctionnalités futures

- [ ] Vraie intégration IA pour l'analyse de fichiers
- [ ] Système de notifications push
- [ ] Mode multijoueur et classements
- [ ] Plus de matières et de cours
- [ ] Mode hors ligne avec Service Worker
- [ ] Authentification avec backend réel
- [ ] Système de commentaires et notes

## 🤝 Contribuer

1. Fork le projet
2. Créer une branche (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -m 'Ajout de nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT - voir le fichier LICENSE pour plus de détails.

## 📞 Contact

Pour toute question ou suggestion :
- Créez une issue sur GitHub
- Contactez le développeur

---

**Cervelo** - Entraîne ton cerveau, deviens un champion! 🧠🏆
