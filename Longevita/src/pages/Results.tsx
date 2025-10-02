import Summary from '../components/forms/results/Summary'
import DietPlan from '../components/forms/results/DietPlan'
import BloodworkReport from '../components/forms/results/BloodworkReport'


export default function Results(){
return (
<div className="grid lg:grid-cols-3 gap-6">
<div className="card lg:col-span-1"><Summary/></div>
<div className="card lg:col-span-2"><DietPlan/></div>
<div className="card lg:col-span-3"><BloodworkReport/></div>
</div>
)
}