# Zero Net MonCash Calculator

![Logo](https://i.ibb.co/7jZ6C0R/zero-net-logo-circle.png)

Un calculateur de frais simple, rapide et fonctionnant hors ligne pour les retraits MonCash en Haïti. Cette application aide les utilisateurs à déterminer le montant exact à recevoir après les frais, en particulier lorsqu'ils essaient de retirer l'intégralité de leur solde.

## ✨ Fonctionnalités

- **Calcul Standard :** Calculez les frais pour un montant de retrait spécifique.
- **Fonctionnalité "Tout Retirer" :** Calculez le montant maximum que vous pouvez retirer pour laisser votre compte à zéro.
- **Hors Ligne d'Abord :** Entièrement fonctionnel sans connexion Internet grâce aux technologies PWA.
- **Historique des Calculs :** Conserve un journal de vos calculs récents.
- **Interface Simple et Épurée :** Interface facile à utiliser avec prise en charge du mode sombre.
- **Multiplateforme :** Fonctionne sur le web et peut être packagé en tant qu'application native pour Android/iOS.

## 🚀 Démarrage (Web)

Ce projet est une application web statique ne nécessitant aucune étape de compilation.

1. Clonez le dépôt :
   ```bash
   git clone <repository-url>
   ```
2. Accédez au répertoire du projet :
   ```bash
   cd <project-directory>
   ```
3. Servez le fichier `index.html` à l'aide d'un serveur web local. Une façon simple de le faire est avec l'extension `Live Server` de VS Code ou en exécutant un simple serveur Python :
   ```bash
   python -m http.server
   ```
4. Ouvrez votre navigateur et accédez à l'adresse du serveur local (par ex., `http://localhost:8000`).

## 📱 Création pour Android (APK) avec Capacitor

Pour packager cette application web en tant qu'application Android native, vous aurez besoin de [Node.js](https://nodejs.org/) et [Android Studio](https://developer.android.com/studio) installés.

1. **Installer Capacitor CLI :**
   ```bash
   npm install -g @capacitor/cli
   ```

2. **Ajouter la Plateforme Android :**
   À la racine de votre projet, exécutez :
   ```bash
   npx cap add android
   ```
   Cela créera un répertoire `android` contenant un projet Android natif.

3. **Préparer les Fichiers Web :**
   Capacitor a besoin que tous les fichiers web se trouvent dans le `webDir` spécifié dans `capacitor.config.json` (actuellement `"dist"`).
   
   - Créez un dossier `dist` à la racine du projet s'il n'existe pas.
   - Copiez **tous** les fichiers et dossiers du projet (`index.html`, `sw.js`, `manifest.json`, `App.tsx`, `components/`, `services/`, etc.) dans le dossier `dist`.

4. **Synchroniser les Fichiers Web avec le Projet Natif :**
   ```bash
   npx cap sync android
   ```
   Cette commande copie vos fichiers web du dossier `dist` dans le projet natif Android.

5. **Ouvrir dans Android Studio :**
   ```bash
   npx cap open android
   ```
   Cela ouvrira le projet natif dans Android Studio.

6. **Compiler l'APK :**
   - Dans Android Studio, attendez la synchronisation de Gradle.
   - Vous devrez peut-être configurer les icônes de l'application et une image pour l'écran de démarrage natif. Consultez la [documentation de Capacitor](https://capacitorjs.com/docs/guides/splash-screens-and-icons) pour plus de détails.
   - Utilisez le menu `Build > Build Bundle(s) / APK(s) > Build APK(s)` pour générer le fichier APK.

---
*Ce projet a été créé pour fournir un outil utile à la communauté haïtienne.*
