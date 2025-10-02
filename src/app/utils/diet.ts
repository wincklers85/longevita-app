import type { PersonalData } from '../store'


export type Meal = { name:string; kcal:number; note?:string }
export type DayPlan = { day:string; breakfast:Meal; lunch:Meal; dinner:Meal; snacks?:Meal[] }


export function build7DayPlan(p: PersonalData, bmiValue:number): DayPlan[] {
const base = p.sex === 'male' ? 2100 : 1900
const adjust = bmiValue>30 ? -300 : bmiValue>25 ? -150 : bmiValue<18.5 ? +250 : 0
const target = base + adjust
const mk = (name:string,k:number):Meal=>({name,kcal:k})
const day = (d:string):DayPlan=>({
day:d,
breakfast: mk('Yogurt greco, frutta, avena', Math.round(target*0.25)),
lunch: mk('Insalata di farro, pomodori, ceci, olio EVO', Math.round(target*0.35)),
dinner: mk('Pesce azzurro al forno, verdure, patate', Math.round(target*0.35)),
snacks: [mk('Frutta secca', Math.round(target*0.05))]
})
return ['Lunedì','Martedì','Mercoledì','Giovedì','Venerdì','Sabato','Domenica'].map(day)
}