import Home from '../pages/Home'
import Questionnaire from '../pages/Questionnaire'
import Results from '../pages/Results'
import Settings from '../pages/Settings'


export const routes = [
{ path: '/', element: <Home/> },
{ path: '/questionnaire', element: <Questionnaire/> },
{ path: '/results', element: <Results/> },
{ path: '/settings', element: <Settings/> },
]