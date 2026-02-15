# 🤙 Jugendsprache 101

**Von Boomer zu Ehrenmann – Interaktiver Lernplan für deutsche Jugendsprache**

Eine React-App mit Flashcards, Wochen-Challenges und einem Quiz. Gebaut mit Vite + React.

---

## 🚀 Deployment-Anleitung (GitHub + Vercel)

### Was du brauchst

- Einen **GitHub-Account** → [github.com](https://github.com) (kostenlos)
- Einen **Vercel-Account** → [vercel.com](https://vercel.com) (kostenlos, am besten mit GitHub anmelden)
- **Git** auf deinem Computer (optional, es geht auch über den Browser)

---

### Schritt 1: GitHub-Repository erstellen

1. Geh zu [github.com/new](https://github.com/new)
2. **Repository name**: `jugendsprache-101` (oder wie du willst)
3. **Public** oder **Private** – beides funktioniert mit Vercel
4. Klick **"Create repository"**

### Schritt 2: Dateien hochladen

**Option A – Über den Browser (einfachster Weg):**

1. Auf deiner neuen Repo-Seite klickst du auf **"uploading an existing file"**
2. Zieh den **kompletten Inhalt** des `jugendsprache-app`-Ordners per Drag & Drop rein
   - ⚠️ **Wichtig:** Nicht den Ordner selbst, sondern die **Dateien darin** hochladen!
   - Das heißt: `package.json`, `vite.config.js`, `index.html`, `.gitignore` und den `src/`-Ordner
3. Schreib eine Commit-Message (z.B. "Initial upload") und klick **"Commit changes"**

**Option B – Mit Git (falls installiert):**

```bash
# Im jugendsprache-app Ordner:
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/DEIN-USERNAME/jugendsprache-101.git
git push -u origin main
```

### Schritt 3: Mit Vercel verbinden

1. Geh zu [vercel.com/new](https://vercel.com/new)
2. Klick **"Import Git Repository"**
3. Wähle dein `jugendsprache-101` Repo aus
4. Vercel erkennt automatisch, dass es ein Vite-Projekt ist
5. **Framework Preset**: sollte automatisch auf "Vite" stehen
6. Klick **"Deploy"** 🚀
7. Warte 30-60 Sekunden – fertig!

### Schritt 4: Fertig! 🎉

Du bekommst eine URL wie `jugendsprache-101.vercel.app`. Das war's.

**Bonus:** Jedes Mal wenn du Dateien im GitHub-Repo änderst, deployed Vercel automatisch die neue Version. Keine Server, kein Stress.

---

## 🛠️ Lokal testen (optional)

Falls du die App vor dem Hochladen lokal testen willst, brauchst du [Node.js](https://nodejs.org/) (LTS-Version):

```bash
cd jugendsprache-app
npm install
npm run dev
```

Dann öffnest du `http://localhost:5173` im Browser.

---

## 📁 Projektstruktur

```
jugendsprache-app/
├── index.html          ← HTML-Einstiegspunkt
├── package.json        ← Projekt-Konfiguration & Dependencies
├── vite.config.js      ← Vite Build-Konfiguration
├── .gitignore          ← Dateien die Git ignorieren soll
└── src/
    ├── main.jsx        ← React-Einstiegspunkt
    └── App.jsx         ← Die komplette App (Lernplan + Quiz)
```

---

## 💡 Tipps

- **Custom Domain?** In Vercel unter Settings → Domains kannst du eine eigene Domain verbinden
- **Änderungen machen?** Bearbeite `src/App.jsx` direkt auf GitHub (Stift-Icon) – Vercel deployed automatisch
- **Neue Vokabeln hinzufügen?** Im `WEEKS`-Array in `App.jsx` einfach neue Objekte ergänzen
