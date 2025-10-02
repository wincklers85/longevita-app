import { useAppStore } from '../../../app/store'
import { bmi } from '../../../app/utils/bmi'
import { build7DayPlan } from '../../../app/utils/diet'


export default function DietPlan(){
const s = useAppStore()
if (!s.personal) return null
const { value } = bmi(s.personal.weightKg, s.personal.heightCm)
const plan = build7DayPlan(s.personal, value)
return (
<div>
<h3 className="text-lg font-semibold mb-2">Dieta 7 giorni (base)</h3>
<div className="grid md:grid-cols-2 gap-4">
{plan.map(d => (
<div key={d.day} className="border rounded-xl p-4">
<h4 className="font-semibold mb-2">{d.day}</h4>
<ul className="space-y-1">
<li><b>Colazione:</b> {d.breakfast.name} · ~{d.breakfast.kcal} kcal</li>
<li><b>Pranzo:</b> {d.lunch.name} · ~{d.lunch.kcal} kcal</li>
<li><b>Cena:</b> {d.dinner.name} · ~{d.dinner.kcal} kcal</li>
{d.snacks?.length ? <li><b>Snack:</b> {d.snacks.map(s=>s.name).join(', ')}</li> : null}
</ul>
</div>
))}
</div>
</div>
)
}