# 🎨 ArtCraft Launcher

Alle 17 ArtCraft Apps an einem Ort - optimiert für Web und iPad!

## 🚀 Live Demo

**https://artcraft-launcher.vercel.app**

## ✨ Features

- 📱 **iPad-optimiert** - Touch-freundliche Oberfläche
- 🔄 **Auto-Updates** - Täglich automatische Prüfung auf neue Versionen
- 🌐 **WebAssembly** - Apps laufen direkt im Browser
- 🎨 **17 Apps** - Komplette Creative Suite

## 📦 Verfügbare Apps

### ✅ Verfügbar (2/17)
- 🖼️ **PhotoCraft** - Bildbearbeitung (Photoshop Alternative)
- 📄 **PdfCraft** - PDF-Werkzeuge

### ⏳ Coming Soon (15/17)
VectorCraft, FilmCraft, LightCraft, EffectCraft, AniCraft, DesignCraft, FigCraft, WordCraft, SoundCraft, DeckCraft, CADCraft, GridCraft, TextureCraft, MaterialCraft, Craft Anything

## 🛠️ Setup

```bash
# 1. Apps herunterladen (von GitHub Releases)
./fetch-apps.sh

# 2. Lokal testen
npx serve .

# 3. Zu Vercel deployen
vercel --prod
```

## 📁 Struktur

```
artcraft-launcher/
├── index.html          # Launcher UI
├── vercel.json         # Vercel Config
├── fetch-apps.sh       # App Download Script
├── apps/               # Apps (nicht in Git!)
│   ├── photocraft/
│   └── pdfcraft/
└── .github/
    └── workflows/
        └── update-apps.yml  # Auto-Update
```

## 🔄 Auto-Updates

GitHub Actions prüft täglich um 6:00 UTC (22:00 PST) nach neuen Versionen und deployed automatisch zu Vercel.

## 📝 Hinweise

- **Apps liegen nicht in Git** - Sie werden von [getartcraft.com](https://getartcraft.com) / GitHub Releases heruntergeladen
- **Git LFS nicht nötig** - Keine großen Binärdateien im Repo
- **Vercel Routing** - Apps unter `/photocraft/`, `/pdfcraft/` etc. verfügbar

## 🔗 Links

- [ArtCraft Website](https://getartcraft.com)
- [GitHub](https://github.com/storytold)
- [Vercel Deployment](https://artcraft-launcher.vercel.app)

## 📄 Lizenz

Basierend auf Open Source Projekten von [storytold](https://github.com/storytold).
