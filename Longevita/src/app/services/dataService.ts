import { useAppStore } from '../store'
import { LocalStorageAdapter } from '../adapters/LocalStorageAdapter'


const adapter = new LocalStorageAdapter()
const STORE_KEY = 'longevita-store'


// ——— Export / Import stato ———
export function exportState(): string {
const { set, reset, ...data } = useAppStore.getState() as any
return JSON.stringify(data, null, 2)
}


export async function importStateFromFile(file: File) {
const text = await file.text()
importState(text)
}


export function importState(json: string) {
const parsed = JSON.parse(json)
const st = useAppStore.getState()
st.reset()
st.set(parsed)
adapter.set(STORE_KEY, JSON.stringify(parsed))
}


// ——— Share link (Base64 su hash) ———
function b64e(s: string){ return btoa(unescape(encodeURIComponent(s))) }
function b64d(s: string){ return decodeURIComponent(escape(atob(s))) }


export function makeShareLink(){
const json = exportState()
const enc = b64e(json)
return `${location.origin}${location.pathname}#data=${enc}`
}


export function tryHydrateFromUrlHash(){
const h = location.hash
if (h && h.startsWith('#data=')){
try {
const enc = h.slice(6)
const json = b64d(enc)
importState(json)
history.replaceState(null, '', location.pathname)
return true
} catch {}
}
return false
}