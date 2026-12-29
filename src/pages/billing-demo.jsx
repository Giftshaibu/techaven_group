import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"intro wrap"}><span className={"project-status example"}><SymbolIcon name="FlaskConical" size={16}/>{"Demo"}</span><Headline>{"From quote to payment"}</Headline><p>{"Try the Executive package for Cape Studio. Changes stay on this page and never affect the live ledger."}</p>
</div>
<Section><h2>{"Executive · R24,900"}</h2><div id={"trial"}></div>
</Section>
<Section><h2>{"Explore billing"}</h2><a className={"btn"} href={"invoices.html"}>{"View sample invoices"}</a></Section>
</>}