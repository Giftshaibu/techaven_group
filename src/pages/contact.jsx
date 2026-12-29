import React from 'react'
import { View } from 'react-native'
import {ContactLines,Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><div className={"tag"}>{"Contact"}</div>
<Headline>{"Talk to our team"}</Headline><p>{"Remote consultations across South Africa. Send us a brief or contact us by email or WhatsApp."}</p>
<div className={"actions"}><a className={"btn"} href={"consultation.html?service="}>{"Book a consultation"}</a><ContactLines/></div>
</div>
<div className={"editorial"} role={"img"} aria-label={"Cape Town skyline at dusk"} style={{"backgroundImage":"url(\"editorial4.jpg\")","backgroundPositionX":"left","backgroundPositionY":"bottom"}}></div>
</div>
<Section><h2>{"Already know your scope?"}</h2><a className={"btn"} href={"quote.html"}>{"Prepare a WhatsApp quote request"}</a></Section>
</>}