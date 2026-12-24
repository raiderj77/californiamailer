# EDDM service workflow: Dec 23, 2026
Status: draft, no pricing/availability/checkout change, no production release. Competitor prices are observed marketing offers, not audited transactions.

## Service design
- Statewide dedicated EDDM: one business, campaign-by-campaign written quote. Separate entry from shared interest, with clear statewide reach.
- Monterey County shared: one local mailing at a time, no blanket mail dates or live inventory. North Salinas remains the specific existing 6×11 $199 pilot, not countywide pricing.
- Optional structured quote fields in a separate reviewed change: desired city/ZIP; known carrier-route IDs; residential or residential+business; approximate quantity and size or help me choose; print-ready or needs artwork; preferred in-home window (estimate only). Existing /quote payload remains intact here. No new private data or upload requirement.
- Operator obtains actual dated USPS route IDs/counts, checks whole route and recipients, actual piece weight/dimensions, postal eligibility, rates, preparation/print fees, tax/shipping/labor, and distinct Retail or commercial entry plan. Confirm quantities in writing; no fabricated map. USPS retail rate Oct 4, 2026 is $0.260. BMEU/nonprofit depends on permit/eligibility and current quote.
- Quote written summary with quantities, geography, artwork/revisions, full costs, validity, estimated schedule, refund/terms; no payments or reservation until owner confirms terms, economics, availability and approved workflow.
- Proof: both card sides, readable offer, USPS indicia/addressing, verified QR destination, vendor production specs. Obtain signed approval; retain final proof and owner-approved invoice/payment evidence before printing.
- USPS preparation: use verified routes, correct addressing/indicia and entry, required facing slips, bundling, paperwork, and proof of actual acceptance. Acceptance is not delivery or ROI. Post-mail follow-up separates inquiries, qualified leads, sales and margin.

## Acceptance matrix for separate workflow and this rate fix
| Case | Expected |
| --- | --- |
| Mobile statewide dedicated quote, Monterey shared inquiry, other California ZIP | Correct separate service; no shared slot/date/availability promised; no payment. |
| Optional route IDs blank or entered, invalid/malformed input | Quote remains nonbinding; no counts or status fabricated; existing payload and privacy contract tested without real submit. |
| Verified route source unavailable/stale | Fail closed; official USPS link/manual checked plan; no fabricated route or price. |
| 2,443 pieces Retail reference | $635.18 postage alone; exact routes still unconfirmed. |
| 5,000 / 10,000 aggregate reference | $1,300/$2,600 postage alone; above 5,000 not one Retail mailing for same ZIP/day. |
| 6×11 vs thin 6×9 | Length >10.5 in or height >6.125 in or thickness >.25 in, <=3.3 oz; all other flats eligibility checked. |
| BMEU / nonprofit | No fixed quote without verified carrier/vendor rate and eligibility; nonprofit not Retail. |
| $1,500 cost, $199/spot, discount 0% vs 10% | 8 vs 9 spots; if only 8 spots with 10% discount, not feasible. Use rounded integer cents per net slot: $1,253.70 exactly fits 7 at 10% ($1,253.71 does not); $1,701.45 exactly fits 9 at 5% ($1,701.46 does not). At $204.85/spot and 30% discount, rounded net per spot is $143.40; $1,434 exactly fits 10 ($1,434.01 does not). Half-up decimal and fractional print costs use exact integer arithmetic. |
| Blank cost or quantity, fractional counts, negative/nonfinite costs, invalid discount/capacity, zero net price | Preserve raw input, hide total for invalid inputs; explicit zero costs/sold spots allowed, no infinite break-even. |
| Artwork proof rejected or edited after approval | No print until final proof approved. |
| Payment, postal acceptance and outcome | Only after owner authorization; no charge/reservation/live submission test. Evidence distinguishes acceptance, delivery status and sales. |

## Source references
- USPS Notice 123 https://pe.usps.com/text/DMM300/Notice123.htm ; USPS DMM 143 https://pe.usps.com/text/dmm300/143.htm ; preparation DMM 145 https://pe.usps.com/text/dmm300/145.htm ; official route tool https://eddm.usps.com/eddm/select-routes.htm
- California Ventura https://3dayprints.com/eddm-mailing-quote/ (lean optional route/quantity/artwork/date inquiry plus proof).
- San Diego https://bestdirectmail.com/eddm/printing (route count, size, proof, bundled mail house quote; 6.25×9 5k $2,034, 10k $3,951 posted).
- https://eddm.com/ (map, estimate, proof and tracking).
- https://localad.io/?card=shared (ZIP, shared threshold, solo fallback).
- https://www.spotlightcommunityoutreach.com/about and /howitworks (Jan 2027 $275 promo for approx. 10k Santa Cruz or Watsonville; 6.5×12 card; no evidence Monterey same terms).
- https://www.sfbayhcc.com/community-mailer ($450/~5k, $800/~10k advertised; avoid contradictory payment timing).
- https://www.postcardmania.com/case-studies/real-estate/valparaiso-in/ (supplier-reported repeat order; not audited financial evidence).

## Release gate
This draft limits code to internal reference accuracy and no-data fallback. No public quote schema or checkout edits. Separate mobile/desktop signed-out and internal synthetic readback, build, unit tests and CI on exact SHA required. No merge/deploy or scope expansion without review. Do not treat competitor offers as proven customer demand or copy materials.
