# Longevità App


App React + Vite + TS. Tema chiaro rilassante + dark mode. Modalità **Semplice/Avanzata**, calcolo **BMI**, **dieta 7 giorni**, note **esami del sangue**.


## Persistenza dei dati su GitHub Pages (solo client-side)
- I dati vengono salvati **localmente nel browser** (LocalStorage, tramite Zustand persist).
- Puoi **Esportare/Importare** un file JSON dalle Impostazioni.
- Puoi generare un **Share Link** (URL con i tuoi dati codificati) per aprire la stessa sessione su un altro dispositivo.
- GitHub Pages è **statico**: non salva dati sul server. Quando avrai un server, collegheremo un adattatore remoto senza toccare il resto dell'app (vedi `src/app/adapters/*` e `services/dataService.ts`).


## Avvio locale
```bash
npm i
npm run dev
```


## Build
```bash
npm run build
```


## Deploy su GitHub Pages
1. `vite.config.ts` → `base: '/longevita-app/'`.
2. Settings → Pages → Build and deployment → **GitHub Actions**.
3. Push su `main`. Il workflow `deploy.yml` costruisce e pubblica.
4. Fallback SPA: `404.html` creato in `postbuild`.