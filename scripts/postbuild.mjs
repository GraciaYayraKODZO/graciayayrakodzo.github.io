// GitHub Pages ne réécrit pas les URL vers index.html : on duplique l'entrée
// de l'application en 404.html pour que /fr/projets/agriflash se recharge
// directement (Vercel, lui, utilise les rewrites de vercel.json).
import fs from 'node:fs'

if (fs.existsSync('dist/index.html')) {
  fs.copyFileSync('dist/index.html', 'dist/404.html')
  console.log('dist/404.html créé (routage direct GitHub Pages).')
}
