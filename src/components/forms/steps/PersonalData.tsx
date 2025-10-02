import { useState } from 'react'
import type { PersonalData } from '../../../app/store'


export default function PersonalData({onNext}:{onNext:(v:PersonalData)=>void}){
const [form, setForm] = useState<PersonalData>({ mode:'simple', sex:'male', age:30, heightCm:170, weightKg:70 })
return (
<div className="grid gap-4">
<h3 className="text-lg font-semibold">Dati personali</h3>
<label className="grid gap-1">
<span>Modalità</span>
<select className="border rounded-xl px-3 py-2" value={form.mode} onChange={e=>setForm({...form, mode:e.target.value as any})}>
<option value="simple">Semplice</option>
<option value="advanced">Avanzata</option>
</select>
</label>
<label className="grid gap-1">
<span>Sesso</span>
<select className="border rounded-xl px-3 py-2" value={form.sex} onChange={e=>setForm({...form, sex:e.target.value as any})}>
<option value="male">Maschio</option>
<option value="female">Femmina</option>
<option value="other">Altro</option>
</select>
</label>
<label className="grid gap-1">
<span>Età</span>
<input className="border rounded-xl px-3 py-2" type="number" value={form.age} onChange={e=>setForm({...form, age:+e.target.value})} />
</label>
<label className="grid gap-1">
<span>Altezza (cm)</span>
<input className="border rounded-xl px-3 py-2" type="number" value={form.heightCm} onChange={e=>setForm({...form, heightCm:+e.target.value})} />
</label>
<label className="grid gap-1">
<span>Peso (kg)</span>
<input className="border rounded-xl px-3 py-2" type="number" value={form.weightKg} onChange={e=>setForm({...form, weightKg:+e.target.value})} />
</label>
<div className="flex justify-end">
<button className="px-4 py-2 rounded-xl border" onClick={()=>onNext(form)}>Continua</button>
</div>
</div>
)
}