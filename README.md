# 🔐 KRX_404 — Password Checker

> **Teste si ton mot de passe est sécurisé, en direct, sans rien envoyer.**

Un mot de passe faible, c'est la porte d'entrée la plus simple pour un attaquant. Ce projet te dit, en quelques secondes, si ton mot de passe tient la route — et comment le rendre plus fort.

**Par KRX_404** — *Dans l'ombre, je construis ma force. Le sommet, rien de moins.*

---

## 🎯 C'est quoi ?

Une page web simple qui analyse ton mot de passe **dans ton navigateur** et te donne :

- Un **score /100**, en direct pendant que tu tapes
- Une **barre rouge → verte** : faible, moyen, fort, très fort
- La **liste de ce qui manque** : longueur, majuscule, chiffre, symbole…
- Une **estimation du temps pour le casser** : secondes, heures, années, siècles
- Un **générateur de mot de passe fort** (16 caractères, aléatoire)

---

## 🔒 Sécurité & vie privée — le point le plus important

- **Rien n'est envoyé sur Internet.** Tout le calcul se fait dans ton navigateur, en JavaScript local.
- **Rien n'est enregistré.** Ton mot de passe n'est jamais stocké, ni dans un cookie, ni dans une base, ni dans un log.
- **Tu peux vérifier toi-même :** ouvre `script.js`, il n'y a aucun appel réseau, aucun `fetch`, aucun envoi.
- **Ne teste jamais un vrai mot de passe important sur un site que tu ne connais pas.** Ici, c'est safe, parce que tout reste chez toi — mais garde ce réflexe partout ailleurs.

---

## 🧮 Comment le score est calculé ?

| Critère | Points |
|---|---|
| 8 caractères ou plus | +10 |
| 12 caractères ou plus | +20 |
| 16 caractères ou plus | +10 |
| Une minuscule (a-z) | +10 |
| Une majuscule (A-Z) | +10 |
| Un chiffre (0-9) | +10 |
| Un symbole (!@#$…) | +15 |
| Pas un mot de passe courant | +15 |
| **Total max** | **100** |

Et un malus implicite : si ton mot de passe est dans la liste des plus courants (`123456`, `password`, `qwerty`, `azerty`, `admin`, `letmein`…), il perd les 15 points « pas courant » et tombe vite en rouge.

### Verdicts

- **0–39 : FAIBLE** — change-le vite, il se casse en secondes / minutes
- **40–69 : MOYEN** — il peut faire mieux, quelques heures à quelques jours pour le casser
- **70–89 : FORT** — bien joué, plusieurs années pour le casser
- **90–100 : TRÈS FORT** — presque incassable, des siècles

---

## 🚀 Utiliser le projet

### En local (le plus simple)

1. Télécharge / clone ce dépôt
2. Ouvre `index.html` dans ton navigateur
3. Tape un mot de passe, regarde le score bouger

```bash
git clone https://github.com/KRX-404-Cyber/password-checker.git
cd password-checker
# puis ouvre index.html
```

### En ligne (Vercel)

1. Va sur [vercel.com](https://vercel.com)
2. Connecte-toi avec **GitHub** (compte KRX-404-Cyber)
3. **Import** le dépôt `KRX-404-Cyber/password-checker`
4. Laisse les réglages par défaut (site statique, pas de build) et **Deploy**
5. Tu obtiens une URL du type `password-checker-xxx.vercel.app` — partage-la, les gens peuvent tester dessus

---

## 📁 Structure du projet

```
password-checker/
├── index.html   # La page : champ, score, checks, générateur
├── style.css    # Le design noir / rose / vert KRX_404
├── script.js    # Le calcul du score, les vérifications, le générateur
└── README.md    # Ce fichier
```

- **HTML** : la structure, le formulaire, les résultats
- **CSS** : le style, la barre de progression, les couleurs
- **JavaScript** : toute la logique, 100% côté client, sans serveur

---

## 🛠️ Ce que j'ai appris en le faisant

- Lire et valider une entrée utilisateur en JavaScript
- Calculer un score à partir de règles simples et lisibles
- Utiliser `crypto.getRandomValues()` pour générer un mot de passe vraiment aléatoire (pas `Math.random()`)
- Penser « vie privée d'abord » : ne jamais envoyer un secret sur le réseau quand on peut le traiter en local

---

## 🔮 Prochaines idées

- [ ] Détecter les suites (`1234`, `abcd`) et les répétitions (`aaaa`)
- [ ] Vérifier si le mot de passe a fuité (via l'API Have I Been Pwned, en hash seulement, jamais en clair)
- [ ] Mode sombre / clair
- [ ] Traduction anglais / français

Tu as une idée ? Ouvre une issue, ou propose-la en commentaire.

---

## 👤 Auteur

**KRX_404** — futur pentester, en route vers le sommet.

- GitHub : [@KRX-404-Cyber](https://github.com/KRX-404-Cyber)
- GitHub principal : [@RicardoKOUKOUI](https://github.com/RicardoKOUKOUI)
- Blog : [krx-404.github.io](https://krx-404.github.io/)

⚖️ **Légalité d'abord** — labs et scopes autorisés uniquement. Je protège, je ne détruis pas.
