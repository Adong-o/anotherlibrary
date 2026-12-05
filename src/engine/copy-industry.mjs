// Believable copy for sites of one industry. Used by the layouts that carry photos (construction, business, trades...)
// when the "sample" text bank is on. Lorem mode never reads this file's sentences.
// Fields: h1[] h2[] lead[] p[] svc[[title, body, price?, minutes?]] proj[[title, place, kind]] step[[title, body]] quote[[text, name, role]] stat[[value, label]] q[] a[] cta[] area[]
// plus, for the business kits: team[[name, role, speciality]] hours[[days, time]] word[] kicker name
const BASE = {
  construction: {
    h1: ['Built right. Delivered on time.', 'Construction you can count on, from groundwork to handover', 'Homes, offices and warehouses built to last'],
    h2: ['Everything from groundwork to handover', 'Work that speaks for itself', 'How a project runs with us', 'Trusted by homeowners and developers', 'Questions before you build?'],
    lead: ['A licensed general contractor delivering new builds, extensions and fit-outs with clear pricing, tidy sites and one point of contact from first sketch to final inspection.', 'In-house crews, fixed-price quotes and weekly progress reports keep your project on budget and on schedule.'],
    p: ['We plan every job around your timeline and keep the site safe, clean and quiet for the neighbours.', 'Our crews are trained in house, so the people who quote your job are the people who build it.', 'Every project has a named site manager and a written programme you can check at any time.', 'We handle permits, inspections and paperwork so you can focus on what the building is for.'],
    svc: [['New construction', 'Ground-up homes and light commercial buildings, managed from permits to handover.'], ['Renovations and extensions', 'Kitchens, additions and whole-home remodels that respect your budget and your neighbours.'], ['Commercial fit-outs', 'Offices, retail and hospitality spaces delivered around your trading hours.'], ['Concrete and foundations', 'Slabs, footings and retaining walls poured and finished by our own crews.'], ['Steel and framing', 'Engineered steel and timber frames, erected safely and inspected at every stage.'], ['Project management', 'Scheduling, procurement and site supervision under one accountable contract.']],
    proj: [['Riverside Medical Centre', 'Riverside', 'Commercial'], ['Oak Lane Residences', 'Oak Lane', 'Residential'], ['Harbour Street Warehouse', 'Harbour Street', 'Industrial'], ['Mill House Extension', 'Old Mill', 'Renovation'], ['Northgate Primary School', 'Northgate', 'Education'], ['Eastside Retail Park', 'Eastside', 'Retail']],
    step: [['Site visit and brief', 'We walk the site, listen to your goals and agree scope, budget and timeline.'], ['Design and fixed quote', 'Drawings, permits and a line by line quote with no surprise extras.'], ['Build', 'A named site manager, weekly updates and a clean site every evening.'], ['Handover and aftercare', 'Final inspection, a snag free walkthrough and a ten year structural warranty.']],
    quote: [['They finished two weeks early and the site was spotless every evening. Best communication I have had from any contractor.', 'Marcus Bell', 'Property developer'], ['Fixed price, honest advice and a crew that treated our home like their own.', 'Aisha Karimi', 'Homeowner'], ['We have used them on four projects now. The standard is the same every time.', 'Daniel Osei', 'Facilities manager']],
    stat: [['25+', 'Years building'], ['480', 'Projects delivered'], ['98%', 'Handed over on time'], ['10 yr', 'Structural warranty']],
    q: ['Do you offer fixed price quotes?', 'Are you licensed and insured?', 'How long does a typical project take?', 'Do you handle permits and inspections?'],
    a: ['Yes. Every quote is itemised and stays fixed once the design is signed off.', 'We hold a full contractor license, public liability and employer liability cover. Certificates are available on request.', 'A bathroom takes two to three weeks, an extension three to five months and a new build eight to twelve. You get a dated programme before work starts.', 'Yes. We prepare and submit applications, coordinate inspections and keep the paperwork for your records.'],
    cta: ['Get a free quote', 'Book a site visit', 'Call the office'],
    area: ['Within 40 miles of the city centre', 'Residential and commercial', 'Free site visits'],
  },
  business: {
    h1: ['Clear advice for companies that want to grow', 'Strategy, finance and operations in one team', 'A partner that does the work, not just the slides'],
    h2: ['Help where it counts', 'Results our clients can measure', 'How we work with you', 'What clients say', 'Common questions'],
    lead: ['We help owner-led companies plan, fund and run the next stage of growth, with senior people on every engagement.', 'Fixed scopes, plain language and a named partner who answers the phone.'],
    p: ['Every engagement starts with a short diagnostic so we spend your budget on the right problem.', 'Our team has run companies, not just advised them, and it shows in the recommendations.', 'We measure success by the outcomes in your accounts, not the size of the report.', 'You get one partner, one plan and one invoice.'],
    svc: [['Strategy', 'Market, pricing and growth plans your team can execute next quarter.'], ['Finance and accounting', 'Management accounts, forecasts and funding support from qualified advisers.'], ['Operations', 'Process design and cost reduction that survive contact with the shop floor.'], ['People and hiring', 'Role design, recruitment and leadership coaching for growing teams.'], ['Technology', 'Selecting, rolling out and integrating the tools your business actually needs.'], ['Sales and marketing', 'Positioning, pipeline and campaigns tied to revenue rather than clicks.']],
    proj: [['Regional retailer cuts costs by 18%', 'Retail', 'Operations'], ['Logistics firm doubles capacity', 'Logistics', 'Strategy'], ['Manufacturer secures growth funding', 'Manufacturing', 'Finance'], ['Clinic group unifies five sites', 'Healthcare', 'Operations'], ['Wholesaler launches online shop', 'Wholesale', 'Technology'], ['Agency lifts margin to 32%', 'Services', 'Finance']],
    step: [['Diagnostic', 'A two week review of numbers, people and process to find the real constraint.'], ['Plan', 'A short, costed plan with owners and dates for every action.'], ['Deliver', 'We work alongside your team, weekly, until the plan is running.'], ['Handover', 'Dashboards, playbooks and training so the gains stay put.']],
    quote: [['They found savings in the first month that paid for the whole engagement.', 'Grace Wanjiru', 'Managing director'], ['Straight answers and no jargon. Our board finally trusts the forecast.', 'Henrik Larsen', 'Finance director'], ['A partner who rolled up their sleeves and got it done.', 'Leila Haddad', 'Founder']],
    stat: [['15 yrs', 'Advising owners'], ['320', 'Clients served'], ['4.9/5', 'Client rating'], ['92%', 'Clients who return']],
    q: ['How is your work priced?', 'Do you work with small companies?', 'How quickly can we start?', 'Who will do the work?'],
    a: ['Most work is a fixed fee agreed before we start. Longer programmes are billed monthly.', 'Yes. Most clients have between ten and two hundred employees.', 'Usually within two weeks of a first call and a signed scope.', 'A named partner leads every engagement and is on every call.'],
    cta: ['Book a free consultation', 'Talk to a partner', 'See our work'],
    area: ['Fixed fee scopes', 'Senior people on every project', 'Free first consultation'],
  },
};

// ---- Compact industry specs (ind-*.mjs) expanded into the same shape, plus the extra fields the business kits use.
import { PERSONAL } from './ind-personal.mjs';
import { FOOD } from './ind-food.mjs';
import { PRO } from './ind-pro.mjs';
import { PLACES } from './ind-places.mjs';
import { VOICE as VOICE_CORE } from './ind-voice.mjs';
import { MORE, MORE_VOICE } from './ind-more.mjs';
import { MORE2, MORE2_VOICE } from './ind-more2.mjs';
import { SOFT } from './ind-software.mjs';
import { EVENTS } from './ind-events.mjs';

const VOICE = { ...VOICE_CORE, ...MORE_VOICE, ...MORE2_VOICE };

/** id -> compact spec. Also read by photos.mjs (name and photo themes) and the kits. */
export const SPECS = { ...PERSONAL, ...FOOD, ...PRO, ...PLACES, ...MORE, ...MORE2, ...SOFT, ...EVENTS };

const STEP = [['Choose', 'Pick what you need and a time that suits you.'], ['Confirm', 'We confirm by message and send a reminder the day before.'], ['Visit', 'Arrive and we take care of the rest.'], ['Come back', 'Rebook in a tap whenever you are ready.']];
const H2 = ['Everything we offer', 'The people behind it', 'A closer look', 'How a visit works', 'What people say'];

function expand(s) {
  return {
    name: s.n, kicker: s.k, word: s.w,
    h1: s.h1, h2: s.h2 || H2, lead: s.lead, p: s.p,
    svc: s.svc, proj: s.proj, step: s.step || STEP, sells: s.sells, triage: s.triage, quote: s.quote, stat: s.stat,
    q: s.faq.map((x) => x[0]), a: s.faq.map((x) => x[1]),
    cta: s.cta, area: s.area, team: s.team, hours: s.hours, brands: s.brands, nav: s.nav, close: s.close, labels: s.labels, open: s.open,
  };
}
export const IND_COPY = { ...BASE };
// A bank's own headings and steps win; otherwise the trade's voice (ind-voice.mjs), then the shared defaults.
for (const [id, s] of Object.entries(SPECS)) IND_COPY[id] = expand({ ...(VOICE[id] || {}), ...s });
