import { useState } from 'react'
import { Header } from './components/layout/Header'
import { Opening } from './components/sections/Opening'
import { PageMotion } from './components/animations/PageMotion'
import type { Panel } from './types/content'
export default function App(){
  const [,setPanel]=useState<Panel|null>(null)
  return <><a className="skip" href="#content">Skip to content</a><Header book={()=>setPanel({kind:'seva',name:'Archana'})}/><main id="content"><Opening/></main><PageMotion/></>
}