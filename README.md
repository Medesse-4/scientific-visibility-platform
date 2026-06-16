# ScienceVista — version locale SQLite

Cette version est prévue pour fonctionner facilement sur Windows sans Docker.

## Lancement local

Dans PowerShell, depuis le dossier du projet :

```powershell
$env:DATABASE_URL="file:./dev.db"
$env:SESSION_SECRET="ma-cle-secrete-tres-longue-123456789-abcdef"
$env:ADMIN_EMAIL="medesse.page@pub.com"
$env:APP_URL="http://localhost:3000"
$env:MAX_UPLOAD_MB="10"
$env:UPLOAD_DIR="uploads"

npm install
npx prisma migrate dev --name init
npm run dev
```

Ouvrir ensuite :

```txt
http://localhost:3000
```

Le compte administrateur est celui créé avec :

```txt
medesse.page@pub.com
```

## Fonctionnalités

- Page d’accueil moderne.
- Profils lecteurs obligatoires pour accéder aux publications complètes.
- Publications scientifiques : analyses de données, rapports statistiques, articles, notes, présentations.
- Commentaires sous publications.
- Messages privés vers l’administrateur.
- Modération administrative.
- Upload PDF, Word, PowerPoint.
- SQLite pour le test local.

Pour une mise en production, il faudra repasser à PostgreSQL et utiliser un stockage de fichiers privé.
