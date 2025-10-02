export default function Page({title, children}:{title:string; children:React.ReactNode}){
return (
<section className="card">
<h1 className="text-2xl font-semibold mb-4">{title}</h1>
{children}
</section>
)
}