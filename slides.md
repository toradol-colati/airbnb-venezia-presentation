<!-- .slide: class="title" -->

# Improve Airbnb's perception

## Problem, symptoms, evidence, solutions

DDCSTA · EM1418 · Ca' Foscari University of Venice · 2026/27

Toraldo, Morka, Chen


Note:
Thread of the deck: the problem as given → symptoms and problem formulation → nine questions → what the data say → six proposals.

---

<!-- .slide: class="split hero" -->

## Over-tourism

![Line chart: residents of the historic centre of Venice, 174,808 in 1951, 47,625 in 2025](assets/fig/residents.svg)
<span class="figsrc">Source: Comune di Venezia, residents' register, historic centre (quartieri 1–2) at 31/12.</span>

![Bar chart: visitors a day, optimum for the city 52,111 against an actual average of 60,000–82,000](assets/fig/visitors.svg)
<span class="figsrc">Source: Bertocchi et al. (2020), p. 8 (optimum); Ianniello & Cánoves (2022), p. 178: 22–30 million visitors a year ÷ 365 [deduction].</span>

Note:
The assignment cites Battino (2025): "from 174,000 residents in 1951 to fewer than 49,000 in 2025". Replaced with the Comune's series (reports/02_residents/r1_historic_centre.csv).
Removed from the slide (assignment sources, not verified): Tour Leader Venice (2025), short lets reduce long-term housing and raise rents (covered with peer-reviewed literature in "Direct symptoms (1/2)"); Somers Cocks (2021), a 2017 regional law allows ATER to sell 828 public homes, which "will almost certainly" end up let on Airbnb and similar sites: a 2021 prediction [to verify].

---

## The CEO's question

> How to be better perceived by the Municipality and inhabitants, without diminishing the value proposition?
>
> Should we reduce short-let listings?

<p style="margin-top: 1.6em">We have no direct measure of perception: scraping social media is not feasible due to legal and platform constraints, and doing it on a single platform would give incomplete results.</p>

---

<!-- .slide: class="section" -->

## 1 · Symptoms linked to short-term rentals

Direct symptoms<br>
Web of symptoms<br>
Problem formulation

---

<!-- .slide: class="small" -->

## Direct symptoms: homes converted into short-term tourist rentals

- **Tourist beds:** 8,249 → 49,260 in the historic centre, 2008–2019 (+497%): tourist capacity grew six-fold in eleven years (Bertocchi & Visentin, 2019, p. 1).
- **Airbnb's exposure:** 13.1 listings per 100 residents in the historic centre, 27.9 in San Marco: density more than doubles in the core (Inside Airbnb, Sep 2026; Comune di Venezia, 31/12/2025).
- **Professional supply:** 83.3% of listings are entire homes, and 67.0% of these belong to hosts with 2+ listings: mostly whole flats run as a business, not a room let by a resident (Inside Airbnb, Sep 2026).
- **Whole buildings:** at least 63 in the centre where one host lets 3+ entire homes, 245 listings: conversion goes building by building, not only flat by flat (Inside Airbnb, Sep 2026).
- **Short stays:** 82.1% of listings accept 1–2 nights: these homes serve quick tourist turnover, not residents [deduction].

<p class="after-list">The literature links these dynamics to the shift of the housing stock from residents to tourists (Celata & Romano, 2022; Salerno & Russo, 2022; Zanini, 2017).</p>

Note:
Moved from the slide: in 2019 San Marco had about 3 tourist beds per resident (Bertocchi & Visentin, 2019, p. 7). Entire homes of hosts with 6+ listings: 38.2%. 42% of listings show 271–365 available days over the next year (availability, not occupancy).
Whole buildings: same host, 3+ entire homes at the same point (coordinates rounded to about 10 m). A lower bound: listings are placed up to 150 m from the address, so homes of one building can fall at different points; 322 hosts have 3+ entire homes in the centre. Table: reports/q5_problem_listings/p1_symptoms.csv (src/12_problem_listings.py).
Calendar: it does not separate booked nights from nights blocked by the host, so the 42% measures availability, not occupancy.
Literature (draft wording): converting homes into short-term rentals displaces residents directly and shrinks the housing available to them.

---

<!-- .slide: class="chart" -->

## Web of symptoms

![Diagram: the symptoms of the symptom slides in four columns, rules, Airbnb supply and guests, tourist load, effects on the city. Unused power leaves only registration rules, which let professional supply grow and codes be shared; professional supply adds tourist beds and Airbnb's exposure; beds and tourist gentrification feed each other and push residents out; peaks, fed by day-trippers and by seasonal supply, push residents out and raise waste; day-trippers and Airbnb guests use the heritage that owners keep up alone, which the tourist tax partly funds](assets/fig/web.svg)

Note:
How to read it: left to right, from the rules to Airbnb's supply and guests (the shaded column, the part Airbnb can act on), to the tourist load, to the effects on the city.
Solid arrows, stated in a source cited on the symptom slides: tourist beds ↔ tourist gentrification, both ways (Zanardi, 2020: they "feed off each other"); tourist gentrification → crowding-out of residents (Zanardi, 2020: low-income residents leave first); peaks → crowding-out of residents (Baldin, Bertocchi & Camatti, 2025: for a time); peaks → urban waste (Greco, Cenciarelli & Allegrini, 2018: arrivals raise collection costs); day-trippers → upkeep of private heritage (Tattara, 2017, p. 2: visitors use Venice without paying its costs; Cornes & Sandler, 1996, ch. 8: the owner pays alone); guests already pay → upkeep of private heritage (DLgs 23/2011, art. 4: part of the tourist tax goes to heritage, indirectly).
Dashed arrows, [deduction]: power unused → rules in force (with no limit by area, only registration applies); rules in force → professional supply (registration does not cap supply) and → shared codes (no check that a code identifies one home); professional supply → tourist beds and → Airbnb's exposure; supply that comes and goes ↔ peaks (supply opens for the season and adds to the peak); short stays → urban waste (more turnover, more arrivals); day-trippers → peaks and → commercial monoculture; Airbnb guests stay overnight → upkeep of private heritage (they use it too); crowding-out of residents ↔ commercial monoculture (fewer residents, fewer neighbourhood shops; fewer shops, a city harder to live in).
Dotted lines, no direction: whole buildings are part of professional supply; the count of Airbnb's exposure varies with supply that comes and goes; Airbnb guests stay overnight, so they pay the tourist tax; Airbnb's exposure → crowding-out of residents is the link the criticism assumes, tested in Q3.
Orange dots: symptoms seen in Inside Airbnb data and not in the literature we read; figures in reports/q5_problem_listings/p1_symptoms.csv (src/12_problem_listings.py).

---

<!-- .slide: class="cards" -->

## Problem formulation: Airbnb is seen as taking homes from the city and giving nothing back

### A · Which listings, not how many
The Municipality and residents see Airbnb as a driver of the residential emptying of the historic centre, because a large share of its supply is entire homes run by multi-listing hosts. Overcrowding, instead, depends mainly on day-trippers. For Airbnb, then, the problem is **not how many listings it has but which ones**: how to reduce or transform the part of its supply that fuels the housing criticism, in a way the Municipality and residents can see, without losing the guest demand and host income that make up its value proposition.

### B · Taking from the city without giving back
Airbnb's guests enjoy a heritage that private owners keep up alone, and they do not pay for it. Airbnb is then seen as **taking from the city without giving back** [deduction], a cost that regulators may soon make it pay.

Note:
In the rest of the deck the drafts play different roles: A decides which listings to measure (Q4, Q5 and Q6, proposals 1–3); B motivates proposal 5 (Q9). B merges two earlier drafts: "internalize the externality" (its housing part is draft A) and "give back to the city" (the checkout is a solution, now in proposal 5).
Causes considered and not chosen as the problem: the income gap (tourists pay more than residents, with less hassle; not tested, no rent data), Airbnb's own design (ranking and fees that reward professional listings; not tested, no platform data), concentration (where listings are, not how many; Q3, Q8) and Airbnb as accelerator of an older decline rather than its cause (Q3 finds no clear displacement by locality, consistent with it). Draft A is professionalisation plus weak enforcement, which Airbnb controls and the data can test (Q1, Q4, Q5; Q6, Q7).

---

<!-- .slide: class="section" -->

## 2 · What the data say

Nine data-analysis questions; how each was done, and Q2, in the backup slides

---

## Methods at a glance

| Symptom | Question | Method and data | Kind of evidence; check against chance |
|---|---|---|---|
| Airbnb's exposure | Q1 · Is Airbnb's supply shrinking, and where? | Counts by zone; survival of listing ids (Inside Airbnb Venice, 11 snapshots, Aug 2019 – Sep 2026) | Descriptive; all listings online, not a sample |
| Tourist beds | Q2 · How many tourist beds per resident? | Tourist beds ÷ residents of the same territory (Comune di Venezia, 2019–2023) | Descriptive; official counts, not a sample |
| Crowding-out of residents | Q3 · Do localities with more listings lose more residents? | Cross-section OLS, zone fixed effects (51 localities, Comune di Venezia; Inside Airbnb Aug 2019) | Association; placebo 2001–2011, 5,000 permutations |
| Market dynamics | Q4 · Which listings carry Airbnb's value, and what does each cut cost? | Price (OLS) and demand (Poisson) models; removal scenarios (Inside Airbnb Venice, Sep 2026) | Model estimate, upper bound; confidence intervals |
| Professional supply | Q5 · Do guests rate problem listings lower? | Rating: OLS and two matchings (Inside Airbnb Venice, Sep 2026) | Association; confidence intervals |
| Regulatory gap | Q6 · Does the national code (CIN) already remove listings? | Logit of exit on licence status (Inside Airbnb, Dec 2024 – Dec 2025; six cities) | Association; same model in six cities |
| Regulatory gap | Q7 · What did a ban on new short lets do in Florence? | Triple difference (Poisson): Florence vs 5 cities, inside vs outside, before vs after (Inside Airbnb; UNESCO perimeter) | Comparison with cities without a ban; each city as placebo (rank p) |
| Concentration during peaks | Q8 · How does Airbnb demand move around events? | Event study on weekly reviews; calendars within listing (Inside Airbnb, Venice and 5 cities) | Comparison across years and cities; Carnival dates of other years |
| Upkeep of private heritage | Q9 · Can donations at the Airbnb checkout fund private heritage restoration? | Break-even: share of bookings that must donate per yearly target (Inside Airbnb Venice, Sep 2026; literature) | Arithmetic; the unknown rate is reversed, not estimated |
| Overcrowding (day-trippers) | Did the access fee move visitors to overnight stays? | Triple difference on monthly reviews (Inside Airbnb, six cities, Apr–Jul 2022–2026) | Not informative; each city as placebo (rank p) |

<p class="figsrc">Bookings and revenue are Inside Airbnb model estimates (reviews ÷ 0.5 × average stay × price), not observed data.</p>

Note:
Scripts in src/ (03–09, 11, 12).
Moved from the table: housing prices and rents, "Do short lets raise house prices and rents?": not feasible, OMI values need Fisconline and the GitHub copy cannot be checked; no analysis run.
Inside Airbnb model (Data assumptions): bookings = reviews ÷ 0.5; nights = bookings × average stay (3 nights where no city figure exists; minimum stay if longer), at most 70% of the year; revenue = nights × price.
Venice snapshots up to Sep 2025 are third-party copies on GitHub, checked against Dec 2025: ids unique; host_id agrees in 97–99% of common ids; for Sep 2025 (no host_id) first_review agrees in 97.8% and host_since in 99.8%. Commits and sha256 in docs/sources.md.
Listing coordinates are up to 150 m from the address.
Conventions: exit = a listing id missing from a later snapshot (removal, pause or re-listing); CI = 95% confidence interval; historic centre = quartieri 1–2, as in the residents' register.
Robust (HC1) intervals throughout; with six cities they are too narrow, so for Q7 and the access fee the placebo comparison is the test. Q3, Q5 and Q6 are associations, not effects.
Symptoms not turned into questions, for lack of data: urban waste, commercial monoculture, tourist gentrification, and the symptoms still open in the draft.

---

<!-- .slide: class="split" data-kicker="Q1 · Has the number of Airbnb listings in Venice fallen since 2019, and where?" -->

## Since 2019 total supply is flat (−0.7%): fewer listings in the centre, more on the mainland

### Results
- The total did not fall: 8,907 listings in Aug 2019, 8,844 in Sep 2026 (−0.7%). The low of Dec 2022 (7,275, after COVID) has been recovered.
- It moved: the historic centre lost 433 listings (6,681 → 6,248, −6.5%); the mainland gained 259 (+15%) and the estuary 111 (+22%).

![Line chart: Airbnb listings by zone, Aug 2019 to Sep 2026. Historic centre 6,681 to 6,248; mainland 1,730 to 1,989; estuary 496 to 607](assets/fig/supply.svg)

**For the CEO:** supply in the centre is not shrinking by itself, so waiting does not change how residents see Airbnb. In the last year the fastest growth came from hosts with 21+ listings (+14.8%, against +3.0% overall), the profile that critics point to [deduction]. If Airbnb wants a visible change in the centre it has to act itself, starting there (proposal 3).

Source: Inside Airbnb, Venice, 11 snapshots. The dip in Mar 2026 reflects scraping coverage, not exits.

Note:
Other results: survival of the Aug 2019 listing ids, followed by id: 30.9% of the Aug 2019 listings are still online: 37.4% for single-listing hosts, 23.6% for hosts with 21+ listings. Hosts with 21+ listings: 1,030 → 1,182 listings, Sep 2025 – Sep 2026 (+14.8%; all listings +3.0%). 35.4 listings per 1,000 inhabitants, second to Florence (37.6) among six Italian cities.

---

<!-- .slide: class="split" data-kicker="Q3 · Do localities with more Airbnb listings lose more residents?" -->

## Within each zone, localities with more listings did not lose more residents in 2019–2025; the result rests on San Marco

### Results
- Placebo 2001–2011, before Airbnb: no association, as expected (+0.002 points a year).
- 2019–2025: localities with more listings lost residents more slowly, not faster: +0.063 percentage points a year of resident change for each extra listing per 100 residents (CI 0.026 to 0.100; p = 0.024).
- Without San Marco, the locality with the most listings, the association is no longer significant (+0.042; p = 0.25).

![Scatter plots by zone: listings in Aug 2019 per 100 residents of 2001 against yearly resident change 2019–2025. In the historic centre, San Marco has the most listings and the smallest loss](assets/fig/displacement.svg)

**For the CEO:** the data neither prove nor rule out that Airbnb pushes residents out. Airbnb should not argue in public that it does not: the result rests on San Marco alone, and the centre loses residents in every period. Measurable actions on supply (proposals 1–3) persuade more than this argument [deduction].

Source: Comune di Venezia (residents by locality); Inside Airbnb, Aug 2019. The comparison is within zones.

Note:
Change in listings 2019–2026 and change in residents: no association (p = 0.61). COVID years (2020–2022, tourism stopped): the yearly panel and the 2019–2022 differences disagree.
Weighted by residents: +0.084 (CI 0.039 to 0.130; p = 0.001); without San Marco +0.069 (p = 0.15). One SD of exposure = +0.26 points a year.
COVID panel 2012–2025: 2020–2022 +0.059 (CI 0.012 to 0.106; p = 0.032), without San Marco +0.022 (p = 0.54). Differences 2019–2022, weighted: −0.690 (CI −0.965 to −0.415; p = 0.002), in the direction of displacement; unweighted −0.266 (p = 0.43).
Tables: reports/a1_residents/ (src/04_a1_residents.py).

---

<!-- .slide: class="split" data-kicker="Q4 · Which listings carry Airbnb's value, and what would each cut cost?" -->

## Removing low-revenue listings costs little; removing multi-listing hosts' entire homes costs more

### Results
- The quarter of entire homes that earn least: 17.9% of listings, 1.4% of host revenue.
- Entire homes of hosts with 21+ listings: 15.2% of listings, 17.6% of revenue; with 6+ listings: 31.8% and 32.6%.
- Max 2 entire homes per host: 31.6% of listings, 25.9% of revenue. A 120-night cap removes no listing but 30.4% of revenue.

![Bar chart: share of centre listings removed and of estimated revenue lost in six scenarios](assets/fig/scenarios.svg)

**For the CEO:** cutting listings does not have one price. The cheap cuts (little-used homes) remove many listings and little value, but they are not the homes critics point to. The cuts that hit multi-listing hosts are the visible ones and cost 18–33% of host revenue at most; part of that demand can move to the listings that remain. Proposal 2 takes the cheap cut, proposal 3 the visible one.

Source: Inside Airbnb, Venice, 16/09/2026, historic centre. Host revenue is a model estimate; losses are upper bounds.

Note:
The bottom 50% of entire homes earn 10.9% of host revenue. For the same features, hosts with 21+ listings charge 23.9% more (CI 20.4 to 27.5) and get 20.4% fewer reviews (CI −26.7 to −13.5) than single-listing hosts; hosts with 6–20 listings: price +10.4%, reviews −18.7%. Nights lost in the scenarios: 1–25% of the nights still free in the remaining listings.
Scenarios, historic centre, maximum loss (listings removed; entire homes delisted per 100 residents; bookings lost; host revenue lost; nights lost as share of free nights):
- Entire homes of hosts with 21+ listings: 948 (15.2%); 2.0; 10.9%; 17.6% (€32.6M); 9%.
- Entire homes of hosts with 6+ listings: 1,985 (31.8%); 4.2; 25.0%; 32.6% (€60.3M); 25%.
- Max 2 entire homes per host, keeping the best 2: 1,977 (31.6%); 4.2; 22.1%; 25.9% (€47.9M); 23%. Keeping 2 at random: 33.7% of host revenue.
- Never showed a code in four snapshots, or inactive: 359 (5.7%); not counted; 1.8%; 2.5% (€4.6M); 2%.
- Cap of 120 nights a year: no listing removed; 35.5% of bookings; 30.4% (€56.2M); 20%.
- Lowest-revenue quarter of entire homes (online since Dec 2025, minimum stay up to 30 nights): 1,117 (17.9%); not counted; 1.3%; 1.4% (€2.5M); 1%.
Tables: reports/a6_value_segments/ (src/03_a6_value_segments.py).

---

<!-- .slide: class="split" data-kicker="Q5 · Do guests rate the listings critics point to lower than similar ones?" -->

## Guests rate problem listings 0.11 points lower than similar ones; three methods agree

### Results
- On a 1–5 scale: regression −0.11 (CI −0.13 to −0.09), nearest-neighbour matching −0.12, propensity score −0.11.
- Rated 4.9 or more: 25.8% of problem listings, 38.7% of the others.
- By type: hosts with 21+ listings −0.12, codes shown by different hosts −0.16; whole buildings +0.03, not worse.

![Dot plot: rating gap of problem listings, about −0.11 with three methods; by type −0.12, +0.03 and −0.16](assets/fig/problem_rating.svg)

**For the CEO:** the listings critics point to are not the ones guests like best, so acting on them puts little of the guest experience at risk. They are not cheap in money: at higher prices they earn 23.2% of estimated host revenue in the sample. Acting on them costs revenue, not reputation with guests (proposal 3) [deduction].

Source: Inside Airbnb, Venice, 16/09/2026, historic centre; guest ratings as published; 95% confidence intervals.

Note:
Median price per night: €328 for problem listings, €252 for the others (no controls). Estimated nights and revenue, regression: −34 nights a year (CI −39 to −28) and −€5,355 a year (CI −7,963 to −2,747); both are Inside Airbnb model estimates from reviews, so they repeat Q4's fewer reviews and are not separate evidence.
Robustness (OLS, rating): entire homes only −0.105; hosts with 10+ listings instead of 21+ −0.122; Jun 2026 snapshot −0.132.
Tables: reports/q5_problem_listings/ (src/12_problem_listings.py).

---

<!-- .slide: class="split" data-kicker="Q6 · Does the national registration code (CIN) already remove listings, and how?" -->

## Listings without the national code left 3.5 times as often as those with it (35.2% vs 10.0%)

### Results
- Of the listings online in Dec 2024, by Dec 2025 left: 10.0% of those with a CIN, 19.8% with a regional code only, 35.2% with an empty field, 43.9% with other text.
- For listings alike in host size, type, zone, activity and price, the odds of leaving are 3.84 times higher with an empty field than with a CIN (CI 3.33 to 4.43).

![Bar chart: share of Dec 2024 listings no longer online in Dec 2025, by licence field: CIN 10.0%, regional code only 19.8%, empty 35.2%, other text 43.9%](assets/fig/code_exits.svg)

**For the CEO:** the national code is already clearing non-compliant listings, partly through Airbnb's own removals: Airbnb can show the Municipality that it applies the rules in force, at low cost (proposal 1). One weak spot to close before critics find it: 486 listings without a code switched to 31-night stays, which fall outside the short-let rules [to verify].

Source: Inside Airbnb, Venice, Dec 2024 and Dec 2025.

Note:
Listings showing a CIN: 68.2% (Dec 2024), 92.0% (Dec 2025), 91.2% (Sep 2026). 507 listings switched to a minimum stay of exactly 31 nights: 486 had an empty field, 1 had a CIN. Whether the switch is the hosts' choice or a platform rule is [to verify]. No-code listings also exit more in Florence, Rome and Bologna; not in Milan or Naples.
CIN obligation: art. 13-ter DL 145/2023; text and date in force [to verify].
Listings with a minimum stay of 31+ nights: 0.1% (2019–2022), 0.5% (Dec 2024), 6.9% (Sep 2025), 4.0% (Sep 2026).
Odds ratios, no code vs code, Dec 2025 → Sep 2026: Venice 1.47 (CI 1.2 to 1.8), Florence 1.33, Rome 1.39, Bologna 1.63; Milan 1.03, Naples 1.0.
Tables: reports/a5_compliance/ (src/06_a5_compliance.py).

---

<!-- .slide: class="split" data-kicker="Q7 · What did a ban on new short lets in the historic centre do to supply?" -->

## Florence: after the ban, the share of new listings in the centre fell within the range of cities without a ban

### Results
- Share of new listings opened in the centre: Florence 74.9% (2022) → 65.4% (2025).
- It fell in cities without a ban too: from 61.2% → 54.4% (Naples) to 32.1% → 18.8% (Rome).
- Florence's change is within the range of the other cities (rank p 0.67 and 0.33): no effect that can be told apart from chance.

![Line chart: share of new listings in the centre, index 2022 = 100, 2016 to 2025; Florence highlighted, five other cities in grey](assets/fig/florence.svg)

**For the CEO:** a ban on new short lets, the rule Venice could adopt, leaves existing listings in place: inside Florence's area they grew from 6,726 (Dec 2021) to 8,706 (Dec 2025), with the ban in force only from May 2025. So far it shows no clear effect on new listings either. Airbnb has little to fear from such a ban, and residents would see little change from it; what changes supply is a rule on the existing stock (proposal 3) [deduction].

Source: Inside Airbnb; new listings by year of first review; Comune di Firenze (UNESCO perimeter).

Note:
Listings inside the area: 65–67% of the city's listings throughout. No jump in density at the border; no shift to the ring just outside (+0.1%; CI −13.6 to 15.9). Exits Dec 2021 – Dec 2025: 51.4% inside vs 63.9% beyond 2 km; Venice shows a similar gap without a ban.
Triple difference (Florence vs five cities, inside vs beyond 2 km): +30.4% (CI 8.8 to 56.2) for 2023Q3–2025Q1 and +40.8% (CI 17.4 to 68.9) from 2025Q2; with each other city in place of Florence, −29.6% to +69.2% and −23.4% to +59.0%: Florence's estimates fall inside these ranges (rank p 0.67 and 0.33; minimum possible with 6 cities 0.17). Robust CIs treat quarters as independent and are too narrow, so the comparison with the other cities is the test.
Density: about 3,200 listings per km² in the core, 426 and 324 in the two 100 m bands across the border; jump −141 (CI −783 to 501).
Exits before the ban (end 2020 → Dec 2021): 29.3% inside, 28.3% beyond 2 km. Venice, Aug 2019 → Dec 2022: 51.5% of centre listings and 65.5% of mainland listings missing.
Extension to nine outer zones from June 2026 [to verify on the resolution of 4/6/2026].
Tables: reports/a3_florence/ (src/05_florence.py).

---

<!-- .slide: class="split" data-kicker="Q8 · How does Airbnb demand move around big events?" -->

## Airbnb demand peaks with Carnival (+60.7% the week before) and is booked months ahead

### Results
- Venice reviews against the five cities: +31.0% two weeks before Shrove Tuesday, +60.7% one week before (CI 40.0 to 84.6), +46.4% in Carnival week.
- The week after, back to normal: +5.8%, not significant.
- With Carnival moved to other dates the peak disappears (p = 0.010).

![Event study: Venice reviews against five cities, weeks −3 to +3 around Shrove Tuesday, with 95% confidence intervals; peak +60.7% one week before](assets/fig/carnival.svg)

**For the CEO:** Airbnb's demand piles up on the peaks residents complain about, and Airbnb sees them coming: in Dec 2025, 20.2 more points of Carnival nights were already unavailable in the centre. These are the data the Municipality lacks to manage peaks, since daily overnight stays are not published. Sharing them costs almost nothing and puts Airbnb on the side of the solution (proposal 4).

Source: Inside Airbnb, review dates, Carnival 2015–2019 and 2022–2026; calendars of Dec 2025.

Note:
Calendars, historic centre, Dec 2025: Carnival +20.2 points of nights unavailable (base 29.2%); Biennale opening +22.6 points (base 37.9%). Film Festival, estuary: +11.5 points in Dec 2025, +19.4 in Jun 2026. Redentore, historic centre: +1.7 points (Dec), +5.6 (Jun). Film Festival, historic centre: +3.8 (Dec), +15.2 (Jun). Mainland, Carnival: +11.6 (Dec).
Whether the Municipality holds daily data on overnight stays is [to verify].
Tables: reports/a8_events/ (src/07_a8_events.py).

---

<!-- .slide: class="split" data-kicker="Q9 · Can voluntary donations asked at the Airbnb checkout fund private heritage restoration?" -->

## Donations at checkout: €47,000–182,000 a year at €5; Airbnb's match doubles it

### Results
- Ceiling, if every booking gave €5: €1.18M a year; €2.37M with Airbnb matching 1:1.
- At the donation rates seen elsewhere (4.0–15.4% of bookings): €47,000–182,000 a year at €5; €95,000–364,000 with the match.
- A target of €50,000 a year needs 4.2% of bookings to donate €5, or 2.1% with the match: inside the band seen elsewhere.
- Above about €180,000 a year at €5 (€360,000 with the match), the share needed leaves that band.

![Line chart: share of bookings that must donate against the yearly amount to raise, for €1 and €5 per donation, with and without Airbnb matching 1:1; grey band at 4.0%–15.4%](assets/fig/guest_fund.svg)

**For the CEO:** the checkout reaches every guest at the moment of paying. Donations alone make a small fund; Airbnb's match doubles it for about €182,000 a year (0.10% of estimated host revenue in the centre) and gives Airbnb a visible contribution at low cost [deduction]. The real donation rate is unknown: Airbnb can measure it on its own checkout first.

Source: break-even method from Toraldo (2026); Inside Airbnb, Venice, 16/09/2026 (bookings, model estimate); Bertacchini et al. (2010); DellaVigna et al. (2012).

Note:
Pilot to measure the rate (thesis, section 4.5): in a random sample of centre listings the request is shown at checkout, in the others it is only displayed on the listing page; the difference gives the effect of the guaranteed contact.
At €1 per donation: ceiling €236,644 a year (€473,288 with the match); €9,466–36,393 a year at the rates seen elsewhere (€18,932–72,787 with the match).

---

<!-- .slide: class="section" -->

## 3 · Solutions

---

<!-- .slide: class="package" -->

## Our data-driven innovative strategies package

<p class="pkg-sub">6 data-driven solutions</p>

<div class="pkg"><div class="pkg-box"><div class="pkg-side less"><div class="pkg-head">Taking less</div><span class="pill">Reduce listings · possible revenue impact</span><div class="pkg-cards"><div class="pcard"><span class="ico"><svg viewBox="0 0 24 24"><path d="M4 8V5h3M17 4h3v4M20 16v4h-3M7 20H4v-4"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/></svg></span><div class="num">01</div><div class="name">Verify codes with the Municipality</div><span class="tag">Regulatory gap</span><div class="metrics"><b>45</b><span>Listings removed (centre)</span><b>0.05%</b><span>Host revenue at risk</span></div></div><div class="pcard"><span class="ico"><svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/></svg></span><div class="num">02</div><div class="name">Low-earning homes to 31+ night stays</div><span class="tag">Homes converted to short lets</span><div class="metrics"><b>1,117</b><span>Listings removed (centre)</span><b>1.4%</b><span>Host revenue at risk</span></div></div><div class="pcard"><span class="ico"><svg viewBox="0 0 24 24"><path d="M3 21h18"/><path d="M5 21V4h10v17"/><path d="M15 9h4v12"/><path d="M8 8h1M11 8h1M8 12h1M11 12h1M8 16h1M11 16h1"/></svg></span><div class="num">03</div><div class="name">City rule: max 2 entire homes per host</div><span class="tag">Crowding-out of residents</span><div class="metrics"><b>1,977</b><span>Listings removed (centre)</span><b>25.9%</b><span>Host revenue at risk</span></div><div class="band">The only real cut · needs city rule</div></div></div></div><div class="pkg-side back"><div class="pkg-head">Giving back</div><span class="pill">Data &amp; heritage · high goodwill</span><div class="pkg-cards"><div class="pcard"><span class="ico"><svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/></svg></span><div class="num">04</div><div class="name">Share peak data</div><span class="tag">Peaks</span></div><div class="pcard"><span class="ico"><svg viewBox="0 0 24 24"><path d="M3 21h18M5 18h14"/><path d="M4 9h16L12 4z"/><path d="M6 9v9M10 9v9M14 9v9M18 9v9"/></svg></span><div class="num">05</div><div class="name">Restoration funding at checkout</div><span class="tag">Upkeep of private heritage</span></div></div></div><div class="pkg-side more"><div class="pkg-head">Earning more</div><span class="pill">Off-peak revenue</span><div class="pkg-cards"><div class="pcard"><span class="ico"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 15h2M14 15h2"/></svg></span><div class="num">06</div><div class="name">Fill the low season</div><span class="tag">Seasonal peaks</span><div class="metrics"><b>26.1%</b><span>Stays in Nov–Mar (5 of 12 months)</span><b>€1.85M</b><span>Host revenue per +1% of stays (max)</span></div></div></div></div></div><div class="pkg-ceo"><div class="lab">For the CEO</div><div class="sub">Key takeaways</div><ul><li>Should we reduce listings? Yes, but which ones, not how many; and giving back is what we expect to change how Airbnb is seen [deduction].</li><li>Filling the low season is the one that earns: each extra point of yearly stays there is worth up to €1.85M of host revenue.</li></ul></div></div>

Source: Inside Airbnb, Venice, 16/09/2026, historic centre; host revenue €185M a year (model estimate), losses are upper bounds; 06: reviews by month, Sep 2025–Aug 2026, gain is an upper bound. The groups overlap, so the figures do not add up.

Note:
Analyses each proposal draws on: 1, Q4 and Q6; 2, draft A, Q4 and Q6; 3, draft A, Q1, Q4, Q5 and Q7; 4, Q8; 5, draft B, Q9; 6, Q8 and the monthly profile of stays.
Proposal 1: 45 short lets now (36 never showed a code, 9 show one but are dormant); 314 more to check against the Municipality's register (222 with stays of 31+ nights, 92 B&B and hotel rooms); 2.5% of host revenue if all 359 go.
Proposal 3: 4.2 entire homes delisted per 100 residents; €47.9M of host revenue. Proposal 2: €2.5M.
Proposal 5: Airbnb's match is about €0.18M a year at €5 and a 15.4% donation rate (0.10% of host revenue).
If the Municipality acts first with a change of use above 120 nights a year (art. 37-bis), modelled as a cap: no listing removed, 30.4% of host revenue (€56.2M) [deduction]; see proposal 3.
Order, by dependency (from the removed slide): 1 and 4 first, no prerequisites, they open a channel with the Municipality; 2 needs the checked list from 1 and an offer for 31+ night stays; 3 needs the channel from 4, so the rule binds all platforms; 5 after a checkout pilot that measures the donation rate; 6 after 4, so the peak data keep new stays off days already full [deduction].
Proposal 6: November to March hold 26.1% of stays in the centre; +1% of yearly stays = 2,366 bookings, up to €1.85M; ceiling (every month below average raised to the average) +15.6% of stays, 36,838 bookings, up to €28.8M.

Limits (from the removed slide "Limits and open points"): Estimates: occupancy and host revenue come from Inside Airbnb's model; scenario losses are upper bounds (no booking moves to other listings). Not measured: perception of Airbnb (so "better perceived" in the proposals is a deduction); the share of guests who would donate at the checkout; whether removed homes go to residents; demand for stays of 31+ nights; rents (no data). To verify: CIN obligation and its dates (art. 13-ter DL 145/2023); access-fee days in 2024 and 2026; whether the 31-night switch is a host choice or a platform rule; Florence's June 2026 extension; adoption of the October 2024 short-let rules; whether art. 37-bis allows a per-host cap; whether the Municipality holds daily data on overnight stays; the 30-day limit of a short let (art. 4 DL 50/2017). Not computed: combined effect of proposals 1–3. To complete: symptoms left open in the draft (decline of the destination, lagoon, mobility, economic fragility, social conflict, heritage).
From the removed slide "What could not be tested": access fee, triple difference on monthly reviews, Venice vs other cities, Apr–Jul 2024–2026: −3.4% (CI −8.1 to 1.5), inside the placebo range (−4.7% to +5.9%; rank p 0.50), not informative (reports/a9_access_fee/). House prices and rents: OMI values need Fisconline; the GitHub copy cannot be checked. Missing data: daily overnight stays and day-trippers (not public), Inside Airbnb snapshots of other cities before 2025 (on request), actual bookings (AirDNA, Airbnb: paid or private).

---

<!-- .slide: class="cards long" -->

## References

### Literature
- Baldin, Bertocchi & Camatti (2025). *Tourism Economics*, 31(5), 984–1005.
- Bertocchi, Camatti, Giove & van der Borg (2020). *Sustainability*, 12(2), 512.
- Bertocchi & Visentin (2019). *Sustainability*, 11(24), 6937.
- Catalanotti (2023). *European Spatial Research and Policy*, 30(1), 123–143.
- Celata & Romano (2022). *Journal of Sustainable Tourism*, 30(5), 1020–1039.
- Minoia (2017). In *Tourism in the City*, 261–274. Springer.
- Russo (2002). *Annals of Tourism Research*, 29(1), 165–182.
- Salerno (2022). *City*, 26(2–3), 519–541.
- Salerno & Russo (2022). *Journal of Sustainable Tourism*, 30(5), 1040–1059.
- Zanini (2017). *Journal of Cultural Heritage Management and Sustainable Development*, 7(2), 164–178.
- Toraldo (2026). *Valutazione ex-ante del civic crowdfunding per il patrimonio privato a Venezia*. Bachelor's thesis, Università degli Studi Roma Tre.
- Thesis strand (proposal 5, Q9, sources cited in Toraldo, 2026): Agrawal, Catalini & Goldfarb (2013); Ahlfeldt et al. (2017); Baumol & Bowen (1966); Bertacchini, Santagata & Signorello (2010), FEEM Nota di Lavoro 11.2010; Cornes & Sandler (1996); DellaVigna, List & Malmendier (2012), *QJE*, 127(1), 1–56; Lazrak et al. (2014); Samuelson (1954); Tattara (2017).
- To complete: Gotham (2005); Greco, Cenciarelli & Allegrini (2018), *Journal of Cleaner Production*, 177, 62–68; Ianniello & Cánoves (2022); Somers Cocks (2021); Tour Leader Venice (2025); van der Borg, Costa & Gotti (1996); Zanardi (2020).

### Data, laws and press
- Inside Airbnb: listings, calendars and reviews for Venice, Florence, Rome, Milan, Naples and Bologna; Data assumptions.
- Comune di Venezia: residents by locality, 2001–2025; Annuario del Turismo 2023; press release, 24/10/2024.
- Comune di Firenze: perimeter of the UNESCO site.
- Regione Veneto: tourist arrivals and overnight stays, January–July 2026.
- DL 50/2022, art. 37-bis; DL 145/2023, art. 13-ter; DLgs 23/2011, art. 4, as amended by DL 23/2026.
- Airbnb Newsroom, 20/11/2024. Il Post, 9/7/2023, 31/7/2024, 6/5/2025, 27/5/2026. La Nuova Venezia, 8/6/2026.


---

<!-- .slide: class="section" -->

## 4 · Backup slides

Other symptoms, methods and proposals in detail, for questions

---

<!-- .slide: class="small" -->

## Direct symptoms: waste, peaks and seasonal supply

- **Urban waste:** more tourist arrivals and nights raise waste-collection costs (68 Italian municipalities; Greco, Cenciarelli & Allegrini, 2018): in Venice collection goes by boat and handcart.
- **Peaks:** Carnival, the Biennale, the Film Festival and weekends draw visitors and push residents out for a time (Baldin, Bertocchi & Camatti, 2025).
- **Supply that comes and goes:** 1,244 listings went offline from Dec 2025 to Mar 2026, 576 were back by Sep: part of the supply opens only for the season (Inside Airbnb, four snapshots).

<!-- To complete: Decline of the destination from the perspective of the tourists themselves: … -->

Note:
Also moved: collection is door to door at set times. The Municipality applies the access fee only on peak days.
Moved from the slide: the costs that rise are those of collecting paper, mixed recyclables and general waste (Greco, Cenciarelli & Allegrini, 2018). The short-let rules of October 2024 require hosts to give guests waste-sorting bags marked with the accommodation's code (Comune di Venezia, 24/10/2024) [adoption to verify]. Baldin, Bertocchi & Camatti (2025) use 2022 mobile-phone data.
Supply that comes and goes, whole municipality: the other 668 did not come back by Sep 2026 (exits, or listings missed by the Mar 2026 scrape, 7,865 listings). Dormant listings: 74 in the centre online since Dec 2025, with no review in 12 months and the calendar fully open; they swell the count, not the use. Table: reports/q5_problem_listings/p1_symptoms.csv (src/12_problem_listings.py).

---

<!-- .slide: class="small" -->

## Indirect symptoms: tourist gentrification and upkeep of private heritage

- **Crowding-out of residents:** −13% in the historic centre, 2008–2019, down to 47,625 at the end of 2025: the decline goes on (Bertocchi & Visentin, 2019, p. 1; Comune di Venezia).
- **Commercial monoculture:** restaurants +160%, shops +4%, 2008–2019: neighbourhood shops give way to businesses for visitors (Bertocchi & Visentin, 2019, p. 1; Catalanotti, 2023).
- **Tourist gentrification:** gentrification and touristification "feed off each other": low-income residents leave first (Zanardi, 2020).
- **Upkeep of private heritage:** the owner pays for the upkeep of the historic building, everyone who walks past enjoys it, visitors included (Cornes & Sandler, 1996, ch. 8; Tattara, 2017, p. 2), Airbnb guests too [deduction]; restoration costs rise with wages (Baumol & Bowen, 1966): upkeep falls short of what the city needs.

<!-- To complete: Lagoon and water fauna (environmental): … · Urban mobility: … · Economic fragility of the city: … · Social conflict and anti-tourism movements: … · Preservation of heritage: … -->

Note:
Moved from the slide: large cultural events also push residents out temporarily (Baldin, Bertocchi & Camatti, 2025). Tourist gentrification and loss of sense of place: Gotham (2005), Minoia (2017), Salerno (2022).
Upkeep of private heritage, moved from the slide: public tax credits do not reach most private heritage; the Art Bonus tax credit covers public heritage only. Private heritage is a local public good produced together with the owner's private good (Cornes & Sandler, 1996, ch. 8).
Also moved: the value of heritage is real: each extra listed building within 50 m raises house prices by 0.24% (Lazrak et al., 2014); prices are 1.6% higher just outside conservation areas, within 100 m (Ahlfeldt et al., 2017). Venice's free-riding problem is larger than in other cities of art (Tattara, 2017, p. 2). Restoration by licensed restorers: DLgs 42/2004, art. 29. Tax breaks cover listed buildings only.
Sources from Toraldo (2026), bachelor's thesis (ch. 1–2), listed in docs/sources.md; page numbers to re-read on the originals.

---

<!-- .slide: class="cards long" -->

## Other symptoms: overcrowding and governance

### Overcrowding
- **Day-trippers drive it:** 83.1% of visitors in 1992 (Russo, 2002; van der Borg, Costa & Gotti, 1996, pp. 312–314).
- **Airbnb guests stay overnight:** of the symptoms, the one least tied to Airbnb [deduction].

### Regulatory gap
- **Power unused:** since 2022 the Municipality can limit short lets by area (art. 37-bis, DL 50/2022); the 2024 regulation does not appear to have been approved (La Nuova Venezia, 8/6/2026).
- **Rules in force:** only registration duties (CIR, CIN, SCIA, guest registration, tourist tax): they identify hosts, they do not limit supply.
- **Shared codes:** 276 centre listings show a CIN that another host also shows: the code does not always identify one home [to verify] (Inside Airbnb, Sep 2026).
- **Guests already pay:** part of the tourist tax and access fee goes by law to heritage (DLgs 23/2011, art. 4), but indirectly.

Note:
Shared codes: 89 codes used by 2+ different hosts. Codes on 2+ listings of the same host (1,559 listings, 531 codes in all) are left out: rooms of one B&B share a code, and listings are placed up to 150 m from the address, so distance does not prove different homes. Table: reports/q5_problem_listings/p1_symptoms.csv (src/12_problem_listings.py).
Also moved: about 7.16 million visitors in 1992. Art. 37-bis also allows requiring a change of use above 120 nights a year. DLgs 23/2011, art. 4, as amended by DL 23/2026.
Moved from the slide: optimum 52,111 visitors a day and 22–30 million a year against a capacity of 19 million (shown on the Over-tourism slide). In 1992, 89.4 visitors per resident, the highest among European cities of art (van der Borg, Costa & Gotti, 1996). January–July 2026, Venice Local Tourism System: 3,669,180 arrivals and 8,103,044 overnight stays (85.5% foreigners), 2.21 nights per stay (Regione Veneto).

---

<!-- .slide: class="cards method" -->

## Q1 · Has the number of Airbnb listings in Venice fallen since 2019, and where?

<p class="from">From the symptom: Airbnb's exposure.</p>

### Data
- Inside Airbnb, 11 snapshots, Aug 2019 – Sep 2026, whole municipality. Each snapshot is the list of all listings online on that day.

### How the analysis works
Inside Airbnb takes a picture of every listing online on a given day. In each of the 11 pictures we count the listings in the historic centre, on the mainland and in the estuary, and follow the three counts over time. If the total falls, supply shrank; if the total is flat while one zone falls and another grows, supply moved.

Each listing keeps the same id, so we can also follow the listings of Aug 2019 and see how many are still online today, and by type of host.

These are counts of every listing, not a sample: there is no sampling error, so no statistical test is needed.

### Limits
- Levels depend on scraping coverage (Mar 2026: 7,865 listings).
- Snapshots up to Sep 2025 are third-party copies.
- A missing id can be a pause or a re-listing.

Note:
Same-season changes: +11.9% Dec 2022 → Dec 2024; +5.7% Dec 2024 → Dec 2025; +3.0% Sep 2025 → Sep 2026. Historic centre, Sep 2025 → Sep 2026: 845 exits and 960 entries.
Tables: reports/x_extra/x4_stock.csv, x4b_same_season.csv, x5_survival.csv, x1_flows.csv, x3_benchmark.csv (src/09_extra_panel.py).

---

<!-- .slide: class="cards method" -->

## Q2 · How many tourist beds are there per resident, on the same territory?

<p class="from">From the symptom: tourist beds.</p>

### Data
- Tourist beds: Comune di Venezia, Annuario del Turismo 2023, hotel and non-hotel beds in the "Città storica", which includes Murano, Burano and Torcello (pp. 17, 90), 2019–2023.
- Residents of the same territory: residents' register at 31/12, Municipalità 1 (quartieri 1, 2, 5, 6).

### How the analysis works
The complaint we test is that the historic city has as many tourist beds as residents. For each year we take the tourist beds counted by the Municipality (hotels and all other accommodation, Airbnb included) and divide them by the residents living on the same territory. A ratio of 1.00 means one tourist bed for every resident; above 1, beds outnumber residents.

The two counts must cover the same area. The Municipality's beds of the "Città storica" include Murano, Burano and Torcello, so the residents must include those islands too; dividing by the residents of the centre alone would inflate the ratio.

These are official counts, not a sample, so there is nothing to test statistically.

### Limits
- Beds measure capacity, not occupancy: an empty bed still counts.
- The territory changes the ratio: with the residents of quartieri 1–2 only, 2023 gives 1.23. Bertocchi & Visentin count 49,260 beds in the historic centre in 2019, on a different perimeter.

Note:
Table: reports/a1_residents/a10_1_official_beds.csv (src/04_a1_residents.py).

---

<!-- .slide: class="split" data-kicker="Q2 · How many tourist beds are there per resident, on the same territory?" -->

## About one tourist bed per resident in the historic city since 2019 (1.08 in 2023)

### Results
- 2019: 59,373 tourist beds and 59,569 residents, one bed per resident (1.00).
- 2023: 60,638 beds and 56,164 residents (1.08): beds +2.1%, residents −5.7%.
- 2021, tourism stopped by COVID: non-hotel beds fell by 6,281 (−15.5%), yet residents still fell by 865.

![Line chart: tourist beds and residents of Municipalità 1, 2019 to 2023; beds per resident 1.00, 1.03, 0.93, 1.00, 1.08](assets/fig/beds_residents.svg)

**For the CEO:** the residents' complaint that there are as many tourist beds as residents is confirmed by the Municipality's own data: Airbnb cannot dismiss it as a matter of perception. In 2021 fewer tourist beds did not stop residents leaving, so cutting listings alone is unlikely to bring residents back [deduction]; what Airbnb can change is how its share of these beds is used (proposals 2 and 3).

Source: Comune di Venezia, Annuario del Turismo 2023 (beds, "Città storica"); residents of Municipalità 1 at 31/12.

Note:
Inside Airbnb listings on the same territory: 6,789 (Aug 2019), 6,489 (Aug 2020), 5,737 (Dec 2022). Listings are not beds: Airbnb's share of the beds is not measured.
Table: reports/a1_residents/a10_1_official_beds.csv (src/04_a1_residents.py).

---

<!-- .slide: class="cards method" -->

## Q3 · Do localities with more Airbnb listings lose more residents?

<p class="from">From the symptom: crowding-out of residents.</p>

### Data
- Residents at 31/12, 2001–2025, of the 51 localities with at least 300 residents in 2001: 9 in the historic centre, 9 in the estuary, 33 on the mainland (Comune di Venezia).
- Airbnb listings in each locality in Aug 2019 (Inside Airbnb), per 100 residents of 2001: the locality's "exposure" to Airbnb.

### How the analysis works
If Airbnb pushes residents out, the localities where listings are densest should lose residents fastest. For each of the 51 localities we take its listings per 100 residents (2019) and its yearly change in residents (2019–2025), and check whether the two move together.

Two precautions keep the comparison fair. We compare only localities of the same zone, centre with centre and mainland with mainland, because the centre has been losing residents for decades for reasons older than Airbnb (zone fixed effects, OLS). And we hold constant each locality's trend in 2001–2011, so a place that was already emptying is not counted as Airbnb's doing.

Two checks follow. The placebo runs the same comparison on 2001–2011, when Airbnb did not exist: it should find nothing. Against chance, we shuffle the listings among localities of the same zone 5,000 times; the p-value is the share of shuffles that give a result as strong as the real one.

### Limits
- 51 units and one cross-section: an association, not an effect; effects within a locality are not excluded.
- San Marco slowed from −1.63% a year (2001–2011) to −0.45% (2019–2025), possibly because decades of losses left the least mobile residents [deduction].

Note:
Weighted by residents: +0.084 (CI 0.039 to 0.130; p = 0.001); without San Marco +0.069 (p = 0.15). One SD of exposure = +0.26 points a year.
COVID panel 2012–2025: 2020–2022 +0.059 (CI 0.012 to 0.106; p = 0.032), without San Marco +0.022 (p = 0.54). Differences 2019–2022, weighted: −0.690 (CI −0.965 to −0.415; p = 0.002), in the direction of displacement; unweighted −0.266 (p = 0.43).
Tables: reports/a1_residents/ (src/04_a1_residents.py).

---

<!-- .slide: class="cards method" -->

## Q4 · Which listings carry Airbnb's value, and what would each cut cost?

<p class="from">From the symptom: Airbnb's market dynamics; draft A ("which listings, not how many").</p>

### Data
- Inside Airbnb, historic centre, Sep 2026: 6,248 listings with price, size, host and reviews.
- Inside Airbnb's model estimates per listing: 236,644 bookings and €185M of host revenue a year in total.

### How the analysis works
Not every listing weighs the same in Airbnb's value. Inside Airbnb estimates how many bookings each listing gets and how much it earns; we add these estimates up by group (for example the quarter of entire homes that earn least, or the homes of hosts with 21+ listings) to see where the revenue sits.

Then we simulate cuts. For each possible rule (a cap per host, a cap on nights, removing listings that never showed a code or are unused) we remove the listings it hits and add up the bookings and revenue they carry. No guest is assumed to move to another listing, so the figure is the largest possible loss; to see whether guests could move, we compare the nights lost with the nights still free in the listings that remain.

Last, which hosts do guests prefer? Among listings alike in size, type, location and rating, we compare hosts with one listing and hosts with many on price (OLS on log price, 7,815 listings) and on reviews (Poisson, 5,949 listings), with 95% confidence intervals.

### Limits
- Revenue and occupancy are model estimates.
- Reviews measure demand only if review rates are equal across hosts.
- Removing a little-used listing does not necessarily return a home to residents.

Note:
Hosts with 6–20 listings: price +10.4%, reviews −18.7%.
Scenarios, historic centre, maximum loss (listings removed; entire homes delisted per 100 residents; bookings lost; host revenue lost; nights lost as share of free nights):
- Entire homes of hosts with 21+ listings: 948 (15.2%); 2.0; 10.9%; 17.6% (€32.6M); 9%.
- Entire homes of hosts with 6+ listings: 1,985 (31.8%); 4.2; 25.0%; 32.6% (€60.3M); 25%.
- Max 2 entire homes per host, keeping the best 2: 1,977 (31.6%); 4.2; 22.1%; 25.9% (€47.9M); 23%. Keeping 2 at random: 33.7% of host revenue.
- Never showed a code in four snapshots, or inactive: 359 (5.7%); not counted; 1.8%; 2.5% (€4.6M); 2%.
- Cap of 120 nights a year: no listing removed; 35.5% of bookings; 30.4% (€56.2M); 20%.
- Lowest-revenue quarter of entire homes (online since Dec 2025, minimum stay up to 30 nights): 1,117 (17.9%); not counted; 1.3%; 1.4% (€2.5M); 1%.
Tables: reports/a6_value_segments/ (src/03_a6_value_segments.py).

---

<!-- .slide: class="cards method" -->

## Q5 · Do guests rate the listings critics point to lower than similar ones?

<p class="from">From the symptom: professional supply; draft A ("which listings, not how many").</p>

### Data
- Inside Airbnb, historic centre, Sep 2026: 5,159 active listings (a review in the last 12 months) with a guest rating, entire homes and private rooms.
- 1,188 "problem listings", defined by how they are run, not by results: hosts with 21+ listings, 3+ entire homes of one host at the same point (a building), or a national code shown by different hosts.

### How the analysis works
Critics point at professional supply. If guests liked these listings best, cutting them would hurt Airbnb's value proposition; if guests rate them lower, they matter less to it. So we compare the guest rating of each problem listing with that of listings alike in type, size, age, minimum stay and locality.

We compare like with like in three ways: a regression with these controls and locality fixed effects (OLS); pairing each problem listing with the most similar listing in the same locality (nearest-neighbour matching); pairing listings with the same predicted chance of being a problem listing (propensity score). If the three agree, the result does not hinge on one method.

The rating is the outcome because guests give it; bookings and revenue are derived from review counts.

### Limits
- An association among similar listings: other differences in quality are not observed.
- Buildings are a lower bound (coordinates up to 150 m from the address).

Note:
Adapted from a group member's analysis (regression, matching, propensity score), re-run on the historic centre with two changes: codes count only when different hosts share them, since distance between listings does not prove different homes; listing age and minimum stay added as controls.
Robustness (OLS, rating): entire homes only −0.105; hosts with 10+ listings instead of 21+ −0.122; Jun 2026 snapshot −0.132.
Tables: reports/q5_problem_listings/ (src/12_problem_listings.py).

---

<!-- .slide: class="cards method" -->

## Q6 · Does the national registration code (CIN) already remove listings, and how?

<p class="from">From the symptom: regulatory gap.</p>

### Data
- The licence field of every Venice listing, Aug 2019 – Sep 2026 (Inside Airbnb): national code (CIN), regional code only, other text, or empty.
- Dec 2024 and Dec 2025 snapshots, before and after the CIN obligation: 8,043 listings.
- The same field in Florence, Rome, Milan, Naples and Bologna, Dec 2025 → Sep 2026.

### How the analysis works
Since 2025 every short let must show the national code (CIN). If the rule bites, listings without it should disappear faster. We take the listings online in Dec 2024, read their licence field, and mark those no longer online in Dec 2025 as exits; then we compare the share of exits in each group (CIN, regional code only, other text, empty).

Listings without a code may also differ in other ways: inactive, cheap, or run by large hosts, and they could leave for those reasons. So we compare listings that are alike in host size, type, zone, activity and price (logit model). The result says how many times higher the odds of leaving are without a code (odds ratio, with a 95% confidence interval).

The same model in five other Italian cities shows whether the pattern is specific to Venice.

### Limits
- Codes are self-declared and not verified; 170 listings with a CIN in Dec 2025 show an empty field in Sep 2026.
- The empty field also covers B&B and hotel rooms (99 active in the centre).
- Airbnb announced the removal of listings without a CIN in 2025 (Newsroom, 20/11/2024): the exits mix hosts' choices and Airbnb's removals.

Note:
CIN obligation: art. 13-ter DL 145/2023; text and date in force [to verify].
Listings with a minimum stay of 31+ nights: 0.1% (2019–2022), 0.5% (Dec 2024), 6.9% (Sep 2025), 4.0% (Sep 2026).
Odds ratios, no code vs code, Dec 2025 → Sep 2026: Venice 1.47 (CI 1.2 to 1.8), Florence 1.33, Rome 1.39, Bologna 1.63; Milan 1.03, Naples 1.0.
Tables: reports/a5_compliance/ (src/06_a5_compliance.py).

---

## Q6 · Model specification

| Element | Specification |
|---|---|
| Sample | 8,043 Venice listings online in Dec 2024, hotel rooms excluded |
| Response | exit: 1 if the listing is no longer online in Dec 2025, 0 otherwise |
| Model | logit; robust standard errors (HC1) |
| Regressor of interest | licence field in Dec 2024: regional code only, other text, empty; reference group: CIN (IT027042…) |
| Controls | host size (1, 2–5, 6–20, 21+ listings); entire home (yes/no); zone (historic centre, estuary, mainland); active (a review in the last 12 months); log price (missing set to the median, with a flag) |
| Exits | CIN 10.0% of 5,503; regional code only 19.8% of 505; other text 43.9% of 82; empty 35.2% of 1,953 |
| Odds ratios vs CIN | empty 3.84 (CI 3.33 to 4.43); regional code only 2.42 (CI 1.90 to 3.09); other text 6.08 (CI 3.85 to 9.62); all p < 0.001 |
| Switch to 31+ nights | 486 of 1,300 empty-field listings (37.4%), against 1 of 5,002 with a CIN (listings online in both snapshots) |
| Other cities | Dec 2025 → Sep 2026, no code vs code: Venice 1.47, Florence 1.33, Rome 1.39, Bologna 1.63; Milan 1.03 and Naples 1.0, not significant |

Note:
Other cities: controls are active, entire home, host with 6+ listings, calendar open all year (the Dec 2025 snapshot has no prices), so the odds ratios are not comparable with the Dec 2024 model.
Tables: reports/a5_compliance/c4_exit_rates.csv, c4_exit_logit.csv, c5_to31.csv, c2_exit_logit.csv (src/06_a5_compliance.py).

---

<!-- .slide: class="cards method" -->

## Q7 · What did a ban on new short lets in the historic centre do to supply?

<p class="from">From the symptom: regulatory gap. It is the kind of rule Venice's Municipality can adopt (art. 37-bis).</p>

### Data
- Inside Airbnb, Florence: end 2020, Dec 2021 (before the ban), Sep 2025 – Sep 2026. Venice, Rome, Milan, Naples and Bologna, without a ban, for comparison.
- The ban: no new short lets inside Florence's UNESCO perimeter (Comune di Firenze); adopted Jul 2023, annulled by the TAR, re-approved Jul 2024, in force May 2025 (Il Post).
- New listings dated by their first review.

### How the analysis works
Venice can ban new short lets in its historic centre; Florence already did, inside its UNESCO perimeter. We ask whether, after the ban, fewer new listings opened inside the perimeter than outside it.

A plain before/after comparison is not enough: new listings may have fallen everywhere, for reasons unrelated to the ban. So we take three differences at once: inside vs beyond 2 km from the perimeter, before vs after the ban, Florence vs five cities without a ban (triple difference, Poisson). Only a change that appears in Florence's centre, after the ban, and not in the other cities is credited to the ban.

Against chance, we pretend each of the other cities had the ban: if Florence's result is not more extreme than theirs, it cannot be told apart from chance (rank p). We also check whether hosts moved just outside the border.

### Limits
- One snapshot before the ban, during the post-COVID rebound.
- The other cities have no snapshots before 2025.
- Coordinates are up to 150 m from the address; new listings count only those still online.

Note:
Triple difference (Florence vs five cities, inside vs beyond 2 km): +30.4% (CI 8.8 to 56.2) for 2023Q3–2025Q1 and +40.8% (CI 17.4 to 68.9) from 2025Q2; with each other city in place of Florence, −29.6% to +69.2% and −23.4% to +59.0%: Florence's estimates fall inside these ranges (rank p 0.67 and 0.33; minimum possible with 6 cities 0.17). Robust CIs treat quarters as independent and are too narrow.
Density: about 3,200 listings per km² in the core, 426 and 324 in the two 100 m bands across the border; jump −141 (CI −783 to 501).
Exits before the ban (end 2020 → Dec 2021): 29.3% inside, 28.3% beyond 2 km. Venice, Aug 2019 → Dec 2022: 51.5% of centre listings and 65.5% of mainland listings missing.
Extension to nine outer zones from June 2026 [to verify on the resolution of 4/6/2026].
Tables: reports/a3_florence/ (src/05_florence.py).

---

## Q7 · Model specification

| Element | Specification |
|---|---|
| Sample | new listings by quarter of first review, 2016Q1–2026Q1, without 2020–2021 (COVID); only listings still online in Sep 2026 |
| Cities | Florence (ban) against Rome, Milan, Naples, Bologna and Venice (no ban) |
| Areas | inside: Florence's UNESCO perimeter; in the other cities a circle of the same area around the Pantheon, Duomo, Spaccanapoli, Piazza Maggiore and Rialto. Far: more than 2 km outside. The band in between is left out |
| Response | number of new listings per city, area and quarter |
| Model | Poisson; robust standard errors (HC1), too narrow with 6 cities |
| Regressors of interest | Florence × inside × 2023Q3–2025Q1 (announcement, adoption, re-approval); Florence × inside × from 2025Q2 (in force) |
| Fixed effects | city × area (usual level); city × quarter (shocks to a whole city); area × quarter (shocks to all centres) |
| Check against chance | each of the other 5 cities in turn plays Florence; rank p = share of the 6 cities with an effect at least as large in absolute value; minimum 1/6 = 0.17 |
| Results | 2023Q3–2025Q1: +30.4% (CI 8.8 to 56.2), other cities −29.6% to +69.2%, rank p 0.67. From 2025Q2: +40.8% (CI 17.4 to 68.9), other cities −23.4% to +59.0%, rank p 0.33 |
| Stock inside Florence's area | 6,726 (Dec 2021) → 8,706 (Dec 2025) |

Note:
Tables: reports/a3_florence/f2_ddd.csv, f2_entry_panel.csv, f5_1_stock.csv (src/05_florence.py).

---

<!-- .slide: class="cards method" -->

## Q8 · How does Airbnb demand move around big events?

<p class="from">From the symptom: concentration during peak periods.</p>

### Data
- Inside Airbnb review dates, Venice and five comparison cities (Florence, Rome, Milan, Naples, Bologna); Carnival 2015–2019 and 2022–2026, COVID years left out.
- Venice calendars captured in Dec 2025 and Jun 2026: for each listing and night, whether it is still available.

### How the analysis works
Residents complain about peaks, and the largest is Carnival. Inside Airbnb does not publish stays, but it publishes the date of every review, and guests review shortly after their stay: reviews stand in for stays.

We compare Venice reviews in the weeks around Carnival with the same weeks of the year in five other cities, which have no Carnival of that size; this removes the normal seasonal pattern (event study with city × week-of-year and city × year fixed effects, 95% confidence intervals). Against chance, we rerun the model with Carnival moved to the dates of other years: a real peak must be larger than these false ones (p-value).

The calendars show how early the peak is visible: months before the event, we compare within each listing the nights already unavailable on event dates with nearby nights on the same weekday.

### Limits
- Reviews approximate stays.
- "Unavailable" includes nights blocked by hosts.
- Without hotel data, whether Airbnb amplifies peaks more than other accommodation is unknown.

Note:
Redentore, historic centre: +1.7 points (Dec), +5.6 (Jun). Film Festival, historic centre: +3.8 (Dec), +15.2 (Jun). Mainland, Carnival: +11.6 (Dec).
Tables: reports/a8_events/ (src/07_a8_events.py).

---

## Q8 · Model specification: event study on weekly reviews

| Element | Specification |
|---|---|
| Data | review dates, Venice and Florence, Rome, Milan, Naples, Bologna; 2015–2019 and 2022–2026 (reviews to Aug 2026) |
| Response | log(1 + reviews in the week), per city and week |
| Regressors of interest | 7 dummies: Venice × week k from the week of Shrove Tuesday (47 days before Easter), k = −3 to +3 |
| Other regressors | the same 7 weeks for all cities |
| Fixed effects | city × week of the year (seasonality); city × year (growth) |
| Model | OLS; robust standard errors (HC1) |
| Check against chance | 100 runs giving each year the Carnival dates of another year; p = (1 + runs at least as large) ÷ 101, minimum 0.010 |
| Results | −3: +11.9% (CI −4.8 to 31.5); −2: +31.0% (CI 11.4 to 54.1); −1: +60.7% (CI 40.0 to 84.6); 0: +46.4% (CI 28.8 to 66.2); +1: +5.8% (CI −7.0 to 20.3); +2: +0.3%; +3: +0.7% |
| Placebo p | 0.010 for weeks −2, −1 and 0; 0.030 for week −3 (its CI includes 0); 0.54 for week +1 |

Note:
Reviews come a few days after the stay, so weeks −2 to 0 are Carnival itself. Table: reports/a8_events/e1_carnival.csv (src/07_a8_events.py).

---

## Q8 · Model specification: calendars

| Element | Specification |
|---|---|
| Data | Venice calendars captured in Dec 2025: 6,165 listings in the historic centre, each future night available or not |
| Response | night unavailable (booked or blocked by the host) = 1, otherwise 0 |
| Regressor of interest | Carnival night (12–17 Feb 2026) = 1; compared with nights on the same weekdays within 3 weeks before and after |
| Model | OLS within listing (listing fixed effects), weekday dummies; standard errors clustered by listing |
| Results | Carnival +20.2 points (CI 19.4 to 21.0) on a base of 29.2%; Biennale opening +22.6 points (base 37.9%) |

Note:
Table: reports/a8_events/e2_booking_pace.csv (src/07_a8_events.py).

---

<!-- .slide: class="cards method" -->

## Q9 · Can voluntary donations asked at the Airbnb checkout fund private heritage restoration?

<p class="from">From the symptom: upkeep of private heritage.</p>

### Data
- Inside Airbnb, Sep 2026: 236,644 estimated bookings a year in the historic centre (reviews ÷ 0.5, model estimate). One request per booking.
- Donation rates from other settings: 4.0% of Italian museum-goers report having donated to arts and culture institutions (Bertacchini et al., 2010, p. 9); 15.4% of those who opened the door to a door-to-door fundraiser gave (DellaVigna et al., 2012, Table I).

### Why voluntary donations
- Upkeep of private heritage is a local public good paid for by the owner alone, at a cost that rises over time (Baumol). Subsidies, bargaining (Coase), benefit taxes (Samuelson, 1954) and regulation do not fit; voluntary contribution remains (Cornes & Sandler, 1996).

### How the analysis works
The money collected at the checkout each year is bookings × share of bookings that donate × average donation × (1 + Airbnb's match). Bookings are estimated, the donation and the match are choices; the share that donates is the only unknown, and no study has measured it at a checkout.

So we do not guess the money raised: we reverse the question. For each yearly target, what share of bookings would have to donate to reach it (break-even)? We compare that share with the rates seen in other settings, 4.0% and 15.4%: a target that needs a share inside this band is plausible, one that needs more is not.

At the checkout every guest sees the request and pays in the same transaction: only the decision to donate is unknown. Arithmetic on all bookings, not a sample: nothing to test.

### Limits
- Bookings are a model estimate; a booking can have several guests.
- The comparators come from other settings: order of magnitude only. The 4% is past giving reported in a phone survey, not a response to a request.
- The owners' share is set by rule [to decide]; the target is what remains.

Note:
Why voluntary donations, in full: no measure of the external benefit for a subsidy; no identifiable counterparts for a bargain (Coase); taxes in proportion to benefit need people to reveal their true preferences (Samuelson, 1954); regulation imposes upkeep without paying for it.
Method from Toraldo (2026), bachelor's thesis, ch. 4 (break-even with four conversion stages: exposure, interaction, decision, payment). The thesis basin is all 3,156,000 arrivals in the historic city in 2018 (Bertocchi & Visentin, 2019, p. 5): ceiling €3.2M a year at €1 and €15.8M at €5. Airbnb's bookings in the centre are about one fourteenth of that, in different units (bookings, not arrivals).
Largest number of backers seen in 1,294 Kickstarter campaigns: 16,000 (Jin et al., 2026). Art Bonus, 2014–2024: €1 billion, over 44,300 donations, public heritage only (Ministero della Cultura, 2024).
Stated willingness of Venice visitors: 71.1% willing to donate, mean €4.34 a year, median €1 (Marzetti Dall'Aste Brandolini & Disegna, 2012); stated rates overstate actual giving (Italian museum-goers: 32.7% willing to donate, 4% report having donated to culture; Bertacchini et al., 2010, p. 9).
Tables: reports/q8_guest_fund/ (src/11_guest_fund.py).

---

<!-- .slide: class="cards long" -->

## Proposal 6 · Fill the low season

### What Airbnb does
- Brings guests to the centre from November to March, when its listings are mostly free: winter events and experiences with the Municipality, lower prices suggested to hosts for empty nights, those dates first in search.
- Uses the peak data of proposal 4 so that no stays are added on days already full. Removes no listing.

### Why it improves perception
- More overnight guests when the city is empty and its shops are quiet, none added on peak days: Airbnb spreads tourism instead of concentrating it [deduction].

### What it gains Airbnb
- Each extra point of yearly stays in the centre: 2,366 bookings, up to €1.85M of host revenue a year.
- Ceiling, every month below average raised to the average: +15.6% of stays (36,838 bookings), up to €28.8M.

### What it rests on
- Stays by month, Sep 2025–Aug 2026: November to March (5 of 12 months) hold 26.1%; May 12.2%, December 4.0%.
- Q8: Carnival, in February, raises Venice reviews by 46.4% in its week against five cities. In Dec 2025 only 29.2% of the February nights near Carnival were already unavailable.

### Risks
- More tourists over the year: the Municipality may read it as more tourism; it needs proposal 4 and no growth on peak days.
- Not measured whether Airbnb can move demand: the access-fee test was not informative.
- Gains are upper bounds (€782 per booking on average; winter prices are lower) and are host revenue, not Airbnb's.
- A new winter event can become a new peak.

Note:
Reviews stand in for stays: a review comes a few days after the stay, so some stays fall in the month before. "Low season" = months with fewer stays than the average month, a rule set after seeing the monthly profile. Mainland and estuary are even more seasonal (op1_monthly_share.csv).
Tables: reports/off_peak/ (src/13_off_peak.py).

---

## Q9 · Break-even specification

| Element | Specification |
|---|---|
| Formula | yearly money F = N × c × d × (1 + m); share needed for a target: c* = F ÷ (N × d × (1 + m)) |
| N, requests a year | 236,644 bookings in the historic centre, Sep 2026 (Inside Airbnb model: reviews ÷ 0.5); one request per booking |
| c, share that donates | unknown, never measured at a checkout. Comparators: 4.0% of Italian museum-goers report having donated to arts and culture institutions (Bertacchini et al., 2010, p. 9); 15.4% of those who opened the door to a door-to-door fundraiser gave (DellaVigna et al., 2012, Table I: 0.0629 ÷ 0.4090) |
| d, average donation | €1 or €5: a choice |
| m, Airbnb's match | 0 or 1 euro per euro donated: a choice |
| Ceiling, c = 100% | €236,644 a year at €1, €1,183,220 at €5; doubled with the match |
| At c = 4.0–15.4% | €1: €9,466–36,393 (with the match €18,932–72,787). €5: €47,329–181,967 (with the match €94,658–363,934) |
| Targets | €50,000: c* 4.2% at €5, 2.1% with the match, 21.1% at €1. €100,000: c* 8.5% at €5, 4.2% with the match |
| Airbnb's cost | the match: €181,967 a year at €5, 1:1 and c = 15.4%; 0.10% of €185M estimated host revenue in the centre |

Note:
Tables: reports/q8_guest_fund/q8_1_basins.csv, q8_2_caps.csv, q8_3_required.csv (src/11_guest_fund.py).

---

<!-- .slide: class="cards long" -->

## Proposal 1 · Verify codes with the Municipality

### What Airbnb does
- Checks the codes of its centre listings against the Municipality's register, starting with those it cannot confirm.
- 45 short lets (1–30 nights): 36 never showed a code in four snapshots (only 9 reviewed in the last 12 months), 9 show one but are dormant (no review in 12 months, calendar fully open). Removed unless the code is valid.
- Then 222 listings with stays of 31+ nights (is a code required?), 92 B&B and hotel rooms with an empty licence field, and 276 listings whose CIN another host also shows.
- Publishes the verified count together with the Municipality.

### Why it improves perception
- The Municipality sees Airbnb enforce the rules already in force and share a number it can check, instead of announcing removals nobody can verify [deduction].

### What it costs Airbnb
- The 45 short lets: 0.05% of estimated host revenue.
- If all 359 went: 2.5% (€4.6M), almost all from the 92 rooms. Shared codes: not estimated.

### What it rests on
- Q6: listings without a code already leave 3.5 times as often as those with one (an association): few are left, so the value is the verified count, not the cut [deduction].

### Risks
- Codes are self-declared: without the Municipality's register the check is partial.
- Airbnb already announced removals for 2025: little news value unless the count is verified.

Note:
Split of the 359 by minimum stay: 45 listings with 1–30 nights, of which 36 never showed a code and 9 show one but are dormant (€0.09M, 0.05% of host revenue); 222 with 31+ nights (€0.39M, 0.21%); 92 with minimum stay not recorded, B&B and hotel rooms with calendar not captured, 81.8% of the group reviewed in the 30 days before the snapshot (€4.08M, 2.2%). Table: reports/a6_value_segments/a6_6_s4_decomposition.csv.
Dormant listings (no review in 12 months, calendar fully open, online since Dec 2025): 74 in the centre, already among the 359 (src/12_problem_listings.py). Removing them cuts the count, not homes in use.

---

<!-- .slide: class="cards long" -->

## Proposal 2 · Move low-earning entire homes to stays of 31+ nights

### What Airbnb does
- Offers the 1,117 entire homes that earn least (17.9% of centre listings, €2,247 a year each) a move to monthly stays of 31+ nights, which are not short lets (art. 4 DL 50/2017: up to 30 days) [to verify].
- Only listings with a valid CIN (1,081 of them), so that the move is not the loophole seen in Q6.
- An incentive for hosts [to decide], e.g. lower fees on monthly stays.

### Why it improves perception
- Short-let listings in the centre fall by up to 17.9%, a visible number, and the homes stay in use for longer stays, e.g. students and workers [deduction].

### What it costs Airbnb
- If all switch and no monthly stay is booked: 1.3% of bookings and 1.4% of host revenue (€2.5M).

### What it rests on
- Q4: this quarter of entire homes carries 1.4% of host revenue.

### Risks
- Little-used homes may be second homes: how many go to residents or students is unknown.
- Demand for stays of 31+ nights in Venice is not measured.
- Critics may read it as relabelling rather than reducing [deduction].

Note:
Profile of the 1,117: CIN 1,081; other text 5; empty field 31; never showed a code in four snapshots 3. Table: reports/a6_value_segments/a6_7_s6_profile.csv (src/03_a6_value_segments.py).

---

<!-- .slide: class="cards long" -->

## Proposal 3 · Propose a city rule: at most 2 entire homes per host

### What Airbnb does
- Proposes to the Municipality a rule for all platforms: in the historic centre, each host may let at most 2 entire homes short-term. Narrower variant: cap only hosts with 21+ listings.
- For all platforms, because if Airbnb acted alone hosts would move elsewhere and no home would change use.

### Why it improves perception
- It hits the homes critics point to, those of multi-listing hosts, and the fastest-growing segment; and Airbnb is the one asking for it [deduction].

### What it costs Airbnb
- At most 25.9% of host revenue (€47.9M) and 22.1% of bookings; variant 17.6% (€32.6M) and 10.9%.
- This breaks the value-proposition limit unless demand moves: the nights lost are 23% (variant 9%) of the nights still free in the remaining listings [deduction].

### What it rests on
- Q1: hosts with 21+ listings +14.8% in a year (all +3.0%). Q4: for the same features they charge 23.9% more and get 20.4% fewer reviews. Q5: guests rate them 0.12 points lower.
- Not on Q3: that listings push residents out was not shown.

### Risks
- Whether art. 37-bis DL 50/2022 allows a per-host cap is [to verify].
- Housing gain uncertain; conflict with professional hosts.

Note:
Listings touched: max 2 entire homes per host, keeping each host's best 2: 1,977 entire homes (31.6% of centre listings), 4.2 delisted per 100 residents. Variant, hosts with 21+ listings: 948 (15.2%), 2.0 per 100 residents.
For comparison, a 120-night cap set by the Municipality (art. 37-bis): no listing removed, 30.4% of host revenue at risk [deduction].
Tables: reports/a6_value_segments/ (src/03_a6_value_segments.py).

---

<!-- .slide: class="cards long" -->

## Proposal 4 · Share peak data with the Municipality

### What Airbnb does
- Gives the Municipality, months ahead, the share of nights already unavailable on Airbnb by area and day, aggregated: no data on single listings or guests.

### Why it improves perception
- The Municipality runs the access fee on peak days but has no published daily data on overnight stays: Airbnb becomes a tool for managing peaks instead of a cause of them [deduction].

### What it costs Airbnb
- About nothing: no listing and no booking.
- In return: a working channel with the Municipality, needed for proposal 3.

### What it rests on
- Q8: Venice reviews +60.7% the week before Carnival; in Dec 2025 the calendars already showed Carnival (+20.2 points of nights unavailable) and the Biennale opening (+22.6).

### Risks
- Privacy: aggregates by area and day only.
- The data can be used for enforcement against hosts.
- Removes no listing: useful only together with proposals 1–3.

---

<!-- .slide: class="cards long" -->

## Proposal 5 · Restoration funding: guests donate at checkout, Airbnb matches

### What Airbnb does
- Asks every guest staying in the historic centre for a voluntary donation at checkout, on all its listings there, and matches each euro donated (e.g. 1:1).
- The money goes only to the exteriors of private historic buildings, from cleaning to full rebuilding, never to interiors: hosts cannot use it to raise their prices.
- The owners pay their share as co-owners; the Municipality, as intermediary (as in its matchfunding with Produzioni dal Basso), selects the works, holds the funds, pays by stage of work and refunds donors if a target is not met.

### Why it improves perception
- Guests give back to the city they stay in, and Airbnb is seen making a visible contribution to Venice's private heritage, without owning anything [deduction].

### What it costs Airbnb
- Its match: about €182,000 a year at €5 per donation, 1:1 and a 15.4% donation rate; 0.10% of estimated host revenue in the centre. No listing removed.

### What it rests on
- Q9: at the donation rates seen elsewhere, the checkout raises €47,000–182,000 a year at €5; the real rate is unknown.

### Risks
- A low donation rate: run a pilot on the checkout first.
- Without proposals 1–3 it reads as buying consent.
- Legal form of a donation collected by a platform [to verify]; overlap with the tourist tax, part of which already goes to public heritage.

Note:
From Toraldo (2026), bachelor's thesis (ch. 2–4 and conclusions): voluntary contribution as the remaining internalization mechanism; additionality (the fund pays only the gap between cost and the owners' share); intermediary with institutional recognition; threshold with refund for an indivisible work; collection point where a payment already happens. Comparable case: Kyoto Machiya Fund (tourists' donations plus city subsidies for traditional houses).
Tables: reports/q8_guest_fund/ (src/11_guest_fund.py).