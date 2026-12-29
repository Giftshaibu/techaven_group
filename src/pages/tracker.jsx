import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"intro wrap"}><span className={"project-status example"}><SymbolIcon name="FlaskConical" size={16}/>{"Demo"}</span><Headline>{"Field Desk"}</Headline><p>{"Select the next stage for each sample enquiry. Changes last until you refresh."}</p>
</div>
<Section><h2>{"Open enquiries"}</h2><CardGrid><View role="article"><h3>{"Kitchen remodel"}</h3><p>{"R35,000"}</p>
<label>{"Stage"}<select className={"stage"} data-val={"35000"}><option>{"New"}</option><option>{"Quoted"}</option><option>{"Won"}</option></select></label></View>
<View role="article"><h3>{"Solar installation"}</h3><p>{"R48,000"}</p>
<label>{"Stage"}<select className={"stage"} data-val={"48000"}><option>{"New"}</option><option>{"Quoted"}</option><option>{"Won"}</option></select></label></View>
<View role="article"><h3>{"Office rewiring"}</h3><p>{"R15,000"}</p>
<label>{"Stage"}<select className={"stage"} data-val={"15000"}><option>{"New"}</option><option>{"Quoted"}</option><option>{"Won"}</option></select></label></View>
</CardGrid>
<h3 id={"won"}></h3><a className={""} href={"work.html"}>{"All demos"}</a></Section>
</>}