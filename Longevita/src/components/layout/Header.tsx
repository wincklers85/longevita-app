import { useTheme } from '../../app/theme/ThemeProvider'
import { Moon, Sun } from 'lucide-react'
import Logo from '../common/Logo'
import { Link } from 'react-router-dom'


export function Header(){
const { theme, toggle } = useTheme()
return (
<header className="sticky top-0 z-50 bg-white/70 dark:bg-slate-900/70 backdrop-blur border-b border-slate-200/60 dark:border-slate-800">
<div className="container mx-auto px-4 h-16 flex items-center justify-between">
<div className="flex items-center gap-3">
<Logo />
<Link to="/" className="text-xl font-semibold">Longevità</Link>
</div>
<nav className="hidden sm:flex gap-4 text-sm opacity-80">
<Link to="/questionnaire">Questionario</Link>
<Link to="/results">Risultati</Link>
<Link to="/settings">Impostazioni</Link>
</nav>
<button onClick={toggle} className="rounded-xl px-3 py-2 border border-slate-300 dark:border-slate-700" aria-label="Toggle theme">
{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}
</button>
</div>
</header>
)
}