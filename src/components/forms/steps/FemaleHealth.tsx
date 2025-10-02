import { useState } from 'react'


export default function FemaleHealth({onNext}:{onNext:(v:any)=>void}){
const [form, setForm] = useState({ pregnant:false, miscarriages:0, assistedMiscarriages:0 })
return (
<div className="grid gap-4">
<h3 className="text-lg font-semibold">Salute donna</h3>
<label className="inline-flex items-center gap-2">
<input type="checkbox" checked={form.pregnant} onChange={e=>setForm({...form, pregnant:e.target.checked})}/>
<span>Gravidanza in corso</span>
</label>
<label className="grid gap-1">
<span>Aborti spontanei</span>
<input className="border rounded-xl px-3 py-2" type="number" value={form.miscarriages} onChange={e=>setForm({...form, miscarriages:+e.target.value})} />
</label>
<label className="grid gap-1">
<span>Aborti assistiti</span>
<input className="border rounded-xl px-3 py-2" type="number" value={form.assistedMiscarriages} onChange={e=>setForm({...form, assistedMiscarriages:+e.target.value})} />
</label>
<div className="flex justify-end"><button className="px-4 py-2 rounded-xl border" onClick={()=>onNext(form)}>Continua</button></div>
</div>
)
}