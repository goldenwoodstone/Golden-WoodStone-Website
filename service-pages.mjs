// New service pages (Dec 9, 2026): legal basement suites, restaurant
// construction/renovation, salt cave construction. Rendered with the exact
// same markup/classes as the seoPage() pages in build.mjs (sub-hero,
// details-grid, cream process section, FAQ grid, project grid, cross-links)
// so they match the site design with no new CSS. build.mjs passes its
// helpers in; this file only adds pages, it changes nothing else.
export function buildServicePages({ page, write, img, esc, projects, projectGrid, data, tel, url }) {
  const allServices = [
    ['Legal Basement Suites in London', '/legal-basement-suites-london-ontario/'],
    ['Restaurant Construction & Renovation', '/restaurant-construction-renovation-london-ontario/'],
    ['Salt Cave Construction', '/salt-cave-construction-ontario/'],
    ['Basement Renovations in London', '/basement-renovations-london-ontario/'],
    ['Flooring Installation in London', '/flooring-installation-london-ontario/'],
    ['Vinyl Plank Flooring', '/vinyl-plank-flooring-london-ontario/'],
    ['Kitchen Renovation in London', '/kitchen-renovation-london-ontario/'],
    ['Washroom Renovation', '/washroom-renovation-london-ontario/'],
    ['Interior Demolition', '/interior-demolition-london-ontario/'],
    ['Tile Installation in London', '/tile-installation-london-ontario/'],
    ['Interior Painting in London', '/painting-london-ontario/'],
    ['Carpentry in London', '/carpentry-london-ontario/'],
    ['Framing', '/framing-london-ontario/'],
    ['Drywall', '/drywall-london-ontario/'],
    ['Residential Renovations', '/residential/'],
    ['Commercial Construction', '/commercial/'],
    ['Specialty Projects', '/specialty/'],
  ];

  function render(p) {
    const ps = (p.projects || []).map(s => projects.find(x => x.slug === s)).filter(Boolean);
    const crossLinks = allServices.filter(([, u]) => u !== '/' + p.slug + '/')
      .map(([n, u]) => `<a href="${u}">${n}</a>`).join(' · ');
    const detailsHtml = p.details.map(([h, v]) =>
      `<article class="detail"><h3>${esc(h)}</h3><p>${esc(v)}</p></article>`).join('');
    const faqHtml = p.faqs.map(([q, a]) =>
      `<article class="detail"><h3>${esc(q)}</h3><p>${esc(a)}</p></article>`).join('');
    const galleryHtml = (p.gallery && p.gallery.length)
      ? `<section class="section"><div class="wrap"><div class="section-top"><div><span class="kicker">REAL WORK, REAL PHOTOS</span><h2>${esc(p.galleryH2)}</h2></div></div><div class="project-detail-media">${p.gallery.map(([src, alt, cap]) => `<figure>${img(src, alt)}<figcaption>${esc(cap)}</figcaption></figure>`).join('')}</div></div></section>`
      : '';
    const projectsHtml = ps.length
      ? `<section class="section cream"><div class="wrap"><div class="section-top"><div><span class="kicker">REAL PROJECTS</span><h2>See our work.</h2></div><a class="subtle-link" href="/projects/">All projects &rarr;</a></div>${projectGrid(ps)}</div></section>`
      : '';
    const relatedHtml = (p.related && p.related.length)
      ? `<section class="section${ps.length ? '' : ' cream'}"><div class="wrap"><span class="kicker">READ BEFORE YOU BUILD</span><h2>Guides that go deeper.</h2><div class="details-grid">${p.related.map(r => `<article class="detail"><h3><a href="${esc(r.url)}">${esc(r.label)}</a></h3><p>${esc(r.desc)}</p></article>`).join('')}</div></div></section>`
      : '';
    const faqSchema = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })}</script>`;
    const serviceSchema = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Service', name: p.serviceName, serviceType: p.serviceType, description: p.desc, provider: { '@type': 'GeneralContractor', name: data.company, telephone: '+1' + tel, email: data.email, url }, areaServed: p.areaServed, url: url + '/' + p.slug + '/' })}</script>`;
    const body = `<section class="sub-hero"><div class="wrap sub-hero-grid"><div><span class="kicker light-kicker">${esc(p.strap)}</span><h1>${esc(p.title)}</h1><p>${esc(p.summary)}</p><a class="button button-gold" href="/contact/">Request an Estimate &rarr;</a> <a class="button button-gold" href="tel:+1${tel}">Call ${esc(data.phone)}</a><p><strong>Insured · WSIB on request · 1-year warranty · Permits filed · ★5.0 on Google</strong></p></div><div class="sub-photo">${img(p.hero, p.heroAlt, '', 'eager')}</div></div></section>`
      + `<section class="section"><div class="wrap"><div class="section-top"><div><span class="kicker">WHAT WE CAN HELP WITH</span><h2>${esc(p.detailsH2)}</h2></div></div><div class="details-grid">${detailsHtml}</div></div></section>`
      + `<section class="section cream"><div class="wrap"><span class="kicker">HOW IT WORKS</span><h2>${esc(p.processH2)}</h2><p>${esc(p.process)}</p><p>${esc(p.trustText)}</p><p>${esc(p.areaText)}</p>${p.guideHtml || ''}</div></section>`
      + galleryHtml
      + `<section class="section"><div class="wrap"><div class="section-top"><div><span class="kicker">COMMON QUESTIONS</span><h2>${esc(p.faqH2)}</h2></div></div><div class="details-grid">${faqHtml}</div></div></section>`
      + projectsHtml
      + relatedHtml
      + `<section class="section"><div class="wrap"><span class="kicker">AREAS WE SERVE</span><h2>London neighbourhoods we work in.</h2><p>Byron, Oakridge, Westmount, Lambeth, Hyde Park, Wortley Village, Old South, Old East Village, Masonville, Sunningdale, White Oaks, Summerside and all of London, Ontario — plus surrounding Southwestern Ontario communities for the right project. Free in-person estimates: call ${esc(data.phone)}.</p></div></section>`
      + `<section class="section"><div class="wrap"><span class="kicker">MORE SERVICES IN LONDON</span><h2>Other work we do.</h2><p>${crossLinks}</p></div></section>`;
    write(p.slug + '/index.html', page(p.title, p.desc, body, '/' + p.slug + '/', faqSchema + serviceSchema, p.hero));
  }

  // ---------------------------------------------------------------- legal suites
  render({
    slug: 'legal-basement-suites-london-ontario',
    title: 'Legal Basement Suites in London, Ontario',
    strap: 'LEGAL BASEMENT SUITES · LONDON, ONTARIO',
    summary: 'A legal suite is not a finished basement with a kitchenette dropped in. It is a second home under your roof — its own kitchen, bathroom, bedroom and entrance — built under a City of London permit, fire-separated from the house above, and inspected at every stage. We build them that way, start to finish. The photos on this page are a full legal basement apartment we built in London.',
    desc: 'Legal basement suites in London, Ontario — fire separation, egress, kitchen, bathroom, separate entrance, built under permit. Insured, 1-year warranty. Call 226-504-0206.',
    hero: '/assets/images/services/legal-suite-kitchenette-london.webp',
    heroAlt: 'Finished kitchenette in a legal basement apartment built by Golden WoodStone in London, Ontario',
    serviceName: 'Legal Basement Suites',
    serviceType: 'Legal basement suite / additional residential unit construction',
    areaServed: 'London, Ontario and surrounding areas',
    detailsH2: 'What makes a suite legal, not just finished.',
    details: [
      ['Fire Separation, Done as an Assembly', 'Two households need a continuous fire separation in the walls and ceiling between them. The Ontario Building Code generally asks for a 45-minute fire-resistance rating; for a house with one secondary suite there is also an accepted path using a continuous, smoke-tight barrier of 5/8-inch Type X fire-rated drywall on both sides of the separating walls and under the floor framing above. Which path your house takes gets settled on the drawings, before we build it — and every pipe, duct and wire that punches through gets fire-stopped, because one unsealed hole is exactly where the smoke goes.'],
      ['Egress Windows, Cut and Installed', 'Every floor level with a bedroom needs an emergency escape window unless a door on that level opens straight outside: at least 0.35 m² of openable area, no dimension under 380 mm, opening from inside without tools or keys, with at least 550 mm of clear space in front of it where it opens into a window well. Most original basement windows in London do not come close, so enlarging the opening means cutting the foundation. That is normal work for us — planned and permitted from day one, not discovered after the bedroom is framed.'],
      ['Kitchen, Bathroom and Bedroom', 'A real suite runs like a small home: a kitchen with proper cooking and ventilation, a full bathroom, a bedroom with a legal egress window, and living space laid out around the posts, ducts and furnace room every basement has. Tile, vinyl plank flooring, drywall, paint, doors and trim are all our own work, so the suite is finished by the same crew that framed it.'],
      ['A Separate Entrance That Works', 'The suite needs its own entrance and a way in and out that does not pass through the other unit. A separate exterior entrance is cleanest; a shared vestibule can work only where that shared area is properly separated from both units with interconnected alarms. Where an entrance can go depends on your lot and your foundation — we confirm it standing in your basement, before anyone designs around one.'],
      ['Alarms That Wake Both Units', 'Smoke alarms on every storey, in each sleeping room, between the sleeping rooms and the rest of the storey, and in shared common areas — interconnected through the whole house, so when one sounds, they all sound. Carbon monoxide alarms go near the sleeping rooms where there is a fuel-burning appliance or an attached garage, which is most London houses. A furnace-room fire at 3 a.m. has to wake both units, not just the one it is in.'],
      ['Permit, Inspections and the Licence Path', 'We file the City of London permit application for our jobs and book the inspections at the right stages: framing, plumbing rough-in and electrical before anything gets closed in, then insulation, fire separation and alarms, then final inspection with the egress window operating. After that comes the City residential rental unit licence, with its property standards and fire inspections, before a tenant moves in. The licence is the owner\u2019s to hold — we walk you through what the City needs for it.'],
    ],
    processH2: 'How a legal suite job runs.',
    process: 'It starts with a free in-person estimate in your basement, tape measure in hand — not a guess over the phone. We check the things that decide whether a legal suite works at all: ceiling height, where an entrance and an egress window can go, where the drains run, and what the furnace room does to the layout. Then drawings and the permit application, then the build in inspection order: floor opened and drains in, framing, rough-ins, fire separation, drywall, and the finishing work. We close with a walk-through together, and the suite is ready for its rental licence inspections.',
    trustText: 'Golden WoodStone is insured, WSIB documentation is available on request, and our work is backed by a 1-year warranty. One contractor from the first measurement to the final inspection — no gap between the crew that frames the separation and the crew that finishes the kitchen.',
    areaText: 'Legal basement suites across London — older homes in Old East Village, Wortley Village, Oakridge and Westmount where ceiling height and window size need honest checking, and newer homes in Byron, Masonville, Hyde Park and Summerside where the basement was built with a suite in mind.',
    guideHtml: `<h3>First questions: does your house even allow it?</h3>
<p>London calls a basement apartment an additional residential unit — an ARU. On qualifying lots you can have up to three of them, four homes total on the property, alongside detached, semi-detached, street townhouse, duplex, triplex and converted dwellings. One basement suite sits well inside that, and most London houses pass this gate. The ones that do not usually find out late, which is the expensive way. A few London specifics worth knowing before anyone draws a floor plan:</p>
<ul>
<li><strong>The sewer rule.</strong> No ARU in a basement whose finished floor sits below the sanitary sewer serving the house. One measurement, yes or no — and it surprises people in older neighbourhoods. Check it first.</li>
<li><strong>Ceiling height.</strong> A house with one secondary suite needs at least 1.95 m of finished ceiling (about 6 ft 5 in), and 1.85 m clear under beams and ducts. Plenty of older London basements cannot clear it once flooring, ceiling and a low duct run are counted. Sometimes rerouting one duct saves the height. Sometimes the honest answer is the basement works as family space but not as a legal suite — better to hear that with a tape measure than from an inspector.</li>
<li><strong>Bedroom and size limits, right now.</strong> While an appeal of the permanent rules is unresolved (a tribunal hearing is set for February 2027), the City\u2019s interim limits cap an ARU at two bedrooms, with combined bedroom caps across units on the property, and no more than 80% of the main home\u2019s floor area. For one basement suite that rarely bites — but design to the rules in force today, not the ones somebody hopes for.</li>
<li><strong>Parking.</strong> London\u2019s ARU rules require no extra parking space and no new driveway for the unit. Parking rules have been shifting through 2026, so confirm what applies to your lot before designing around a car.</li>
<li><strong>Two approvals, not one.</strong> A building permit before work starts, then a City residential rental unit licence — property standards and fire inspections — before you rent it legally.</li>
</ul>
<p>One more thing worth asking the City about: London has run ARU incentive and loan programs for homeowners building legal units. Programs open and close, so check what is available when you are ready.</p>
<h3>Already have an unpermitted basement apartment?</h3>
<p>Often it can be brought into the open — but it goes through a permit, and walls or ceilings may need to be opened so inspectors can verify framing, plumbing, wiring and fire separation. What standard applies depends on the house and its age. The finished work in an unpermitted suite can look identical to a legal one; the difference shows up later, with insurance, with a sale, or with a tenant dispute. We will look in person and tell you straight what legalizing yours would involve.</p>
<h3>What drives the scope of a legal suite</h3>
<p>We do not publish prices for suite work, because the basement decides it. The things that move the number: whether a new entrance has to be cut, whether egress openings need foundation cutting, how far the bathroom and kitchen sit from existing drains, whether the ceiling clears the minimum without moving ducts, how much of the basement is already framed or finished, and the level of finishes you choose. An in-person estimate prices your actual basement, with the full scope in writing before any work starts. Our <a href="/basement-renovations-london-ontario/">basement renovations</a> work covers the family-space version of this job, and the same crew handles the <a href="/drywall-london-ontario/">drywall</a>, <a href="/vinyl-plank-flooring-london-ontario/">vinyl plank flooring</a> and <a href="/washroom-renovation-london-ontario/">bathroom</a> work inside the suite.</p>
<h3>Legal vs. unpermitted: where it costs you</h3>
<p>An unpermitted suite risks orders to remove it, insurance problems after a fire, and a hard conversation when you sell or refinance. Building legal from the start — permit, fire separation, egress, inspections, then the rental licence — costs more on day one and protects the income for as long as you own the house.</p>`,
    galleryH2: 'One legal apartment, start to finish.',
    gallery: [
      ['/assets/images/services/legal-suite-kitchenette-london.webp', 'Legal basement apartment kitchenette with stone-look tile backsplash, built-in shelving and range hood', 'The kitchenette: stone-look tile, built-in shelving, range hood and vinyl plank underfoot.'],
      ['/assets/images/services/legal-suite-bathroom-london.webp', 'Legal basement apartment bathroom with tiled walls and white vanity', 'The bathroom: tile on walls and floor, proper vanity, black fixtures.'],
      ['/assets/images/services/legal-suite-bedroom-egress-london.webp', 'Legal basement suite bedroom with vinyl plank flooring and egress window', 'The bedroom: vinyl plank flooring and the egress window a legal bedroom needs.'],
      ['/assets/images/services/legal-suite-framing-london.webp', 'Legal basement apartment during framing, before drywall', 'During the build: partitions framed before rough-ins and fire separation go in.'],
    ],
    faqH2: 'Legal suite questions, answered straight.',
    faqs: [
      ['Is a basement apartment legal in London, Ontario?', 'Yes, on most residential lots — if zoning allows it, it is built under a permit to Building Code standards, passes inspections, and holds a residential rental unit licence. London calls it an additional residential unit (ARU), and up to three are allowed on qualifying lots.'],
      ['Do I need a separate entrance?', 'The suite needs its own entrance and a way in and out that does not pass through the other unit. A separate exterior entrance is the standard; a shared vestibule can work only where that shared area is properly separated from both units with interconnected alarms.'],
      ['What ceiling height does a legal suite need?', 'For a house with one secondary suite: at least 1.95 m finished (about 6 ft 5 in), and 1.85 m clear under beams and ducts. In an older London basement it is the first measurement to check, and we check it at the in-person estimate.'],
      ['How many bedrooms can the suite have right now?', 'Under the City\u2019s interim rules currently in force, an ARU is capped at two bedrooms and 80% of the main home\u2019s floor area, with combined bedroom caps across units on the property. The permanent rules were appealed, with a tribunal hearing set for February 2027, so confirm what is in force for your address before designing.'],
      ['Can you legalize an existing unpermitted suite?', 'Often — but it goes through a permit, and walls or ceilings may need to be opened so inspectors can verify framing, plumbing, wiring and fire separation. What standard applies depends on the house and its age. We will look in person and tell you straight.'],
      ['Do you handle the permit and inspections, or do I?', 'We do. Golden WoodStone files the City of London permit applications for our jobs and books the inspections. The rental licence is the owner\u2019s to hold, and we will walk you through what the City needs for it. Estimates are free and in person — call 226-504-0206.'],
    ],
    projects: ['legal-basement-apartment-london'],
    related: [
      { url: '/projects/legal-basement-apartment-london/', label: 'Case Study: Legal Basement Apartment in London', desc: 'Before, during and after — the full suite build in real photos.' },
      { url: '/articles/egress-windows-london-basements-code-cutting-inspections/', label: 'Egress Windows in London Basements', desc: 'Code sizes, foundation cutting and window wells, explained plainly.' },
      { url: '/articles/basement-finishing-london-ontario-permits-egress-inspections/', label: 'Basement Finishing: Permits and Inspections', desc: 'The general basement rules first, before the suite-specific ones.' },
      { url: '/basement-renovations-london-ontario/', label: 'Basement Renovations in London', desc: 'Family rooms, bedrooms and full basement finishing by the same crew.' },
    ],
  });

  // ---------------------------------------------------------------- restaurant
  render({
    slug: 'restaurant-construction-renovation-london-ontario',
    title: 'Restaurant Construction & Renovation in London, Ontario',
    strap: 'RESTAURANT CONSTRUCTION · LONDON, ONTARIO',
    summary: 'Opening a restaurant is not renovating a house with a bigger stove. The dining room is what customers see; the part that decides whether you open on time is behind the wall — drains, gas, power, exhaust, washrooms, and a stack of approvals from people who do not report to each other. We build and renovate restaurants and commercial kitchens in London, and we run the construction side of that stack in the right order.',
    desc: 'Restaurant construction and renovation in London, Ontario — conversions, commercial kitchens, hood and grease systems, health and permit coordination. Call 226-504-0206.',
    hero: '/assets/images/commercial-retail.webp',
    heroAlt: 'Commercial interior fit-out in London, Ontario with display wall, lighting and finished ceiling by Golden WoodStone',
    serviceName: 'Restaurant Construction & Renovation',
    serviceType: 'Restaurant construction, renovation and commercial kitchen build-out',
    areaServed: 'London, Ontario and surrounding areas',
    detailsH2: 'The work behind the dining room.',
    details: [
      ['Conversions and Change of Use', 'Turning a retail or office unit into a restaurant can need a building permit even if you barely move a wall, because the use and the hazard change. A seated restaurant is generally treated as an assembly occupancy under the Ontario Building Code, and that pulls occupant load, exits, washroom counts, fire separations and barrier-free access into the conversation. How far that goes depends on the building and the size of the operation — which is exactly what the permit review sorts out, and why zoning gets confirmed before a lease gets signed.'],
      ['The Cooking Line Decides the Systems', 'Lock the menu and equipment list early — fryers, flat-top, charbroiler, ovens, open flame. That list sizes almost everything behind the wall: hood and duct, gas, electrical panel capacity, water and hot water for dishwashing. A good-looking unit with no exhaust route to the roof is the wrong unit for a fryer line, and that is not a detail to solve later. We check the unglamorous things standing in the space, before design money gets spent.'],
      ['Hood, Fire Suppression and Grease', 'Cooking that produces smoke or grease-laden vapour needs an exhaust system and fire protection built to NFPA 96, the commercial cooking ventilation standard the Ontario Fire Code points to — hood, duct, exhaust fan, make-up air and suppression working as one system, not five separate purchases. Where fixtures drain fats, oils and grease from food preparation areas, the Building Code requires grease interception, and London waste discharge rules can require a commercial premises to install and maintain a grease device and show proof of maintenance. It needs floor space, the right drain layout, and access for servicing. Burying it where nobody can reach it is building yourself a future shutdown.'],
      ['Health Unit and Building Permit: Two Different Doors', 'The City of London building permit covers the construction: alterations, plumbing, change of use. The Middlesex-London Health Unit looks at the food side. Anyone planning to operate a food premises has to notify the Medical Officer of Health, and the Health Unit tells operators to talk to a Public Health Inspector before building or renovating, and to send floor plans in for review before construction starts. Ontario\u2019s Food Premises Regulation (O. Reg. 493/17) drives handwashing, dishwashing, hot and cold running water, cleanable surfaces, refrigeration and storage. Moving a hand sink on paper costs nothing; moving it after tile and plumbing are in costs real money and real days. We run both tracks at the same time, off the same drawings — then the City food premises business licence, and an AGCO liquor licence on its own track if you are serving alcohol.'],
      ['Dining Room, Washrooms and Finishes That Can Take It', 'Tile and cleanable wall and floor finishes where food is handled, drywall and paint out front, washrooms built to code for your seat count, and barrier-free entrance and washroom access solved on the drawings instead of discovered opening week. Pretty is good. Scrubbable is mandatory. The front of house still has to look like somewhere people want to sit — that part is carpentry, tile, flooring and paint, and it is our own work.'],
      ['Renovating a Restaurant That Is Already Trading', 'Sometimes phased or off-hours work with a hard separation between construction and food areas makes sense. Sometimes a short planned closure is cheaper and cleaner than building around service for months. We lay out both honestly at the in-person estimate, with the real schedule on the table. What we will not do is promise that a live kitchen and a construction crew will never get in each other\u2019s way.'],
    ],
    processH2: 'How a restaurant build runs.',
    process: 'Walk the unit in person first: services, duct route, drains, landlord requirements, and what the last tenant really left behind — an existing hood, drains and washrooms only help if they are legal, sized for your menu, and in decent shape. Then drawings and approvals together: permit drawings to the City, floor plans to the Health Unit, equipment list locked, hood and interceptor designed with the plumbing instead of after it. Then tear-out, rough-ins and inspections before walls close, finishes, equipment set, hood and suppression finished and inspected, health inspection before opening, licence in hand. We file the City of London permit applications for our jobs and book the inspections.',
    trustText: 'Golden WoodStone is insured, WSIB documentation is available on request for landlords and property managers, and our work is backed by a 1-year warranty. Licensed electrical work and gas work by properly registered contractors are coordinated as part of the job, in the right order, with the inspections that apply in Ontario.',
    areaText: 'Restaurants, cafés and commercial kitchens across London — downtown and Old East buildings with their own surprises in structure and services, plaza units along the main roads with landlord design rules and set work hours, and second-generation restaurant spaces where what the last tenant left decides half the scope.',
    guideHtml: `<h3>Before you sign the lease</h3>
<p>A good-looking unit can be the wrong unit. Before design money gets spent, somebody needs to stand in the space and check:</p>
<ul>
<li><strong>Is a restaurant allowed there?</strong> Zoning, parking and the landlord\u2019s own rules come first. A lease signed before that answer is a problem you bought.</li>
<li><strong>Where does the exhaust go?</strong> If the cooking needs a hood, the duct needs a real route out of the building, usually to the roof. No route, no fryer line.</li>
<li><strong>Can the services carry the kitchen?</strong> Gas, electrical panel capacity, water supply and hot water for dishwashing. Upgrading services in an older building or a plaza unit can change the whole schedule.</li>
<li><strong>Where do the drains run?</strong> Dish area, floor drains, washrooms and the grease interceptor all need somewhere to go, with access to service them after opening.</li>
<li><strong>What did the last tenant leave?</strong> Grease in old lines and patched plumbing do not show up in listing photos.</li>
</ul>
<p>Every one of those checks is cheaper before the lease than after it. Our estimates are free and in person for exactly this reason — call before you sign, not after.</p>
<h3>What drives the scope of a restaurant job</h3>
<p>We do not publish prices for restaurant work, because the same square footage can be two completely different jobs. The things that move the number, so you can judge any quote you are handed: conversion or refresh; the cooking line and the hood, gas and electrical behind it; plumbing and washroom scope; what the previous tenant left behind; finishes front and back; and landlord or building rules on work hours. The tear-out at the start is our <a href="/interior-demolition-london-ontario/">interior demolition</a> work, the walls are our <a href="/drywall-london-ontario/">drywall</a> work, and the whole job sits inside our <a href="/commercial/">commercial construction and renovation</a> work in London.</p>`,
    galleryH2: 'Commercial interiors we have built.',
    gallery: [
      ['/assets/images/commercial-retail.webp', 'Finished commercial interior with display wall and lighting in London, Ontario', 'A finished commercial interior: display wall, lighting and clean detailing.'],
      ['/assets/images/commercial-interior.webp', 'Commercial unit in London, Ontario mid build-out with tile floor and glass counters', 'Mid build-out: tile floor down, counters in, ceiling and services still open.'],
    ],
    projects: ['commercial-retail-interior', 'commercial-build-out-progress'],
    faqH2: 'Restaurant questions, answered straight.',
    faqs: [
      ['What approvals does a restaurant renovation in London need?', 'Typically a City of London building permit, Middlesex-London Health Unit notification and floor plan review under Ontario\u2019s Food Premises Regulation (O. Reg. 493/17), fire code compliance for the hood and suppression system, and a City food premises business licence. Serving alcohol adds an AGCO liquor licence on its own track. Run the building and health reviews at the same time, off the same drawings — the slowest approval sets your opening date.'],
      ['When should we talk to the Health Unit?', 'Before building or renovating — that is the Health Unit\u2019s own advice. Operators have to notify the Medical Officer of Health, and sending floor plans for review before construction catches handwashing, dishwashing and layout problems while they are still pencil lines instead of demolition.'],
      ['We are taking over a retail unit. Is that just a fit-out?', 'Usually not. Turning retail or office space into a restaurant is a change of use, which can need a building permit even with minor construction. A seated restaurant is generally an assembly occupancy, so occupant load, exits, washrooms, fire separations and barrier-free access can all come into scope. Confirm zoning allows a restaurant at that address before signing the lease.'],
      ['Does every restaurant need a hood and a grease interceptor?', 'It depends on the cooking. Equipment producing smoke or grease-laden vapour triggers an NFPA 96 exhaust and fire suppression system under the Ontario Fire Code. Fixtures draining fats, oils and grease from food preparation areas trigger grease interception under the Ontario Building Code, with London waste discharge rules on top. Your equipment list decides both, which is why the menu comes before the drawings.'],
      ['Can you renovate while we stay open?', 'Sometimes, with phased or off-hours work and a hard separation between construction and food areas. Sometimes a short planned closure is the better business call. We lay out both at the in-person estimate, with the real schedule on the table.'],
      ['What drives the cost of a restaurant renovation?', 'Whether it is a conversion or a refresh, the cooking line and the hood, gas and electrical behind it, plumbing and washroom scope, what the previous tenant left behind, finishes front and back, and landlord or building rules on work hours. We do not publish prices because the unit and the menu decide it. Estimates are free and in person: call 226-504-0206.'],
    ],
    related: [
      { url: '/articles/restaurant-renovation-london-ontario-health-fire-permits/', label: 'Restaurant Renovation: Health, Fire and Opening Day', desc: 'The full guide to approvals, systems and build order in London.' },
      { url: '/commercial/', label: 'Commercial Construction in London', desc: 'Retail, office and commercial interiors beyond restaurants.' },
      { url: '/interior-demolition-london-ontario/', label: 'Interior Demolition in London', desc: 'The tear-out that starts most restaurant conversions.' },
    ],
  });

  // ---------------------------------------------------------------- salt cave
  render({
    slug: 'salt-cave-construction-ontario',
    title: 'Salt Cave Construction in Ontario',
    strap: 'SALT CAVE CONSTRUCTION · ONTARIO',
    summary: 'A salt cave is not a regular room with pink bricks stuck on the wall. We know, because we have built one — a spa salt cave with salt brick walls, backlit lighting worked into the brickwork, a sculpted ceiling, loose salt underfoot and loungers set into the room. Behind that finish is a sealed, dry, heavy room that has to be planned like a system, or it starts looking tired and working poorly. We build salt caves and halotherapy rooms for spas and wellness businesses across Ontario.',
    desc: 'Salt cave construction in Ontario — Himalayan salt brick walls, sculpted ceilings, loose salt floors, halogenerator-ready sealed rooms. Call 226-504-0206.',
    hero: '/assets/images/salt-cave.webp',
    heroAlt: 'Finished Himalayan salt cave built by Golden WoodStone with illuminated salt brick walls, sculpted ceiling, loose salt floor and loungers',
    serviceName: 'Salt Cave Construction',
    serviceType: 'Salt cave and halotherapy room construction',
    areaServed: 'Ontario',
    detailsH2: 'Built like a system, finished like a cave.',
    details: [
      ['Salt Brick Walls and Backlit Lighting', 'Cut Himalayan salt bricks set on a prepared substrate, with warm lighting worked in behind or between courses — the clean, glowing wall most people picture. One feature wall reads completely differently from a fully lined room, and builds completely differently; the mix is a design decision we settle with you before construction, not during it. Corners, the transition into the door frame and ceiling, and edges finished so they do not crumble where clients brush past are where these rooms are won or lost.'],
      ['Sculpted Ceilings and Salt Coating', 'A textured, sculpted salt finish over prepared walls and often the ceiling, for a more cave-like surface. On the spa cave we built, the ceiling is sculpted this way, and it is the detail that makes the room feel like a cave instead of a tiled box. Lighting sits within the work without cooking the room or leaving drivers buried where nobody can service them.'],
      ['Loose Salt Floors and Seating', 'A layer of salt granules underfoot, with a tiled entry or threshold detail where clients step in. It needs a floor assembly that can carry it, a way to contain it at the door, and a maintenance plan — loose salt gets tracked, compacted and topped up over time. Seating is planned into the layout and the floor build from day one; loungers squeezed in after the salt floor is down never sit right.'],
      ['Built Around the Halogenerator', 'Halotherapy rooms are modelled on the idea of a natural salt mine: a closed room where a machine — the halogenerator — puts dry salt aerosol into the air during a session, at settings matched to the room\u2019s size. Salt bricks on a wall do not, on their own, produce a controlled dry salt aerosol. The walls, floor and lighting create the room your clients walk into; the halogenerator is the equipment the room has to be sized and sealed around. A quote that talks only about bricks and never asks about the generator, the room volume or the ventilation path is not a salt cave quote. It is a decorating quote.'],
      ['Weight, Moisture and Corrosion — Planned For', 'Salt is heavy: a common Himalayan salt brick is about 8 by 4 by 2 inches and weighs roughly five pounds, and a full wall of them is serious load. The substrate behind it — framing, board, fasteners, adhesive or mounting system — gets built for the calculated load from the start. Salt is also hygroscopic: it pulls moisture out of the air, and humidity left to swing will make salt surfaces sweat, clump and deteriorate, working on everything behind the wall. Vapour control in the assembly, moisture-resistant board where it belongs, and keeping moist air from showers, steam and laundry out of the cave are part of the build, not extras. Fasteners, fixtures, door hardware and receptacles are chosen knowing they will live in salt air.'],
      ['Air, Sealing and Electrical', 'During a session the door is closed and the halogenerator runs on its settings for that room. Between sessions the room needs controlled air exchange so the next session starts clean and humidity from a room full of people does not build up against the salt. Heating, cooling and humidity control get sized for a small, sealed, occupied room — tying the cave into the building\u2019s existing ductwork without thinking it through can push salt dust into places it should never go. The room is genuinely sealed, then ventilated on purpose, on a path that was designed. Power and placement for the halogenerator, low warm LED lighting, and controls staff can actually operate between bookings are planned in, with licensed electrical work and the inspections that apply in Ontario.'],
    ],
    processH2: 'How a salt cave build runs.',
    process: 'It starts with a free in-person estimate in the space — structure for the salt load, moisture control, ventilation routes, electrical, landlord requirements and permit questions all get checked before the design is locked. Then the room is built as an assembly: substrate and sealing first, salt surfaces and lighting, sculpted ceiling, loose salt floor and seating, then the halogenerator set up to its manufacturer\u2019s requirements for the room volume. At handover we walk your staff through the maintenance: loose salt topped up and refreshed, salt surfaces cleaned dry or exactly as the material supplier directs, humidity and ventilation checked regularly, and the halogenerator only ever running the salt its manufacturer specifies. Plan on a multi-week construction phase once design, equipment and materials are settled, with lead times for salt, the halogenerator and specialty lighting on top.',
    trustText: 'Golden WoodStone is insured, WSIB documentation is available on request, and our work is backed by a 1-year warranty. In London we file the City of London permit applications for our jobs and book the inspections when the work needs them; outside London the same principle applies with the local municipality and, in a leased unit, the landlord\u2019s requirements on top. We are builders, not medical professionals, and we make no health claims for these rooms — what owners offer in the room is their business. Ours is making sure the room is built right around the equipment.',
    areaText: 'Based in London, Ontario, and a salt cave is a specialty build worth travelling for — spas and wellness businesses across Southwestern Ontario and beyond. Call 226-504-0206, tell us where the project is, and we will talk honestly about fit, scope and timing.',
    guideHtml: `<h3>Can a salt cave go into an existing spa or leased unit?</h3>
<p>Usually, yes — that is how most are built, including the spa salt cave in the photos on this page. A salt cave inside an existing commercial building is still construction in a commercial building: depending on scope — new partitions, electrical, ventilation changes, how the space is occupied — a building permit and inspections can apply. In a leased unit, the landlord\u2019s requirements are their own layer: approved drawings, work hours, who is allowed to touch the base building systems. That paperwork belongs in the plan from the start, the same way it does in our <a href="/commercial/">commercial construction and renovation</a> work. The <a href="/drywall-london-ontario/">drywall</a> work on a job like this is part of a load-bearing assembly, not just a flat surface to paint.</p>
<h3>What drives the scope of a salt cave</h3>
<p>We do not publish prices for salt caves, because no two rooms are the same job. The things that move the number: room size and how much of it is lined in salt brick versus coating; the halogenerator and the ventilation and humidity equipment behind it; what the existing structure needs to carry the load; lighting design; seating and floor build; and landlord or permit requirements in the building. An in-person estimate prices your actual room, with the equipment choices on the table. Our <a href="/specialty/">specialty projects</a> work covers the wider family of distinctive builds this sits in.</p>
<h3>Air, humidity and maintenance</h3>
<p>Salt is heavy and pulls moisture, so the room is designed as a system: structure for the salt load, vapour control, sealed surfaces, and ventilation and humidity control sized to the halogenerator. Maintenance is dry cleaning only, loose floor salt topped up over time, and humidity checks — never wet-mopping salt like tile.</p>`,
    galleryH2: 'The spa salt cave we built.',
    gallery: [
      ['/assets/images/salt-cave.webp', 'Finished salt cave with backlit Himalayan salt brick walls, sculpted ceiling and loungers on a loose salt floor', 'Finished: backlit salt brick, sculpted ceiling, loose salt floor, loungers set into the room.'],
      ['/assets/images/salt-cave-build.webp', 'Salt cave during construction with brick walls up and lighting strips live', 'During the build: brick walls up, lighting live, sculpted ceiling done, loose salt floor still to go in.'],
    ],
    projects: ['himalayan-salt-cave'],
    faqH2: 'Salt cave questions, answered straight.',
    faqs: [
      ['Do salt bricks alone make it a halotherapy room?', 'No. Salt walls create the room and the look, but controlled dry salt aerosol comes from a halogenerator sized and set for the room\u2019s volume. A commercial room should be designed around both — bricks without the equipment and the sealed, ventilated room around it is decoration, not a halotherapy room.'],
      ['Can a salt cave go into an existing spa or leased unit?', 'Usually, yes — that is how most are built, including the spa salt cave we built. Structure for the salt load, moisture control, ventilation routes, electrical, landlord requirements and permit questions all get checked at the in-person estimate before the design is locked.'],
      ['How do you keep humidity from damaging the salt?', 'By designing for it: vapour control in the wall and ceiling assembly, a sealed room, and ventilation and humidity control sized for the space and its occupancy, set to the halogenerator manufacturer\u2019s requirements. Salt attracts moisture, so a room without a humidity plan will show it in the salt surfaces and everything behind them.'],
      ['How long does a salt cave build take?', 'Plan on a multi-week construction phase once design, equipment and materials are settled, with lead times for salt, the halogenerator and specialty lighting on top. We give a straight schedule after seeing the space and the equipment choices in person.'],
      ['What maintenance does a salt cave need?', 'Loose floor salt gets topped up and refreshed over time, salt surfaces are cleaned dry or exactly as the material supplier directs — never wet-mopped like tile — humidity and ventilation get checked regularly, and the halogenerator only ever runs the salt its manufacturer specifies. We walk your staff through all of it at handover.'],
      ['Do you build salt caves outside London, Ontario?', 'Yes. We are based in London, Ontario, and a salt cave is a specialty build worth travelling for. Call 226-504-0206, tell us where the project is, and we will talk honestly about fit, scope and timing. Estimates are free and in person.'],
    ],
    related: [
      { url: '/projects/himalayan-salt-cave/', label: 'Himalayan Salt Cave Project', desc: 'The finished cave: illuminated salt walls and sculpted ceiling.' },
      { url: '/specialty/', label: 'Specialty Projects in London', desc: 'Spa interiors, custom ceilings and distinctive finishes.' },
      { url: '/commercial/', label: 'Commercial Construction in London', desc: 'The commercial build-out work a salt cave usually sits inside.' },
    ],
  });

  render({
    slug: 'framing-london-ontario',
    title: 'Framing in London, Ontario',
    strap: 'FRAMING & CARPENTRY · LONDON, ONTARIO',
    summary: 'Interior framing done straight, plumb and ready for drywall — basement partitions, legal suite layouts, bulkheads, closets and door openings. The photo is real framing from a legal basement apartment we built in London. We handle it from A to Z.',
    desc: 'Interior framing in London, Ontario — basement partitions, legal suites, bulkheads and door openings, ready for drywall. Insured, 1-year warranty. Call 226-504-0206.',
    hero: '/assets/images/services/legal-suite-framing-london.webp',
    heroAlt: 'Interior partition framing in a legal basement apartment built by Golden WoodStone in London, Ontario',
    serviceName: 'Framing', serviceType: 'Interior framing and carpentry', areaServed: 'London, Ontario and surrounding areas',
    detailsH2: 'Framing that makes the finish easy.',
    details: [
      ['Basement Framing','Partitions laid out around beams, ducts and drains — bedrooms, bathrooms, rec rooms and storage, framed straight and ready for rough-ins and drywall.'],
      ['Legal Suite Framing','Suite layouts framed for permits and inspections: bedroom, kitchen, bathroom and entrance planned as one legal unit, not patched together after.'],
      ['Bulkheads & Ceilings','Bulkheads around ducts and beams, dropped sections and ceiling framing that gives drywall a flat, clean surface.'],
      ['Door Openings & Closets','New door openings, closets and partition changes in renovations — framed, levelled and ready for doors and trim.'],
      ['Commercial Partitions','Interior partitions for stores, offices and restaurants as part of a full commercial renovation.'],
      ['Framing to Finish','Same crew carries it through drywall, flooring, tile and paint — no gap between trades.'],
    ],
    processH2: 'How a framing job runs.',
    process: 'Free in-person estimate first — we measure the space, check beams, ducts, drains and ceiling height, and lay the walls out with you. Then framing goes up straight and plumb, with blocking where cabinets, grab bars or fixtures will land. Rough-ins and inspections happen in the right order where permits apply, then drywall and finishes follow with the same crew.',
    trustText: 'Golden WoodStone is insured, WSIB documentation is available on request, and our work is backed by a 1-year warranty. For our jobs in London we file City of London permit applications and book inspections where the work needs them. Structural changes are identified up front and handled with the proper engineering and permits — never guessed.',
    areaText: 'Framing across London — basements in Byron, Lambeth, Hyde Park, White Oaks and Summerside, character homes in Wortley Village and Old South, rentals and legal suites city-wide.',
    galleryH2: 'Real framing, real job.',
    gallery: [['/assets/images/services/legal-suite-framing-london.webp','Partition framing during a legal basement apartment build in London, Ontario','During the build: partitions framed around the beam and services in a legal London basement apartment.']],
    projects: ['legal-basement-apartment-london'],
    faqH2: 'Framing questions, answered straight.',
    faqs: [
      ['Do you frame basements and legal suites?','Yes — basement finishing is a specialty, and legal suites are framed as part of the full permitted build: layout, egress, bathroom, kitchenette and finishes from A to Z.'],
      ['Is the estimate free?','Yes. Estimates are free and in person in London — we come look at the space, measure, and give a straight written quote. Call 226-504-0206.'],
      ['Can you carry the job past framing?','Yes. Drywall, flooring, tile, painting, kitchens and washrooms are all in-house services, so framing hands straight into finishing with one contractor.'],
      ['What about load-bearing walls?','We identify them up front. Structural changes need proper engineering and permits — we plan that before work starts, never after walls are open.'],
    ],
    related: [
      { url: '/legal-basement-suites-london-ontario/', label: 'Legal Basement Suites in London', desc: 'Legal apartment transformation. We handle it from A to Z.' },
      { url: '/basement-renovations-london-ontario/', label: 'Basement Renovations in London', desc: 'Full basement finishing, framing to paint.' },
      { url: '/drywall-london-ontario/', label: 'Drywall in London', desc: 'The finish layer that goes on straight framing.' },
      { url: '/carpentry-london-ontario/', label: 'Carpentry in London', desc: 'Trim, doors and finish carpentry.' },
    ],
  });
}
