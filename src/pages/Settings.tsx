import Page from '../components/layout/Page'
import { exportState, importStateFromFile, makeShareLink } from '../app/services/dataService'
import { useState } from 'react'


export default function Settings(){
const [shareUrl, setShareUrl] = useState<string>('')


async function handleExport(){
const blob = new Blob([exportState()], { type: 'application/json' })
const url = URL.createObjectURL(blob)
const a = document.createElement('a')
a.href = url
a.download = 'longevita-session.json'
a.click()
URL.revokeObjectURL(url)
}


async function handleImport(e: React.ChangeEvent<HTMLInputElement>){
const file = e.target.files?.[0]
if (!file) return
await importStateFromFile(file)
alert('Dati importati! Vai su Risultati per verificarli.')
}


async function handleShare(){
const url = makeShareLink()
setShareUrl(url)
try { await navigator.clipboard.writeText(url) } catch {}
}


return (
<Page title="Impostazioni">
<div className="grid gap-6">
<section className="grid gap-2">
<h3 className="text-lg font-semibold">Dati</h3>
<div className="flex gap-3 flex-wrap">
<button className="px-4 py-2 rounded-xl border" onClick={handleExport}>Esporta JSON</button>
<label className="px-4 py-2 rounded-xl border inline-flex items-center gap-2 cursor-pointer">
<input type="file" accept="application/json" onChange={handleImport} className="hidden" />
Importa JSON
</label>
<button className="px-4 py-2 rounded-xl border" onClick={handleShare}>Crea Share Link</button>
</div>
{shareUrl && (
<p className="text-sm break-all opacity-80 mt-2">{shareUrl}</p>
)}
<p className="text-sm opacity-70">Su GitHub Pages i dati sono salvati solo nel tuo browser. Esporta/Importa per spostarli; lo Share Link permette di aprire la stessa sessione su un altro dispositivo.</p>
</section>
</div>
</Page>
)
}