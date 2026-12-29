import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><div className={"tag"}>{"By consultation"}</div>
<Headline>{"Mobile app development"}</Headline><p>{"Map your core user journey and evaluate a browser-based app against native Android and iOS options."}</p>
<div className={"actions"}><a className={"btn"} href={"consultation.html?service=Mobile%20app%20development"}>{"Book a consultation"}</a></div>
</div>
<Gallery label={"Mobile app development photos"} slides={[["Mobile app development","url(\"editorial1.jpg\")","left top"],["Fragrance campaign production","url(\"editorial1.jpg\")","right bottom"],["Developer reviewing code","url(\"editorial1.jpg\")","left top"]]}/></div>
<Section><h2>{"Planning the engagement"}</h2><p>{"A discovery session covers devices, offline needs, authentication, integrations and release ownership. We confirm feasibility and delivery capacity before quoting development."}</p>
<p>{"Availability, fees and delivery dates are confirmed after discovery."}</p>
</Section>
</>}