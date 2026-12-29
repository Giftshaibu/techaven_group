import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><div className={"tag"}>{"Solutions"}</div>
<Headline>{"Software engineering"}</Headline><p>{"Build a customer portal, staff application or mobile product around one business process."}</p>
<div className={"actions"}><a className={"btn"} href={"consultation.html?service=Software%20engineering"}>{"Book a consultation"}</a></div>
</div>
<Gallery label={"Software engineering photos"} slides={[["Developer reviewing code","url(\"editorial1.jpg\")","left top"],["Server cabinets","url(\"editorial1.jpg\")","right top"],["Colleagues planning a workflow","url(\"editorial0.jpg\")","right bottom"]]}/></div>
<div className={"wrap directory"}><div className={"entry portfolio"}><a className={""} href={"software.html"}><h3>{"Custom software"}</h3></a><Gallery label={"Custom software photos"} slides={[["Developer reviewing code","url(\"editorial1.jpg\")","left top"],["Colleagues planning a workflow","url(\"editorial0.jpg\")","right bottom"],["Server cabinets","url(\"editorial1.jpg\")","right top"]]}/><a className={""} href={"software.html"}><p>{"Give staff and customers a shared place to manage jobs, stock and requests."}</p>
</a></div>
<div className={"entry portfolio"}><a className={""} href={"mobile.html"}><h3>{"Mobile app development"}</h3></a><Gallery label={"Mobile app development photos"} slides={[["Mobile app development","url(\"editorial1.jpg\")","left top"],["Fragrance campaign production","url(\"editorial1.jpg\")","right bottom"],["Developer reviewing code","url(\"editorial1.jpg\")","left top"]]}/><a className={""} href={"mobile.html"}><p>{"Map your core user journey and evaluate a browser-based app against native Android and iOS options."}</p>
</a></div>
<div className={"entry portfolio"}><a className={""} href={"automation.html"}><h3>{"Business automation"}</h3></a><Gallery label={"Business automation photos"} slides={[["Colleagues planning a workflow","url(\"editorial0.jpg\")","right bottom"],["Developer reviewing code","url(\"editorial1.jpg\")","left top"],["Support specialist using a digital assistant","url(\"editorial4.jpg\")","left top"]]}/><a className={""} href={"automation.html"}><p>{"Route new enquiries, prepare quotes and keep your team informed."}</p>
</a></div>
</div>
</>}