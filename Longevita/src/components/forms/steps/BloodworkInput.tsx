import { useState } from 'react'


export default function BloodworkInput({onNext}:{onNext:(v:any)=>void}){
const [form, setForm] = useState({ hb:'', hdl:'', ldl:'', tg:'', hba1c:'', vitd:'' })
const num = (v:string)=> v? Number(v): undefined
return (
<div className="grid gap-4">
<h3 className="text-lg font-semibold">Esami del sangue</h3>
{(['hb','hdl','ldl','tg','hba1c','vitd'] as const).map((k)=> (
<label key={k} className="grid gap-1">
<span>{k.toUpperCase()}</span>
<input className="border rounded-xl px-3 py-2" value={(form as any)[k]} onChange={e=>setForm({...form, [k]: e.target.value})} />
</label>
))}
<div className="flex justify-end"><button className="px-4 py-2 rounded-xl border" onClick={()=>onNext({
hb:num(form.hb), hdl:num(form.hdl), ldl:num(form.ldl), tg:num(form.tg), hba1c:num(form.hba1c), vitd:num(form.vitd)
})}>Concludi</button></div>
</div>
)
}