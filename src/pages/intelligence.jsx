import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><div className={"tag"}>{"Solutions"}</div>
<Headline>{"AI & business intelligence"}</Headline><p>{"Connect everyday tools and bring decisions into one report."}</p>
<div className={"actions"}><a className={"btn"} href={"consultation.html?service=AI%20%26%20business%20intelligence"}>{"Book a consultation"}</a></div>
</div>
<Gallery label={"AI & business intelligence photos"} slides={[["Support specialist using a digital assistant","url(\"editorial4.jpg\")","left top"],["Campaign performance review","url(\"editorial1.jpg\")","left bottom"],["Support specialist using a digital assistant","url(\"editorial4.jpg\")","left top"]]}/></div>
<div className={"wrap directory"}><div className={"entry portfolio"}><a className={""} href={"ai.html"}><h3>{"AI integration"}</h3></a><Gallery label={"AI integration photos"} slides={[["Support specialist using a digital assistant","url(\"editorial4.jpg\")","left top"],["Colleagues planning a workflow","url(\"editorial0.jpg\")","right bottom"],["Developer reviewing code","url(\"editorial1.jpg\")","left top"]]}/><a className={""} href={"ai.html"}><p>{"Answer frequent questions using your approved business information."}</p>
</a></div>
<div className={"entry portfolio"}><a className={""} href={"automation.html"}><h3>{"Business automation"}</h3></a><Gallery label={"Business automation photos"} slides={[["Colleagues planning a workflow","url(\"editorial0.jpg\")","right bottom"],["Developer reviewing code","url(\"editorial1.jpg\")","left top"],["Support specialist using a digital assistant","url(\"editorial4.jpg\")","left top"]]}/><a className={""} href={"automation.html"}><p>{"Route new enquiries, prepare quotes and keep your team informed."}</p>
</a></div>
<div className={"entry portfolio"}><a className={""} href={"analytics.html"}><h3>{"Business intelligence"}</h3></a><Gallery label={"Business intelligence photos"} slides={[["Business intelligence","url(\"editorial1.jpg\")","left bottom"],["Financial adviser reviewing reports","url(\"editorial3.jpg\")","left bottom"],["Colleagues planning a workflow","url(\"editorial0.jpg\")","right bottom"]]}/><a className={""} href={"analytics.html"}><p>{"Identify the numbers that matter for bookings, sales and operations."}</p>
</a></div>
</div>
</>}