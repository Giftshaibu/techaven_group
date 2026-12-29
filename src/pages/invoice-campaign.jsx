import React from 'react'
import { View } from 'react-native'
import {ContactLines,Gallery,ThemeButton,SymbolIcon,CardGrid,Section,Headline} from '../UI'
export default function Page(){return <><div className={"wrap bills"}><div className={"billnav"}><a className={""} href={"invoices.html"}>{"All invoice samples"}</a><div className={"switcher"}><a className={""} href={"invoice-website.html"}>{"Website deposit"}</a><a className={"chosen"} href={"invoice-campaign.html"}>{"Campaign progress"}</a><a className={""} href={"invoice-store.html"}>{"Online store"}</a></div>
</div>
<div className={"billgrid"}><article className={"paper"}><div className={"billhead"}><img width={"154"} src={"17547262965421.png"} alt={"TECHAVEN"}/><div><Headline>{"Invoice"}</Headline>{"TH-DEMO-002"}</div>
</div>
<div className={"samplebar"}>{"Sample only · Fictional client · Not a tax invoice"}</div>
<div className={"parties"}><div><small>{"From"}</small><b>{"TECHAVEN GROUP"}</b>{"South Africa"}<ContactLines/></div>
<div><small>{"Bill to"}</small><b>{"Oakline Interiors"}</b>{"Johannesburg, South Africa"}</div>
</div>
<div className={"dates"}><div><small>{"Issued"}</small>{"21 Dec 2026"}</div>
<div><small>{"Due date"}</small>{"28 Dec 2026"}</div>
<div><small>{"Milestone"}</small>{"Working demonstration"}</div>
</div>
<table><thead><tr><th>{"Service"}</th><th>{"Agreed price"}</th><th>{"Billed to date"}</th></tr></thead><tbody><tr><td><b>{"Landing page"}</b><small>{"Websites · 80% billed"}</small></td><td>{"R2,900.00"}</td><td>{"R2,320.00"}</td></tr><tr><td><b>{"Google Ads setup"}</b><small>{"Ads · 80% billed"}</small></td><td>{"R3,500.00"}</td><td>{"R2,800.00"}</td></tr></tbody></table><div className={"sums"}><div>{"Billed to date "}<b>{"R5,120.00"}</b></div>
<div>{"Payments received "}<b>{"R3,200.00"}</b></div>
<div className={"balance"}>{"Balance due "}<b>{"R1,920.00"}</b></div>
</div>
<div className={"billnote"}>{"Deposit received · 14 Dec 2026"}<br/>{"Payment options · EFT or card via hosted checkout. Reference TH-DEMO-002."}<br/>{"R1,280.00 remains for future milestones and is excluded from this invoice."}<br/>{"All amounts in ZAR. No VAT calculation in this example."}</div>
</article>
<aside className={"payments"}><span className={"state pending"}>{"Part paid"}</span><small>{"Amount due · ZAR"}</small><strong>{"R1,920.00"}</strong><h3>{"Payment method"}</h3><div className={"paytabs"}><button type={"button"} aria-pressed={"true"} data-method={"eft"}>{"Bank EFT"}</button><button type={"button"} aria-pressed={"false"} data-method={"card"}>{"Card"}</button></div>
<div id={"eft"}><p>{"Use the invoice number as your bank reference."}</p>
<small>{"Payment reference"}</small><b>{"TH-DEMO-002"}</b><button type={"button"} className={"outline"} id={"copyref"}>{"Copy reference"}</button><p>{"Bank details are withheld in this sample."}</p>
</div>
<div id={"card"} hidden={true}><p>{"A live invoice would open a secure checkout hosted by the payment provider."}</p>
<button type={"button"} className={"btn"} id={"previewpay"}>{"Preview checkout"}</button></div>
<dialog><small>{"Checkout preview"}</small><h2>{"R1,920.00"}</h2><p>{"TECHAVEN GROUP · TH-DEMO-002"}</p>
<p>{"Demo only. No card details are requested and no payment will be taken."}</p>
<button className={"btn"} id={"closepay"}>{"Close preview"}</button></dialog><hr/><button type={"button"} className={"btn"} id={"printbill"}>{"Print or save PDF"}</button><p>{"Sample only. No live payments."}</p>
</aside></div>
</div>
</>}