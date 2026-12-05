import { lazy,Suspense,useState } from 'react'
import { Worship } from './components/sections/Worship'
const PanelDialog=lazy(()=>import('./components/ui/PanelDialog'))
import { Header } from './components/layout/Header'
import { Opening } from './components/sections/Opening'
import { PageMotion } from './components/animations/PageMotion'
import type { Panel } from './types/content'
export default function App(){
  const [panel,setPanel]=useState<Panel|null>(null)
  const book=(name:string)=>setPanel({kind:'seva',name})
  return <><a className="skip" href="#content">Skip to content</a><Header book={()=>book('Archana')}/><main id="content"><Opening/><Worship book={book}/></main><PageMotion/>{panel&&<Suspense fallback={null}><PanelDialog panel={panel} close={()=>setPanel(null)}/></Suspense>}</>
}