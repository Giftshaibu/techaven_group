import React from 'react'
import { View } from 'react-native'
import {Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap mast"}><div><div className={"tag"}>{"Solutions"}</div>
<Headline>{"Digital experiences"}</Headline><p>{"Give customers an easy way to discover, compare and purchase your services."}</p>
<div className={"actions"}><a className={"btn"} href={"consultation.html?service=Digital%20experiences"}>{"Book a consultation"}</a></div>
</div>
<Gallery label={"Digital experiences photos"} slides={[["Architectural website design review","url(\"editorial0.jpg\")","left top"],["Skincare storefront on a laptop","url(\"editorial0.jpg\")","right top"],["Fragrance campaign production","url(\"editorial1.jpg\")","right bottom"]]}/></div>
<div className={"wrap directory"}><div className={"entry portfolio"}><a className={""} href={"websites.html"}><h3>{"Website development"}</h3></a><Gallery label={"Website development photos"} slides={[["Architectural website design review","url(\"editorial0.jpg\")","left top"],["Contemporary coastal residence","url(\"editorial2.jpg\")","right top"],["Skincare storefront on a laptop","url(\"editorial0.jpg\")","right top"]]}/><a className={""} href={"websites.html"}><p>{"Turn mobile visits into quote requests with a fast, editable website."}</p>
</a></div>
<div className={"entry portfolio"}><a className={""} href={"stores.html"}><h3>{"E-commerce"}</h3></a><Gallery label={"E-commerce photos"} slides={[["Skincare storefront on a laptop","url(\"editorial0.jpg\")","right top"],["Boutique owner packing an order","url(\"editorial3.jpg\")","right bottom"],["Fragrance campaign production","url(\"editorial1.jpg\")","right bottom"]]}/><a className={""} href={"stores.html"}><p>{"Take orders online with a catalogue, secure checkout and stock tracking."}</p>
</a></div>
<div className={"entry portfolio"}><a className={""} href={"care.html"}><h3>{"Website maintenance"}</h3></a><Gallery label={"Website maintenance photos"} slides={[["Server cabinets","url(\"editorial1.jpg\")","right top"],["Developer reviewing code","url(\"editorial1.jpg\")","left top"],["Architectural website design review","url(\"editorial0.jpg\")","left top"]]}/><a className={""} href={"care.html"}><p>{"Keep your site updated with backup checks and a plain-language report."}</p>
</a></div>
</div>
</>}