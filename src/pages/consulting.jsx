import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><div className={"tag"}>{"By consultation"}</div>
<Headline>{"Technology consulting"}</Headline><p>{"Decide which systems to keep, replace or connect."}</p>
<div className={"actions"}><a className={"btn"} href={"consultation.html?service=Technology%20consulting"}>{"Book a consultation"}</a></div>
</div>
<Gallery label={"Technology consulting photos"} slides={[["Technology consulting","url(\"editorial3.jpg\")","right top"],["Colleagues planning a workflow","url(\"editorial0.jpg\")","right bottom"],["Creative studio","url(\"editorial4.jpg\")","right top"]]}/></div>
<Section><h2>{"Planning the engagement"}</h2><p>{"We review current costs, workflow bottlenecks and dependencies. The proposed engagement includes a prioritised roadmap and budget ranges."}</p>
<p>{"Availability, fees and delivery dates are confirmed after discovery."}</p>
</Section>
</>}