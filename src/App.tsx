import { Routes, Route } from 'react-router-dom'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import Home from './pages/Home'
import Questionnaire from './pages/Questionnaire'
import Results from './pages/Results'
import Settings from './pages/Settings'


export default function App(){
return (
<div className="min-h-dvh flex flex-col">
<Header />
<main className="flex-1 container mx-auto px-4 py-6">
<Routes>
<Route path="/" element={<Home/>} />
<Route path="/questionnaire" element={<Questionnaire/>} />
<Route path="/results" element={<Results/>} />
<Route path="/settings" element={<Settings/>} />
</Routes>
</main>
<Footer />
</div>
)
}