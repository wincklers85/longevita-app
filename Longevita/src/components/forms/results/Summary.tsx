import { useAppStore } from '../../../app/store'
import { bmi } from '../../../app/utils/bmi'


export default function Summary(){
const s = useAppStore()
if (!s.personal) return <div>Nessun dato inserito.</div>
const { value, category } = bmi(s.personal.weightKg, s.personal.heightCm)
return (
<div>
<h3 className="text-lg font-semibold mb-2">Riepilogo</h3>
<p>Età: {s.personal.age}</p>
<p>Sesso: {s.personal.sex}</p>
<p>Altezza: {s.personal.heightCm} cm</p>
<p>Peso: {s.personal.weightKg} kg</p>
<p className="mt-2">BMI: <b>{value}</b> ({category})</p>
</div>
)
}