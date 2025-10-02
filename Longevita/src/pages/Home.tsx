import { useEffect, useState } from 'react'
import Splash from '../components/common/Splash'
import ModeSelector from '../components/common/ModeSelector'


export default function Home(){
const [showSplash, setShowSplash] = useState(true)
useEffect(() => { const t = setTimeout(()=>setShowSplash(false), 2000); return ()=>clearTimeout(t) }, [])
return showSplash ? <Splash/> : <ModeSelector/>
}