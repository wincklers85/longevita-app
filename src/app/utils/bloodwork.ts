export type Blood = { hb?:number; hdl?:number; ldl?:number; tg?:number; hba1c?:number; vitd?:number }


export function interpret(b: Blood){
const notes:string[] = []
if (b.hba1c && b.hba1c >= 5.7) notes.push('Hba1c elevata: valuta controllo glicemico.')
if (b.ldl && b.ldl > 130) notes.push('LDL alto: attenzione a grassi saturi.')
if (b.hdl && b.hdl < 40) notes.push('HDL basso: incrementa attività fisica e grassi buoni.')
if (b.vitd && b.vitd < 30) notes.push('Vitamina D bassa: sole controllato o integrazione medica.')
return notes
}