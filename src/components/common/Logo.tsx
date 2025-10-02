export default function Logo({size=32}:{size?:number}){
return (
<div style={{width:size,height:size}} aria-label="Longevità logo" className="inline-flex items-center justify-center">
<svg viewBox="0 0 24 24" className="opacity-90">
<path d="M12 21c5-4 8-7.5 8-11a8 8 0 1 0-16 0c0 3.5 3 7 8 11z" fill="#4aa3a2"/>
<path d="M12 12c-2.5-4-5-4-5-4 1 4 3 5 5 6 2-1 4-2 5-6 0 0-2.5 0-5 4z" fill="#7bc5c4"/>
</svg>
</div>
)
}