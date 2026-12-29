import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"intro wrap"}><span className={"project-status example"}><SymbolIcon name="FlaskConical" size={16}/>{"Demo"}</span><Headline>{"Cape Build Renovations"}</Headline><p>{"Kitchen and bathroom renovations in Cape Town. Estimate your project before arranging a site visit."}</p>
</div>
<Section><h2>{"Estimate a renovation"}</h2><label>{"Floor area in m²"}<input id={"area"} type={"number"} min={"1"} max={"500"} defaultValue={"12"}/></label><label>{"Finish"}<select id={"finish"}><option value={"3500"}>{"Standard"}</option><option value={"5500"}>{"Premium"}</option></select></label><h3 id={"estimate"}></h3><p>{"Illustrative rates only. Actual work requires a site visit."}</p>
<a className={""} href={"work.html"}>{"All demos"}</a></Section>
</>}