import { useSearchParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import PersonalData from './steps/PersonalData'
import Lifestyle from './steps/Lifestyle'
import FemaleHealth from './steps/FemaleHealth'
import BloodworkInput from './steps/BloodworkInput'
import { useAppStore } from '../../app/store'


export default function FormWizard(){
const [sp] = useSearchParams()
const mode = (sp.get('mode') ?? 'simple') as 'simple'|'advanced'
const nav = useNavigate()
const set = useAppStore(s=>s.set)
const [step, setStep] = useState(0)


const steps = mode === 'simple'
? [<PersonalData onNext={(v)=>{ set({personal:v}); nav('/results') }} key={0}/>]
: [
<PersonalData key={0} onNext={(v)=>{ set({personal:v}); setStep(1) }}/>,
<Lifestyle key={1} onNext={(v)=>{ set({lifestyle:v}); setStep(2) }}/>,
<FemaleHealth key={2} onNext={(v)=>{ set({female:v}); setStep(3) }}/>,
<BloodworkInput key={3} onNext={(v)=>{ set({bloodwork:v}); nav('/results') }}/>
]


return (
<div className="card">
<div className="mb-4 text-sm opacity-70">Modalità: <b>{mode}</b> · Step {Math.min(step+1, steps.length)} / {steps.length}</div>
{steps[step]}
</div>
)
}