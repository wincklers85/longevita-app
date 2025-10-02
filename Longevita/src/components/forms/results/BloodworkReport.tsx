import { useAppStore } from '../../../app/store'
import { interpret } from '../../../app/utils/bloodwork'


export default function BloodworkReport(){
const s = useAppStore()
if (!s.bloodwork) return null
const notes = interpret(s.bloodwork)
return (
<div className="mt-4">
<h3 className="text-lg font-semibold mb-2">Esami del sangue — Note</h3>
{notes.length ? (
<ul className="list-disc pl-5 space-y-1">
{notes.map((n,i)=>(<li key={i}>{n}</li>))}
</ul>
) : <p>Nessuna anomalia evidente nei parametri inseriti.</p>}
</div>
)
}