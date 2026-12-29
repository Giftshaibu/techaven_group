import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><div className={"tag"}>{"Solutions"}</div>
<Headline>{"Technology advisory"}</Headline><p>{"Plan a digital investment, review existing tools or arrange training."}</p>
<div className={"actions"}><a className={"btn"} href={"consultation.html?service=Technology%20advisory"}>{"Book a consultation"}</a></div>
</div>
<Gallery label={"Technology advisory photos"} slides={[["Technology consulting","url(\"editorial3.jpg\")","right top"],["Creative studio","url(\"editorial4.jpg\")","right top"],["Financial adviser reviewing reports","url(\"editorial3.jpg\")","left bottom"]]}/></div>
<div className={"wrap directory"}><div className={"entry portfolio"}><a className={""} href={"consulting.html"}><h3>{"Technology consulting"}</h3></a><Gallery label={"Technology consulting photos"} slides={[["Technology consulting","url(\"editorial3.jpg\")","right top"],["Colleagues planning a workflow","url(\"editorial0.jpg\")","right bottom"],["Creative studio","url(\"editorial4.jpg\")","right top"]]}/><a className={""} href={"consulting.html"}><p>{"Decide which systems to keep, replace or connect."}</p>
</a></div>
<div className={"entry portfolio"}><a className={""} href={"training.html"}><h3>{"Team training"}</h3></a><Gallery label={"Team training photos"} slides={[["Team training","url(\"editorial4.jpg\")","right top"],["Consultant leading a boardroom meeting","url(\"editorial3.jpg\")","right top"],["Support specialist using a digital assistant","url(\"editorial4.jpg\")","left top"]]}/><a className={""} href={"training.html"}><p>{"Plan a practical workshop for the people using your new tools."}</p>
</a></div>
</div>
</>}