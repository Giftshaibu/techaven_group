import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"intro wrap"}><span className={"project-status example"}><SymbolIcon name="FlaskConical" size={16}/>{"Demo"}</span><Headline>{"Which enquiries count?"}</Headline><p>{"A fictional electrician spends R3,000 and receives 30 enquiries. Several are outside the service area. See how the cost changes when only suitable jobs count."}</p>
</div>
<Section><h2>{"Cost per qualified enquiry"}</h2><label>{"Qualified enquiries"}<input type={"range"} min={"1"} max={"30"} defaultValue={"15"} id={"leads"}/></label><h3 id={"cost"}></h3><p>{"Review search terms and exclude locations you cannot serve before increasing spend."}</p>
<a className={""} href={"work.html"}>{"All demos"}</a></Section>
</>}