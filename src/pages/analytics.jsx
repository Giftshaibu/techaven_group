import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><div className={"tag"}>{"By consultation"}</div>
<Headline>{"Business intelligence"}</Headline><p>{"Identify the numbers that matter for bookings, sales and operations."}</p>
<div className={"actions"}><a className={"btn"} href={"consultation.html?service=Business%20intelligence"}>{"Book a consultation"}</a></div>
</div>
<Gallery label={"Business intelligence photos"} slides={[["Business intelligence","url(\"editorial1.jpg\")","left bottom"],["Financial adviser reviewing reports","url(\"editorial3.jpg\")","left bottom"],["Colleagues planning a workflow","url(\"editorial0.jpg\")","right bottom"]]}/></div>
<Section><h2>{"Planning the engagement"}</h2><p>{"Bring one anonymised report. We define each metric, check data quality and agree who can see the dashboard."}</p>
<p>{"Availability, fees and delivery dates are confirmed after discovery."}</p>
</Section>
</>}