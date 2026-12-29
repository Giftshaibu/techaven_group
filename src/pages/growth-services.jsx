import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><div className={"tag"}>{"Solutions"}</div>
<Headline>{"Digital growth"}</Headline><p>{"Connect paid traffic to qualified enquiries and completed sales."}</p>
<div className={"actions"}><a className={"btn"} href={"consultation.html?service=Digital%20growth"}>{"Book a consultation"}</a></div>
</div>
<Gallery label={"Digital growth photos"} slides={[["Leather handbag campaign shoot","url(\"editorial0.jpg\")","left bottom"],["Fragrance campaign production","url(\"editorial1.jpg\")","right bottom"],["Campaign performance review","url(\"editorial1.jpg\")","left bottom"]]}/></div>
<div className={"wrap directory"}><div className={"entry portfolio"}><a className={""} href={"advertising.html"}><h3>{"Digital advertising"}</h3></a><Gallery label={"Digital advertising photos"} slides={[["Leather handbag campaign shoot","url(\"editorial0.jpg\")","left bottom"],["Fragrance campaign production","url(\"editorial1.jpg\")","right bottom"],["Campaign performance review","url(\"editorial1.jpg\")","left bottom"]]}/><a className={""} href={"advertising.html"}><p>{"Reach buyers on Google, Facebook and Instagram and track qualified enquiries."}</p>
</a></div>
<div className={"entry portfolio"}><a className={""} href={"google.html"}><h3>{"Google Ads"}</h3></a><Gallery label={"Google Ads photos"} slides={[["Campaign performance review","url(\"editorial1.jpg\")","left bottom"],["Leather handbag campaign shoot","url(\"editorial0.jpg\")","left bottom"],["Colleagues planning a workflow","url(\"editorial0.jpg\")","right bottom"]]}/><a className={""} href={"google.html"}><p>{"Reach people searching for your service in the areas you cover."}</p>
</a></div>
<div className={"entry portfolio"}><a className={""} href={"meta.html"}><h3>{"Facebook & Instagram Ads"}</h3></a><Gallery label={"Facebook & Instagram Ads photos"} slides={[["Fragrance campaign production","url(\"editorial1.jpg\")","right bottom"],["Leather handbag campaign shoot","url(\"editorial0.jpg\")","left bottom"],["Boutique owner packing an order","url(\"editorial3.jpg\")","right bottom"]]}/><a className={""} href={"meta.html"}><p>{"Show nearby customers what your team can deliver."}</p>
</a></div>
</div>
</>}