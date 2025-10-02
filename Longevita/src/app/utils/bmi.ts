export function bmi(kg:number, cm:number){
const m = cm/100; const v = kg/(m*m)
const cat = v < 18.5 ? 'under' : v<25 ? 'normal' : v<30 ? 'over' : 'obese'
return { value: +v.toFixed(1), category: cat }
}