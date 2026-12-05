// Each trade's own section headings and "what happens next" steps, so a florist does not say "How a visit works" and a vet does not say "Come back".
// Merged into the trade's copy bank in copy-industry.mjs; a bank that defines its own `h2` or `step` wins.
//   h2:   [services, team, gallery, how it works, reviews]
//   step: four [title, one sentence] pairs, in order
//   triage: { head: [kicker, title], items: [[a situation, 0 routine | 1 soon | 2 urgent, what to do, the service it points to, (optional) which of the trade's calls to action to use], x5],
//             lead?: one sentence under the title, note?: the footnote, levels?: [[label, headline] x3] to reword "Routine / Soon / Urgent" }  (only trades that have a triage-picker design)
//   sells: [what the trade calls its offer, plural: "the menu", "classes"; one of them with its article: "a dish"]
export const VOICE = {
  barber: { sells: ['services', 'a service'], h2: ['The menu', 'Meet the barbers', 'Fresh from the chair', 'How a visit works', 'What the regulars say'] },
  salon: {
    sells: ['services', 'a service'],
    h2: ['Cuts, colour and care', 'Your stylists', 'Recent work', 'How your visit goes', 'Kind words'],
    step: [['Book a consultation', 'Tell us what you want to change, or keep. Colour always starts with a chat.'], ['Patch test', 'For colour we test a small patch two days before, so there are no surprises.'], ['In the chair', 'Your stylist talks you through every step and checks the result with you in the mirror.'], ['Aftercare', 'Take-home advice and a rebooking date, so the colour stays fresh.']],
  },
  tattoo: { sells: ['styles', 'a style'], h2: ['What we ink', 'The artists', 'Healed work', 'How it works', 'Kind words'] },
  spa: {
    sells: ['treatments', 'a treatment'],
    h2: ['What we offer', 'Your therapists', 'The space', 'How a visit unfolds', 'What guests say'],
    step: [['Choose a treatment', 'Pick a treatment and a length, or let us suggest one for how you feel.'], ['Arrive early', 'Come ten minutes before for tea, a quiet moment and a short chat.'], ['Unwind', 'Your therapist adjusts pressure and pace throughout.'], ['Take it home', 'Aftercare advice and a rebooking date, so the calm lasts.']],
  },
  yoga: {
    sells: ['classes', 'a class'],
    h2: ['What we teach', 'The teachers', 'In the studio', 'Your first class', 'What students say'],
    step: [['Pick a class', 'Start with a beginner class or a drop in. No experience needed.'], ['Book your mat', 'Reserve online, or just turn up ten minutes early.'], ['Settle in', 'Mats, blocks and blankets are here. Wear something comfortable.'], ['Come back', 'Try a week of classes, then choose a pass or pay as you go.']],
  },
  fitness: {
    sells: ['classes', 'a class'],
    h2: ['Ways to train', 'Your coaches', 'Inside the gym', 'Getting started', 'Member stories'],
    step: [['Visit', 'Drop in for a free tour and meet a coach.'], ['Assess', 'A short check of your goals, injuries and where you are now.'], ['Plan', 'A simple programme you can follow, with a coach on the floor.'], ['Progress', 'Monthly check ins keep the plan moving as you get stronger.']],
  },
  vet: {
    sells: ['services', 'a service'],
    triage: { head: ['Is it urgent?', 'How soon should we see them?'], items: [
      ['A new puppy or kitten', 0, 'Book a first health check and their vaccinations this week. We will talk through feeding, worming and microchipping.', 1],
      ['Limping, but eating and playing', 1, 'Rest them and book a check within a few days. If the limp gets worse or they cry out, call us.', 0],
      ['Sore teeth or bad breath', 0, 'Dental disease is common and quiet. A check shows how much work is needed.', 2],
      ['Slowing down and drinking more', 1, 'These can be early signs of illness. A senior check and a blood test find out why.', 4],
      ['Ate something they should not, or collapsed', 2, 'Do not wait. Call us now, at any hour, and bring the packet or plant with you if you can.', 5],
    ] },
    h2: ['What we treat', 'The vets and nurses', 'Around the clinic', 'What to expect', 'What owners say'],
    step: [['Book a visit', 'Choose a time online or call, and tell us what is worrying you.'], ['Check in', 'Arrive five minutes early with any records, and your pet on a lead or in a carrier.'], ['Examination', 'Your vet explains what they find and every option, with costs up front.'], ['Follow up', 'A written plan, medicines to take home and a call to see how things are going.']],
  },
  bakery: {
    sells: ['the menu', 'a bake'],
    h2: ['From the oven', 'The bakers', 'Fresh today', 'How to order', 'Kind words'],
    step: [['Choose', 'Pick from the counter, or order a day ahead online.'], ['Order ahead', 'Cakes and large boxes need two days notice.'], ['Collect', 'Your order is boxed and waiting on the counter at the time you chose.'], ['Enjoy', 'Best the same day, with storage notes for everything else.']],
  },
  cafe: {
    sells: ['the menu', 'an item'],
    h2: ['Made fresh every day', 'Behind the counter', 'Around the cafe', 'How it works', 'What regulars say'],
    step: [['Order', 'At the counter, or ahead from your phone.'], ['Sit anywhere', 'Grab a seat and we bring it over. Dogs and laptops welcome.'], ['Enjoy', 'Made fresh, with oat and other plant milks always on hand.'], ['Take some home', 'Beans, pastries and gift cards at the till.']],
  },
  restaurant: {
    sells: ['the menu', 'a dish'],
    h2: ['What we are cooking', 'In the kitchen', 'In the dining room', 'Booking a table', 'What guests say'],
    step: [['Choose a time', 'Pick a date, a time and the size of your party.'], ['We confirm', 'You get a message right away and a reminder the day before.'], ['Arrive', 'Your table is held for fifteen minutes. Tell us about allergies when you book.'], ['Dine', 'Tasting menu or a la carte, with wine pairings if you like.']],
  },
  bar: {
    sells: ['the menu', 'a drink'],
    h2: ['On tap and in the glass', 'Behind the bar', 'The room', 'Reserving a table', 'What regulars say'],
    step: [['Pick a night', 'Tables can be booked for groups of six or more.'], ['We confirm', 'A text with the time and your table, and a reminder on the day.'], ['Arrive', 'Walk ins are always welcome at the bar. No booking needed.'], ['Stay a while', 'The kitchen is open until ten, the bar a good deal later.']],
  },
  winery: {
    sells: ['tastings', 'a tasting'],
    h2: ['Wines to try', 'The people who make it', 'The vineyard', 'Planning a visit', 'What visitors say'],
    step: [['Choose a tasting', 'Pick a flight, a cellar tour or a long lunch among the vines.'], ['Book a time', 'Tastings start on the hour and groups are kept small.'], ['Visit', 'Walk the rows with a winemaker and taste from the barrel.'], ['Take it home', 'Order a case and we ship it to your door.']],
  },
  farm: {
    sells: ['the shop', 'a product'],
    h2: ['What is in season', 'The growers', 'On the farm', 'How it works', 'What customers say'],
    step: [['Choose a box', 'Pick a size and how often, weekly or every two weeks.'], ['We pack', 'Picked and packed the morning it leaves the farm.'], ['Delivery or collect', 'At your door on a set day, or collect from the farm shop.'], ['Skip or pause', 'Change, skip or cancel any week. No fees.']],
  },
  clinic: {
    sells: ['services', 'a service'],
    triage: { head: ['Which appointment?', 'Not sure what to book?'], items: [
      ['A sore throat or cough for a few days', 1, 'Book a same day appointment. We will see you today or tomorrow.', 1],
      ['A routine check or a repeat prescription', 0, 'Book a family check up this week. Bring your medicines and any recent results.', 0],
      ['Heading abroad in the next month', 0, 'Book a travel health visit at least four weeks before you go, to leave time for any vaccines.', 5],
      ['A fever in a child', 1, 'Call us for a same day visit. If they are drowsy, struggling to breathe or have a rash that does not fade, call emergency services now.', 2],
      ['Chest pain or trouble breathing', 2, 'This is an emergency. Call emergency services now. Do not wait for an appointment.', 1],
    ] },
    h2: ['Care we provide', 'Your care team', 'Our clinic', 'What to expect', 'What patients say'],
    step: [['Book', 'Choose a service and a time that works. No referral is needed for most visits.'], ['Prepare', 'Bring a list of your medicines and any recent results.'], ['See a clinician', 'Time to talk, a proper examination and a clear explanation.'], ['Follow up', 'A written plan, and we check in after your treatment.']],
  },
  dental: {
    sells: ['treatments', 'a treatment'],
    triage: { head: ['Is it urgent?', 'How soon should you come in?'], items: [
      ['A tooth that hurts when I bite', 1, 'See us within a day or two. Until then, avoid hard food and take pain relief as directed on the pack.', 5],
      ['It has been over a year since my last visit', 0, 'Book a check up and clean. Most visits take about forty five minutes.', 0],
      ['I want a brighter, straighter smile', 0, 'Start with a consultation. We will show you whitening and aligner options and what each costs.', 2],
      ['A tooth has been knocked out', 2, 'Call us now. Hold it by the crown, rinse it gently in milk and keep it moist. Minutes matter.', 5],
      ['My child has never been to the dentist', 0, 'Bring them for a short, friendly first visit. We count their teeth and say hello.', 4],
    ] },
    h2: ['How we can help', 'Your dental team', 'Inside the practice', 'Your first visit', 'What patients say'],
    step: [['Book a check up', 'Choose a time online, or call to be seen the same day if you are in pain.'], ['Welcome', 'Arrive a few minutes early to fill in a short health form.'], ['Examination', 'X rays if needed, then a clear plan with prices before any treatment.'], ['Keep smiling', 'Reminders by text, and payment plans for larger work.']],
  },
  law: {
    sells: ['practice areas', 'an area'],
    triage: { head: ['Where to start', 'Not sure what kind of help you need?'], items: [
      ['I am buying or selling a home', 0, 'Instruct us before you make an offer. We quote a fixed fee and start the checks straight away.', 0],
      ['I have a court date or a deadline', 2, 'Call today. Deadlines are strict, and we can often act the same day.', 5],
      ['I want to make or update a will', 0, 'A short call is enough to start. Most wills are ready to sign within a week.', 3],
      ['My employer has changed my job or let me go', 1, 'Speak to us this week. Time limits for claims are short, and the first call is free.', 2],
      ['I am separating from a partner', 1, 'Book a private first meeting. We explain your options before you decide anything.', 1],
    ] },
    h2: ['How we can help', 'Our lawyers', 'Recent matters', 'How we work', 'What clients say'],
    step: [['Free first call', 'Tell us what happened. We say plainly whether we can help.'], ['Written scope', 'A letter setting out the work, the timeline and a fixed fee.'], ['We act', 'A named lawyer handles your matter and keeps you updated.'], ['Resolution', 'We close the file, explain the outcome and keep your papers safe.']],
  },
  accounting: {
    sells: ['services', 'a service'],
    triage: { head: ['Where to start', 'Not sure what you need first?'], items: [
      ['I am starting a business', 0, 'Book an advice session to choose a structure and set your books up properly from day one.', 5],
      ['My receipts are in a shoebox', 1, 'Monthly bookkeeping takes it off your hands. We can start with a catch up of the year so far.', 0],
      ['A tax deadline is close', 2, 'Call us today. We can often prepare and file within a few days.', 2],
      ['I am taking on my first employee', 0, 'We set up payroll, pensions and the paperwork so the first pay day goes smoothly.', 3],
      ['My year end is coming up', 1, 'Send us your records now and we will prepare your accounts and tax return well before the deadline.', 1],
    ] },
    h2: ['What we do', 'Your accountants', 'Who we help', 'How we work', 'What clients say'],
    step: [['Intro call', 'Thirty minutes to understand your business and what you need.'], ['Fixed quote', 'One monthly or yearly price, in writing.'], ['Onboarding', 'We take over from your last accountant and tidy your records.'], ['Ongoing support', 'Deadlines handled and questions answered the same day.']],
  },
  auto: {
    sells: ['services', 'a service'],
    triage: { head: ['What does it need?', 'What is the car doing?'], items: [
      ['A warning light has come on', 1, 'Drive gently to us. A diagnostic check finds the cause, and we quote before any work.', 4],
      ['My MOT or service is due', 0, 'Book a slot this week. We can do both in one visit while you wait.', 1],
      ['The brakes squeal or feel soft', 2, 'Book today and do not wait for a failure. Soft brakes are a safety problem.', 2],
      ['The car pulls to one side', 0, 'It is usually alignment or tyre pressure. Book a check and we will tell you straight away.', 3],
      ['Smoke, or I have broken down', 2, 'Stop somewhere safe and call us. We can arrange recovery and look at it the same day.', 4],
    ] },
    h2: ['What we repair', 'Your mechanics', 'In the workshop', 'How a repair works', 'What drivers say'],
    step: [['Book in', 'Choose a service and drop your car off, or we collect it.'], ['Inspection', 'A free check and a written quote before any work starts.'], ['Repair', 'Genuine or equal quality parts, and a call if anything changes.'], ['Collect', 'Washed, tested and covered by a twelve month warranty on the work.']],
  },
  cleaning: {
    sells: ['services', 'a service'],
    h2: ['What we clean', 'The team', 'Before and after', 'How it works', 'What customers say'],
    step: [['Get a quote', 'Tell us about your home or office and get a price in minutes.'], ['Pick a time', 'Choose a day. We send the same team every visit.'], ['We clean', 'Supplies and equipment included, with a checklist for every room.'], ['Not happy?', 'Tell us within a day and we come back and fix it free.']],
  },
  trades: {
    sells: ['services', 'a service'],
    triage: { head: ['Is it an emergency?', 'What is the problem?'], items: [
      ['Water is coming through the ceiling', 2, 'Turn off the water at the stopcock and call us now. An engineer can be with you within the hour.', 0],
      ['No heating or hot water', 1, 'Call us for a same day or next day visit. Our vans carry the most common boiler parts.', 1],
      ['A socket or light has stopped working', 1, 'Switch the circuit off at the fuse board and book a visit. Do not use anything that smells of burning.', 2],
      ['My fuse board is old or keeps tripping', 0, 'Book an inspection this week. Upgrades are fixed price and usually take half a day.', 3],
      ['I want a new bathroom', 0, 'Book a free survey. You get a fixed quote and a start date within a week.', 5],
    ] },
    h2: ['What we fix', 'The engineers', 'Recent jobs', 'How a job works', 'What customers say'],
    step: [['Call or book', 'Tell us what is wrong. Emergencies are answered day and night.'], ['Fixed quote', 'Your engineer gives a price before starting. No call out surprises.'], ['Fixed first time', 'Fully stocked vans, so most jobs are done on the first visit.'], ['Guaranteed', 'Every job comes with a written guarantee and a tidy site.']],
  },
  agency: {
    sells: ['services', 'a service'],
    h2: ['What we do', 'The team', 'Selected work', 'How we work', 'What clients say'],
    step: [['Brief', 'A short call and a one page brief that sets the goal.'], ['Concept', 'Two or three directions, presented in person.'], ['Build', 'Weekly reviews, shared files and one point of contact.'], ['Launch', 'We ship it, hand it over and stay on for the first month.']],
  },
  portfolio: {
    sells: ['work', 'a project'],
    h2: ['What I can do for you', 'Who I work with', 'Selected work', 'How we will work together', 'What clients say'],
  },
  photography: {
    sells: ['sessions', 'a session'],
    h2: ['What we shoot', 'The photographers', 'Recent shoots', 'How a shoot works', 'What clients say'],
    step: [['Enquire', 'Tell us about the day, the place and the mood you want.'], ['Plan', 'A short call, a shot list and a location scouted together.'], ['Shoot', 'Relaxed direction, so you look like yourself.'], ['Delivery', 'A private gallery within two weeks, with prints on request.']],
  },
  school: {
    sells: ['programmes', 'a programme'],
    h2: ['Ages and stages', 'Our teachers', 'Around the school', 'Starting with us', 'What parents say'],
    step: [['Book a visit', 'Come and see the school on a normal day.'], ['Meet the teachers', 'A short chat about your child, what they love and what they need.'], ['Apply', 'A simple form, and no entrance test for the early years.'], ['Settle in', 'A gentle start with short days and a named key person.']],
  },
  nonprofit: {
    sells: ['programmes', 'a programme'],
    h2: ['Our work', 'The people', 'In the field', 'How to help', 'Stories of change'],
    step: [['Choose how to help', 'Give once, give monthly, or volunteer your time.'], ['Give', 'Every gift is processed securely and receipted straight away.'], ['See the change', 'Two updates a year on exactly what your support achieved.'], ['Stay involved', 'Join an event, a clean up or a monthly supporter call.']],
  },
  wedding: {
    sells: ['packages', 'a package'],
    h2: ['Planned your way', 'Your planners', 'Real weddings', 'How planning works', 'What couples say'],
    step: [['Free consultation', 'Tell us your ideas, your dates and a rough budget.'], ['Proposal', 'A detailed plan and a fixed quote within a week.'], ['Planning', 'Suppliers, timelines and a shared planner you can see.'], ['Your day', 'Your coordinator runs everything so you can enjoy it.']],
  },
  florist: {
    sells: ['bouquets', 'a bouquet'],
    h2: ['What we make', 'Who ties the bouquets', 'From the studio', 'How to order', 'Kind words'],
    step: [['Choose', 'Pick a bouquet, a subscription or an event, and a delivery day.'], ['We source', 'We buy from growers within a hundred miles and cut to order.'], ['Delivered', 'Hand tied, wrapped in paper and at your door by midday.'], ['Enjoy', 'A care card comes with every bunch, so each stem lasts as long as it can.']],
  },
  jewelry: {
    sells: ['the collection', 'a piece'],
    h2: ['Made to be worn', 'The makers', 'In the workshop', 'Made for you', 'What customers say'],
    step: [['Consult', 'Tell us about the piece, the budget and who it is for.'], ['Design', 'A sketch and a rendering, until it is just right.'], ['Make', 'Cast, set and finished by hand in our workshop.'], ['Wear it', 'Free sizing, cleaning and care for the life of the piece.']],
  },
  gallery: {
    sells: ['events', 'an event'],
    h2: ['On now', 'The curators', 'From the collection', 'Plan your visit', 'What visitors say'],
    step: [['Plan', 'Check opening hours and whether you would like a guided tour.'], ['Book', 'Timed tickets keep the rooms calm. Members go free.'], ['Visit', 'Pick up a guide at the door. Audio tours are free.'], ['Stay a while', 'A cafe, a shop and a quiet room to sit and think.']],
  },
  craft: {
    sells: ['the shop', 'a piece'],
    h2: ['Workshops and classes', 'The makers', 'Fresh from the kiln', 'How it works', 'What people say'],
    step: [['Choose a class', 'Throw, glaze or hand build. All levels, all tools provided.'], ['Book', 'Small groups of eight, so everyone has time at the wheel.'], ['Make', 'Clay, aprons and tea are all included.'], ['Collect', 'We fire and glaze your pieces, ready to collect in three weeks.']],
  },
  bookstore: {
    sells: ['the shelves', 'a section'],
    h2: ['Chosen by people who read', 'The booksellers', 'New and noted', 'How it works', 'What readers say'],
    step: [['Find a book', 'Browse the shelves or ask us. We read what we sell.'], ['Order it', 'Any book in print arrives within two working days.'], ['Collect or deliver', 'Pick up in store, or have it brought to your door locally for free.'], ['Join in', 'Book club, readings and signings every week.']],
  },
  safari: {
    sells: ['trips', 'a trip'],
    h2: ['Where we go', 'Your guides', 'On the trail', 'How a trip works', 'What travellers say'],
    step: [['Tell us your plans', 'The parks, the season and the animals you most want to see.'], ['Custom itinerary', 'A day by day plan and a clear price within two days.'], ['Go', 'Local guides, small vehicles and camps that leave no trace.'], ['Remember', 'Photos, a trip journal and a conservation gift in your name.']],
  },
  travel: {
    sells: ['trips', 'a trip'],
    h2: ['Journeys we plan', 'Your travel experts', 'Recent journeys', 'How we plan', 'What travellers say'],
    step: [['Tell us about it', 'Where, when and what a good trip means to you.'], ['Draft itinerary', 'Flights, stays and experiences, with one clear price.'], ['Refine', 'Change anything until it is right. No fee until you book.'], ['Travel', 'A round the clock helpline and a named expert while you are away.']],
  },
  hotel: {
    sells: ['rooms', 'a room'],
    h2: ['Where you will sleep', 'Your hosts', 'Around the hotel', 'Your stay', 'What guests say'],
    step: [['Choose a room', 'Pick your dates and the room that suits you.'], ['Book', 'Pay now or on arrival, with free changes up to two days before.'], ['Arrive', 'Check in from three with a welcome drink and a map of the area.'], ['Stay', 'Breakfast, late check out on request and a concierge for the rest.']],
  },
  music: {
    sells: ['tickets', 'a ticket'],
    h2: ['What is on', 'The crew', 'On stage', 'Getting in', 'What the crowd says'],
    step: [['Pick a night', 'Browse the calendar and choose a show.'], ['Get tickets', 'Buy online with no booking fee, or at the door.'], ['Doors', 'Doors open at seven. Arrive early for the best spot.'], ['The show', 'The bar stays open late and the merch desk after the last song.']],
  },
};
