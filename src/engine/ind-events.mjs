// Events in their own words: a conference. Same compact format as ind-more.mjs, with the extras the business kits use:
//   sells / h2 / step  the kit's offer ("tickets"), its five section headings [tickets, speakers, programme, plan your trip, what people say] and four next steps
//   labels             the navigation words for [tickets, speakers, programme, past years, venue, FAQ], then the footer's "Hours" and the venue section's "Come and see us"; a trade without them keeps "Team", "Gallery"...
//   open               the "open today" chip and the first fact of the strip: [chip, chip time, fact label, fact]
// svc are tickets (title, what is included, price, 0), team are speakers (name, role, talk) and proj are sessions (title, room and time, format).
// Names, numbers and quotes are made up. Nothing here is a claim about a real event or company.

export const EVENTS = {
  conference: {
    n: 'Conference', th: ['community', 'coworking', 'office', 'skyline'], k: 'Two days · Three tracks · One city',
    w: ['Keynotes', 'Talks', 'Workshops', 'Lightning talks', 'Hallway track', 'Evening party'],
    h1: ['Two days of talks from the people who build it', 'Learn from the people who did the work', 'Where makers come to compare notes'],
    lead: [
      'Forty speakers on three tracks, with workshops, lightning talks and an evening party, all under one roof and a short walk from the station.',
      'Talks are twenty minutes, workshops are hands on and every session leaves time for questions.',
      'Come for the keynotes and stay for the hallway track, where the best ideas usually turn up.',
      'Early bird tickets end on Friday. Every ticket includes lunch, the evening party and recordings of every talk.',
      'Student, group and community tickets are available, and a few free places go to people who could not otherwise come.',
      'Everything you need to plan your trip is below: the programme, the venue, hotels nearby and how to get there.',
    ],
    p: [
      'Lunch, coffee and the evening party are included in every ticket, with vegetarian, vegan and halal choices at each.',
      'Every talk is chosen from an open call by a panel that never sees the speaker\'s name, so new voices get the same chance as familiar ones.',
      'Tickets can be passed to a colleague at any time and refunded up to thirty days before the event, so booking early costs you nothing.',
      'Every talk is filmed and published within a week, free for everyone, with captions and a transcript.',
      'The venue is step free throughout, with live captions in the main hall, a quiet room and a code of conduct we enforce.',
      'Talks are twenty minutes with a long break between blocks, so nobody has to choose between a session and a conversation. Workshops run for two hours.',
    ],
    svc: [
      ['Early bird', 'Both days, lunch, the evening party and every recording. On sale until Friday.', 249, 0],
      ['Standard', 'The same ticket at the regular price, on sale until the venue is full.', 329, 0],
      ['Student', 'Both days for anyone in full time education. Bring your student card to the door.', 99, 0],
      ['Group of five', 'Five standard tickets on one invoice, with a seat held for each of you.', 1190, 0],
      ['Workshop day', 'A day of hands on workshops without the main programme. Thirty places per room.', 189, 0],
      ['Online pass', 'The livestream of the main hall, every recording and the slides the same day.', 59, 0],
      ['Community place', 'A free ticket for someone who could not otherwise come. Apply by the end of the month.', 0, 0],
      ['Sponsor package', 'A table, four tickets and a place in the programme. Tell us what would suit you.', 2400, 0],
    ],
    team: [
      ['Amina Yusuf', 'Principal engineer, Northgate', 'Systems that age well'],
      ['Daniel Mwangi', 'Design director, Parcel', 'Design is a team sport'],
      ['Priya Nair', 'Staff engineer, Stackly', 'Shipping without fear'],
      ['Lucas Meyer', 'Founder, Kiln', 'Open source, one year in'],
      ['Samir Haddad', 'Accessibility lead, Ledgerly', 'Hands on: accessible forms'],
      ['Hana Kim', 'Head of research, Lumio', 'What users do, not what they say'],
      ['Tobias Ngugi', 'Engineering manager, Orbit', 'Growing a team from three to thirty'],
      ['Elena Rossi', 'Product lead, Vertex', 'Roadmaps that survive contact'],
      ['Wanjiru Kamau', 'Design systems lead, Parcel', 'Design systems without the tax'],
      ['Mateo Silva', 'Data engineer, Orbit', 'Data you can explain'],
      ['Beth Okonkwo', 'Head of people, Stackly', 'Hiring for the work, not the resume'],
      ['Kenji Watanabe', 'CTO, Northlight', 'What we learned'],
    ],
    proj: [
      ['Systems that age well', 'Main hall · Thursday 10:00', 'Keynote'],
      ['Design is a team sport', 'Main hall · Thursday 11:30', 'Talk'],
      ['Shipping without fear', 'Room B · Thursday 11:30', 'Talk'],
      ['Open source, one year in', 'Room C · Thursday 11:30', 'Talk'],
      ['Hands on: accessible forms', 'Workshop room · Thursday 13:30', 'Workshop'],
      ['What users do, not what they say', 'Main hall · Thursday 14:30', 'Talk'],
      ['Growing a team from three to thirty', 'Room B · Thursday 14:30', 'Talk'],
      ['Roadmaps that survive contact', 'Room C · Thursday 14:30', 'Talk'],
      ['Design systems without the tax', 'Main hall · Friday 10:00', 'Talk'],
      ['Data you can explain', 'Room B · Friday 10:00', 'Talk'],
      ['Hiring for the work, not the resume', 'Room C · Friday 10:00', 'Talk'],
      ['What we learned', 'Main hall · Friday 16:30', 'Keynote'],
    ],
    quote: [
      ['Twenty minute talks were the right size. I came away with six things I could try the next Monday.', 'Chloe Martin', 'Engineering lead, Parcel'],
      ['The hallway track really is the best track. I met my next hire between two sessions.', 'Tomas Herrera', 'CTO, Stackly'],
      ['The most welcoming conference I have been to, with captions, a quiet room and food for everyone.', 'Fatima Ali', 'Accessibility consultant'],
      ['Speaking here was a pleasure. Written feedback, a rehearsal slot and a room that listened.', 'Joseph Mutiso', 'Speaker, last year'],
    ],
    stat: [['40', 'Speakers on three tracks'], ['2 days', 'Of talks and workshops'], ['600', 'People, never more'], ['3', 'Tracks to choose from'], ['100%', 'Of talks recorded'], ['5th', 'Year']],
    hours: [['Doors open', 'Thursday, 8:30 am'], ['Talks', 'Thursday and Friday, 10 am to 6 pm'], ['Evening party', 'Thursday, from 7 pm']],
    open: ['Doors open', 'Thursday, 8:30 am', 'When', 'Thursday and Friday, with doors open from 8:30 am'],
    faq: [
      ['Is lunch included?', 'Yes. Lunch, coffee and snacks are included on both days, with vegetarian, vegan and halal choices at every meal.'],
      ['Can I transfer or refund my ticket?', 'Tickets can be passed to a colleague at any time and refunded up to thirty days before the event.'],
      ['Will the talks be recorded?', 'Every talk is filmed and published within a week, free for everyone, with captions and a transcript.'],
      ['Is the venue accessible?', 'Yes. It is step free throughout, with live captions in the main hall, a quiet room and an accessible toilet on every floor.'],
      ['Can I bring a guest to the evening party?', 'The party is for ticket holders and speakers. Write to us and we will arrange a guest ticket.'],
      ['How do I apply to speak?', 'The call for speakers opens in the spring. Proposals are read without names and every applicant gets written feedback.'],
    ],
    cta: ['Get tickets', 'See the programme', 'Become a speaker'], area: ['Step free venue', 'Every talk recorded', 'A code of conduct we enforce'],
    brands: ['Offsite 26', 'Signal Summit', 'Craft Week', 'Open Forum', 'Northlight', 'Makers Day'],
    // the kit's voice
    sells: ['tickets', 'a ticket'],
    labels: ['Tickets', 'Speakers', 'Programme', 'Past years', 'Venue', 'FAQ', 'Times', 'Come to the venue'],
    h2: ['Tickets', 'The speakers', 'The programme', 'Plan your trip', 'What people say'],
    step: [
      ['Choose a ticket', 'Early bird, standard, student or group. Lunch and the evening party are in every one.'],
      ['Pick your sessions', 'Build your own schedule from three tracks. You can change it until the day before.'],
      ['Plan your trip', 'Hotels, trains and the quiet room are all on the venue page.'],
      ['Come and say hello', 'Doors open at half past eight. Your badge and a coffee are waiting.'],
    ],
  },
};
