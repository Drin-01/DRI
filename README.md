# DRINO-G Store (GitHub Pages Ready)

This is a Vite + React project prepared for GitHub Pages.

## 1) Install
```bash
npm install
```

## 2) Add Firebase config
Open `src/firebase.js` and paste your Firebase config:
- Firebase Console -> Project settings -> Your apps -> SDK setup & config

> If you don't want Firebase orders, you can remove the Firestore part in `src/App.jsx`.

## 3) Run locally
```bash
npm run dev
```

## 4) Deploy to GitHub Pages (gh-pages)
1. Push this project to a GitHub repo
2. In `vite.config.js`, set `base` to your repo name:
   - Example repo: https://github.com/yourname/drino-g
   - Set: `base: '/drino-g/'`
3. Then run:
```bash
npm run deploy
```

GitHub -> Repo -> Settings -> Pages -> select **gh-pages** branch.

Done ✅
