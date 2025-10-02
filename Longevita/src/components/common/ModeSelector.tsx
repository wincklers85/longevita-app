import { Link } from 'react-router-dom'
export default function ModeSelector(){
return (
<div className="grid md:grid-cols-2 gap-6">
<div className="card">
<h2 className="text-xl font-semibold">Modalità Semplice</h2>
<p className="opacity-70 mt-2">Domande essenziali, calcolo BMI e consigli rapidi.</p>
<Link to="/questionnaire?mode=simple" className="mt-4 inline-block px-4 py-2 rounded-xl border">Inizia</Link>
</div>
<div className="card">
<h2 className="text-xl font-semibold">Modalità Avanzata</h2>
<p className="opacity-70 mt-2">Questionario completo, esami del sangue e dieta 7 giorni.</p>
<Link to="/questionnaire?mode=advanced" className="mt-4 inline-block px-4 py-2 rounded-xl border">Inizia</Link>
</div>
</div>
)
}