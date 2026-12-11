# StudySpace
www/ is the single app UI shared by Windows (Electron) and mobile (Capacitor).
Data: localStorage key `ss_v1` (persists across restarts). Next phase: SQLite + sync.
## Windows
npm install && npm start      # run
npm run dist                  # builds dist/StudySpace Setup.exe (run on Windows)
## Android / iOS
npm install && npm run cap:add && npm run cap:sync && npm run cap:android
(iOS needs a Mac + Xcode. Custom notification sounds on iOS must be bundled <30s files.)
## Not yet implemented
SQLite storage, desktop/mobile sync, background notifications (@capacitor/local-notifications), encrypted backups.
