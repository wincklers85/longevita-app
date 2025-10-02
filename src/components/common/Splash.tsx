import { motion } from 'framer-motion'
import Logo from './Logo'
export default function Splash(){
return (
<div className="grid place-items-center min-h-[50vh]">
<motion.div initial={{opacity:0}} animate={{opacity:1}} className="text-center">
<Logo size={72}/>
<p className="mt-4 text-lg opacity-70">Benvenuto in Longevità</p>
</motion.div>
</div>
)
}