import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><div className={"tag"}>{"By consultation"}</div>
<Headline>{"Team training"}</Headline><p>{"Plan a practical workshop for the people using your new tools."}</p>
<div className={"actions"}><a className={"btn"} href={"consultation.html?service=Team%20training"}>{"Book a consultation"}</a></div>
</div>
<Gallery label={"Team training photos"} slides={[["Team training","url(\"editorial4.jpg\")","right top"],["Consultant leading a boardroom meeting","url(\"editorial3.jpg\")","right top"],["Support specialist using a digital assistant","url(\"editorial4.jpg\")","left top"]]}/></div>
<Section><h2>{"Planning the engagement"}</h2><p>{"Choose one workflow, audience and skill level. We agree on a hands-on exercise, reference guide and follow-up session."}</p>
<p>{"Availability, fees and delivery dates are confirmed after discovery."}</p>
</Section>
</>}