import { createContext, useEffect, useState, useContext } from 'react'


type Theme = 'light' | 'dark'
const ThemeCtx = createContext<{theme:Theme; toggle:()=>void}>({theme:'light', toggle:()=>{}})


export const ThemeProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
const [theme, setTheme] = useState<Theme>(() => {
const saved = localStorage.getItem('theme') as Theme | null
if (saved) return saved
return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
})


useEffect(() => {
document.documentElement.classList.toggle('dark', theme === 'dark')
localStorage.setItem('theme', theme)
}, [theme])


return (
<ThemeCtx.Provider value={{ theme, toggle: () => setTheme(t => t === 'light' ? 'dark' : 'light') }}>
{children}
</ThemeCtx.Provider>
)
}


export const useTheme = () => useContext(ThemeCtx)