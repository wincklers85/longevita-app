import { useState } from 'react'


export default function Lifestyle({onNext}:{onNext:(v:any)=>void}){
const [form, setForm] = useState({ activityLevel:'light', jobType:'home_family', smoker:false, alcohol:'low' })
return (
<div className="grid gap-4">
<h3 className="text-lg font-semibold">Stile di vita</h3>
<label className="grid gap-1">
<span>Livello di attività</span>
<select className="border rounded-xl px-3 py-2" value={form.activityLevel} onChange={e=>setForm({...form, activityLevel:e.target.value})}>
<option value="sedentary">Sedentario</option>
<option value="light">Leggero</option>
<option value="moderate">Moderato</option>
<option value="high">Alto</option>
</select>
</label>
<label className="grid gap-1">
<span>Lavoro</span>
<select className="border rounded-xl px-3 py-2" value={form.jobType} onChange={e=>setForm({...form, jobType:e.target.value})}>
<option value="office">Ufficio</option>
<option value="driver">Autista</option>
<option value="manual">Manuale</option>
<option value="mixed">Misto</option>
<option value="home_family">Cura famiglia / a casa</option>
</select>
</label>
<label className="inline-flex items-center gap-2">
<input type="checkbox" checked={form.smoker} onChange={e=>setForm({...form, smoker:e.target.checked})}/>
<span>Fumatore</span>
</label>
<label className="grid gap-1">
<span>Alcol</span>
<select className="border rounded-xl px-3 py-2" value={form.alcohol} onChange={e=>setForm({...form, alcohol:e.target.value})}>
<option value="none">Nessuno</option>
<option value="low">Basso</option>
<option value="moderate">Moderato</option>
<option value="high">Alto</option>
</select>
</label>
<div className="flex justify-end"><button className="px-4 py-2 rounded-xl border" onClick={()=>onNext(form)}>Continua</button></div>
</div>
)
}