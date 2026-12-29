import React from 'react'
import { View } from 'react-native'
import {ContactLines,Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap bills"}><div className={"billnav"}><a className={""} href={"invoices.html"}>{"All invoice samples"}</a><div className={"switcher"}><a className={"chosen"} href={"invoice-website.html"}>{"Website deposit"}</a><a className={""} href={"invoice-campaign.html"}>{"Campaign progress"}</a><a className={""} href={"invoice-store.html"}>{"Online store"}</a></div>
</div>
<div className={"billgrid"}><article className={"paper"}><div className={"billhead"}><img width={"154"} src={"17547262965421.png"} alt={"TECHAVEN"}/><div><Headline>{"Invoice"}</Headline>{"TH-DEMO-001"}</div>
</div>
<div className={"samplebar"}>{"Sample only · Fictional client · Not a tax invoice"}</div>
<div className={"parties"}><div><small>{"From"}</small><b>{"TECHAVEN GROUP"}</b>{"South Africa"}<ContactLines/></div>
<div><small>{"Bill to"}</small><b>{"Cape & Coast Studio"}</b>{"Cape Town, South Africa"}</div>
</div>
<div className={"dates"}><div><small>{"Issued"}</small>{"27 Dec 2026"}</div>
<div><small>{"Due date"}</small>{"03 Jan 2027"}</div>
<div><small>{"Milestone"}</small>{"Project booking"}</div>
</div>
<table><thead><tr><th>{"Service"}</th><th>{"Agreed price"}</th><th>{"Billed to date"}</th></tr></thead><tbody><tr><td><b>{"Business"}</b><small>{"Websites · 50% billed"}</small></td><td>{"R11,900.00"}</td><td>{"R5,950.00"}</td></tr></tbody></table><div className={"sums"}><div>{"Billed to date "}<b>{"R5,950.00"}</b></div>
<div>{"Payments received "}<b>{"R0.00"}</b></div>
<div className={"balance"}>{"Balance due "}<b>{"R5,950.00"}</b></div>
</div>
<div className={"billnote"}>{"Payment options · EFT or card via hosted checkout. Reference TH-DEMO-001."}<br/>{"R5,950.00 remains for future milestones and is excluded from this invoice."}<br/>{"All amounts in ZAR. No VAT calculation in this example."}</div>
</article>
<aside className={"payments"}><span className={"state pending"}>{"Due"}</span><small>{"Amount due · ZAR"}</small><strong>{"R5,950.00"}</strong><h3>{"Payment method"}</h3><div className={"paytabs"}><button type={"button"} aria-pressed={"true"} data-method={"eft"}>{"Bank EFT"}</button><button type={"button"} aria-pressed={"false"} data-method={"card"}>{"Card"}</button></div>
<div id={"eft"}><p>{"Use the invoice number as your bank reference."}</p>
<small>{"Payment reference"}</small><b>{"TH-DEMO-001"}</b><button type={"button"} className={"outline"} id={"copyref"}>{"Copy reference"}</button><p>{"Bank details are withheld in this sample."}</p>
</div>
<div id={"card"} hidden={true}><p>{"A live invoice would open a secure checkout hosted by the payment provider."}</p>
<button type={"button"} className={"btn"} id={"previewpay"}>{"Preview checkout"}</button></div>
<dialog><small>{"Checkout preview"}</small><h2>{"R5,950.00"}</h2><p>{"TECHAVEN GROUP · TH-DEMO-001"}</p>
<p>{"Demo only. No card details are requested and no payment will be taken."}</p>
<button className={"btn"} id={"closepay"}>{"Close preview"}</button></dialog><hr/><button type={"button"} className={"btn"} id={"printbill"}>{"Print or save PDF"}</button><p>{"Sample only. No live payments."}</p>
</aside></div>
</div>
</>}