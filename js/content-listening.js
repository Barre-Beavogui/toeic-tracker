/* Contenu Listening. L'audio est lu par la synthèse vocale du navigateur (anglais).
   Part 1 : scène décrite (à la place de la photo) + 4 phrases entendues.
   Part 2 : une question + 3 réponses entendues.
   Part 3 : conversation (M = homme, W = femme) + 3 questions écrites.
   Part 4 : monologue + 3 questions écrites. */

window.LISTENING_LESSONS = {
  p1: { title: 'Part 1 : décrire une photo', html: `
<p>6 photos, 4 phrases entendues (non écrites), une seule décrit correctement la photo.</p>
<ul><li><b>Avant l'audio</b> : regarde la photo 3 secondes et nomme en anglais ce que tu vois : qui, quoi, où (<i>a woman, typing, at a desk</i>).</li>
<li><b>Pièges classiques</b> : le bon objet avec la mauvaise action (<i>He's <b>repairing</b> the bike</i> alors qu'il le pousse) ; un mot qui sonne pareil (<i>copy / coffee</i>, <i>walk / work</i>) ; une chose qu'on ne voit pas.</li>
<li><b>Passif progressif</b> = une action en cours faite par quelqu'un : <i>The road <b>is being repaired</b></i> (il faut voir quelqu'un travailler). Passif parfait = un état : <i>The chairs <b>have been stacked</b></i> (elles sont empilées).</li>
<li>Quand il n'y a personne sur la photo, toute phrase qui parle d'une personne est fausse.</li></ul>` },
  p2: { title: 'Part 2 : question-réponse', html: `
<p>25 questions, 3 réponses possibles. Rien n'est écrit : tout se joue sur les <b>premiers mots</b>.</p>
<ul><li><b>Retiens le mot interrogatif</b> : Who → une personne ; When → un moment ; Where → un lieu ; Why → une raison (<i>Because…, To…</i>) ; How long / How much / How often → durée, prix, fréquence.</li>
<li><b>Piège n°1</b> : la réponse qui <b>répète un mot</b> de la question est souvent fausse.</li>
<li><b>Piège n°2</b> : réponse oui/non à une question en Wh- : <i>Where is the meeting? – <b>Yes</b>, it is.</i> → toujours faux.</li>
<li><b>Réponses indirectes</b> souvent justes : <i>When is the report due? – <b>Let me check with my manager.</b></i></li>
<li>Questions-suggestions : <i>Why don't we…? / Would you like…? / Could you…?</i> → réponse <i>Sure / That's a good idea / I'd be happy to</i>.</li></ul>` },
  p3: { title: 'Part 3 : conversations', html: `
<p>13 conversations, 3 questions chacune. Les questions sont <b>écrites</b> : c'est ton meilleur atout.</p>
<ul><li><b>Lis les 3 questions avant l'audio</b> (pendant les consignes ou la conversation précédente). Souligne mentalement : qui, quoi, problème, prochaine action.</li>
<li>Les réponses arrivent <b>dans l'ordre</b> des questions.</li>
<li>Question 1 = souvent le <b>sujet</b> ou le <b>lieu</b> (début de la conversation). Question 3 = souvent la <b>suite</b> (<i>What will the man do next?</i>) → écoute la fin : <i>I'll…, Let me…</i></li>
<li>Les bonnes réponses <b>reformulent</b> : on entend <i>the printer isn't working</i>, la réponse dit <i>A machine is broken</i>.</li></ul>` },
  p4: { title: 'Part 4 : monologues', html: `
<p>10 annonces, messages, publicités ou discours, 3 questions chacun.</p>
<ul><li>Même méthode que la Part 3 : <b>lire les questions avant</b>.</li>
<li>Identifie vite le <b>type de texte</b> : message téléphonique (<i>Hi, this is…</i>), annonce (<i>Attention passengers…</i>), visite guidée, publicité, bulletin météo ou trafic.</li>
<li>Questions fréquentes : <i>Who is the speaker? Where is the announcement being made? What are listeners asked to do?</i> → la demande arrive souvent à la fin (<i>Please…, Be sure to…, Don't forget…</i>).</li>
<li>Note mentalement les <b>chiffres, horaires et jours</b> : ils sont souvent l'objet d'une question.</li></ul>` }
};

window.PART1 = [
  { scene: 'Une femme est assise à un bureau et tape sur le clavier d\'un ordinateur portable.', s: ['The woman is typing on a laptop.', 'The woman is putting on her glasses.', 'The woman is copying some documents.', 'The woman is leaving the office.'], a: 0 },
  { scene: 'Deux hommes portent une grande boîte en carton dans un couloir.', s: ['They\'re opening a box.', 'They\'re carrying a box together.', 'They\'re sitting on some boxes.', 'They\'re painting the hallway.'], a: 1 },
  { scene: 'Des chaises sont empilées contre un mur, dans une salle vide.', s: ['People are sitting in a row.', 'A man is moving some chairs.', 'Some chairs have been stacked against a wall.', 'The room is full of people.'], a: 2 },
  { scene: 'Un ouvrier en casque répare un lampadaire depuis une échelle.', s: ['A worker is climbing down a hill.', 'A worker is repairing a light from a ladder.', 'A ladder is lying on the ground.', 'A worker is taking off his helmet.'], a: 1 },
  { scene: 'Des voitures sont garées le long d\'une rue bordée d\'arbres. Personne n\'est visible.', s: ['A man is parking his car.', 'Cars are parked along the street.', 'Trees are being planted.', 'People are crossing the street.'], a: 1 },
  { scene: 'Une femme verse du café dans une tasse au comptoir d\'un café.', s: ['She\'s pouring coffee into a cup.', 'She\'s making some copies.', 'She\'s washing some cups.', 'She\'s paying at the register.'], a: 0 },
  { scene: 'Un homme montre un graphique sur un écran devant des collègues assis.', s: ['The man is turning off the screen.', 'The audience is standing in line.', 'A man is giving a presentation.', 'A man is drawing on a whiteboard.'], a: 2 },
  { scene: 'Des fruits et légumes sont exposés sur les étals d\'un marché.', s: ['Produce is on display at a market.', 'A vendor is weighing some fruit.', 'Customers are paying for vegetables.', 'The market is closed.'], a: 0 },
  { scene: 'Un bateau est amarré à un quai ; il n\'y a personne.', s: ['A boat is docked at a pier.', 'People are boarding a boat.', 'A boat is sailing on the sea.', 'Fishermen are pulling a net.'], a: 0 },
  { scene: 'Une femme arrose des plantes sur un balcon.', s: ['She\'s planting some flowers.', 'She\'s watering some plants.', 'She\'s cleaning the windows.', 'She\'s hanging up some laundry.'], a: 1 },
  { scene: 'Des ouvriers goudronnent une route ; des cônes orange sont posés.', s: ['The road is being paved.', 'The road has been closed for years.', 'Cars are driving quickly.', 'Workers are resting on a bench.'], a: 0 },
  { scene: 'Un homme examine un document en tenant un stylo, dans une bibliothèque.', s: ['He\'s shelving some books.', 'He\'s reviewing a document.', 'He\'s signing a contract at a bank.', 'He\'s reaching for a book.'], a: 1 },
  { scene: 'Des valises sont alignées sur un tapis à bagages dans un aéroport.', s: ['Suitcases are on a conveyor belt.', 'A woman is packing a suitcase.', 'Passengers are boarding a plane.', 'Bags are being loaded onto a truck.'], a: 0 },
  { scene: 'Deux femmes se serrent la main dans un hall d\'accueil.', s: ['They\'re shaking hands.', 'They\'re waving goodbye.', 'They\'re exchanging business cards.', 'They\'re opening the door.'], a: 0 },
  { scene: 'Un serveur dépose des assiettes sur une table de restaurant.', s: ['A waiter is setting plates on a table.', 'A chef is cooking in a kitchen.', 'Diners are leaving the restaurant.', 'A waiter is taking an order.'], a: 0 }
];

window.PART2 = [
  { q: 'Where is the sales meeting being held?', r: ['In conference room B.', 'Yes, it was very productive.', 'At two o\'clock.'], a: 0 },
  { q: 'When does the new manager start?', r: ['She\'s from the Boston office.', 'Next Monday, I believe.', 'In the main building.'], a: 1 },
  { q: 'Who is responsible for ordering supplies?', r: ['Some paper and pens.', 'Mr. Garcia handles that.', 'Every two weeks.'], a: 1 },
  { q: 'Why was the flight delayed?', r: ['Because of bad weather.', 'Gate twelve.', 'About two hours ago.'], a: 0 },
  { q: 'How long will the renovation take?', r: ['About three weeks.', 'It\'s very long.', 'The lobby and the cafeteria.'], a: 0 },
  { q: 'Would you like some help with those boxes?', r: ['They\'re in the storage room.', 'Thanks, that would be great.', 'I like the blue one.'], a: 1 },
  { q: 'Did you send the invoice to the client?', r: ['Yes, this morning.', 'An invoice number.', 'She sent it.'], a: 0 },
  { q: 'Why don\'t we take a short break?', r: ['Because it\'s broken.', 'Good idea, I need a coffee.', 'For about a week.'], a: 1 },
  { q: 'How much does the training course cost?', r: ['It\'s free for employees.', 'It lasts two days.', 'Of course.'], a: 0 },
  { q: 'Isn\'t the report due tomorrow?', r: ['No, it was extended to Friday.', 'I read it yesterday.', 'Due to the weather.'], a: 0 },
  { q: 'Which hotel did you book for the conference?', r: ['The one near the convention center.', 'Yes, I booked it.', 'Three nights.'], a: 0 },
  { q: 'Could you print ten copies of this agenda?', r: ['The printer\'s on the second floor.', 'Sure, I\'ll do it right away.', 'A cup of coffee.'], a: 1 },
  { q: 'Have you met our new accountant?', r: ['Not yet, is she here today?', 'The account is closed.', 'At the meeting room.'], a: 0 },
  { q: 'When will the shipment arrive?', r: ['It was shipped from Ohio.', 'Let me check the tracking number.', 'At the warehouse.'], a: 1 },
  { q: 'Who\'s going to lead the workshop?', r: ['It\'s in room 4.', 'Probably Ms. Chen.', 'At ten thirty.'], a: 1 },
  { q: 'The printer is out of paper again.', r: ['I\'ll get some from the supply closet.', 'Yes, I printed it.', 'It\'s a new paper.'], a: 0 },
  { q: 'Should we hire more staff or pay overtime?', r: ['Hiring makes more sense long-term.', 'Yes, we should.', 'At the staff meeting.'], a: 0 },
  { q: 'Where can I find the employee handbook?', r: ['It\'s on the company intranet.', 'By hand, please.', 'Every new employee.'], a: 0 },
  { q: 'How often do you visit the factory?', r: ['About once a month.', 'It\'s very big.', 'By train.'], a: 0 },
  { q: 'Would you prefer a window or an aisle seat?', r: ['A window seat, please.', 'I\'d prefer it.', 'Yes, I would.'], a: 0 },
  { q: 'Why is the store closed today?', r: ['It\'s a national holiday.', 'At nine o\'clock.', 'Close to the bank.'], a: 0 },
  { q: 'Can I pay by credit card?', r: ['Yes, we accept all major cards.', 'It\'s a birthday card.', 'Twenty dollars.'], a: 0 },
  { q: 'What time does the presentation begin?', r: ['In the auditorium.', 'At half past two.', 'Mr. Lee is presenting.'], a: 1 },
  { q: 'You\'ve worked here for a long time, haven\'t you?', r: ['Almost ten years now.', 'It\'s a long way.', 'I\'ll work on it.'], a: 0 },
  { q: 'Who should I give my expense report to?', r: ['Leave it with Diane in accounting.', 'It was expensive.', 'Last month\'s report.'], a: 0 },
  { q: 'Is the cafeteria open on weekends?', r: ['Only on Saturdays.', 'The cafe is next door.', 'I already ate.'], a: 0 },
  { q: 'Where did you put the client files?', r: ['In the top drawer of my desk.', 'They\'re for the client.', 'Yes, I filed them.'], a: 0 },
  { q: 'How did the interview go?', r: ['I think it went well.', 'By bus.', 'At three p.m.'], a: 0 },
  { q: 'Do you want to review the contract now or later?', r: ['Let\'s do it after lunch.', 'Yes, I do.', 'It was a long contract.'], a: 0 },
  { q: 'When is the deadline for the proposal?', r: ['The end of the week.', 'The proposal was approved.', 'A dead battery.'], a: 0 },
  { q: 'Has the budget been approved yet?', r: ['The board will vote on Thursday.', 'Yes, I\'ll approve.', 'It\'s a big budget.'], a: 0 },
  { q: 'Who left these boxes in the hallway?', r: ['The delivery company, I think.', 'Box number seven.', 'In the hall.'], a: 0 },
  { q: 'Why did Ms. Patel leave early?', r: ['She had a doctor\'s appointment.', 'Early in the morning.', 'She left them here.'], a: 0 },
  { q: 'Would you mind closing the window?', r: ['Not at all.', 'It\'s a nice view.', 'I don\'t mind the cold weather report.'], a: 0 },
  { q: 'How many people are coming to the dinner?', r: ['About forty, so far.', 'At seven o\'clock.', 'It was delicious.'], a: 0 },
  { q: 'Where\'s the nearest post office?', r: ['Two blocks down on the left.', 'I posted it yesterday.', 'It opens at nine.'], a: 0 },
  { q: 'Are you taking the train or driving to the conference?', r: ['I\'m flying, actually.', 'The training was useful.', 'Yes, I am.'], a: 0 },
  { q: 'Didn\'t you order a new laptop last week?', r: ['Yes, but it hasn\'t arrived yet.', 'In order of size.', 'The lab is on the top floor.'], a: 0 },
  { q: 'Who won the sales award this year?', r: ['Someone from the Denver branch.', 'It was a great year.', 'One million in sales.'], a: 0 },
  { q: 'Let\'s ask the supplier for a discount.', r: ['That\'s worth a try.', 'At a discount store.', 'He supplied it.'], a: 0 }
];

window.PART3 = [
  { lines: [
    ['W', 'Hi, I\'m calling about the printer on the third floor. It\'s been making a strange noise all morning.'],
    ['M', 'Thanks for letting me know. Is it still printing?'],
    ['W', 'It is, but the pages are coming out with black lines across them.'],
    ['M', 'That sounds like a problem with the toner. I\'ll bring a new cartridge up in about twenty minutes.']],
    qs: [
      { q: 'What is the woman calling about?', o: ['A broken printer', 'A late delivery', 'A noisy office', 'A billing error'], a: 0 },
      { q: 'What problem does the woman mention?', o: ['The printer will not turn on', 'Pages have lines on them', 'Paper is jammed', 'The printer is too slow'], a: 1 },
      { q: 'What will the man do next?', o: ['Order a new printer', 'Call a technician', 'Bring a replacement part', 'Send an e-mail'], a: 2 }
    ] },
  { lines: [
    ['M', 'Good morning, I\'d like to book a table for eight people this Friday evening.'],
    ['W', 'Certainly. What time would you like?'],
    ['M', 'Around seven thirty. It\'s a farewell dinner for a colleague, so a private room would be ideal.'],
    ['W', 'Our private room is available, but there\'s a minimum charge of four hundred dollars.']],
    qs: [
      { q: 'Where does the woman most likely work?', o: ['At a hotel', 'At a restaurant', 'At a travel agency', 'At a catering company'], a: 1 },
      { q: 'What is the occasion?', o: ['A product launch', 'A birthday', 'A colleague\'s farewell', 'A client meeting'], a: 2 },
      { q: 'What does the woman mention about the private room?', o: ['It is already booked', 'It has a minimum charge', 'It seats only six people', 'It closes at seven'], a: 1 }
    ] },
  { lines: [
    ['W', 'Daniel, have you finished the slides for tomorrow\'s presentation to the client?'],
    ['M', 'Almost. I\'m still waiting for the latest sales figures from the accounting department.'],
    ['W', 'I spoke to Maria in accounting this morning. She said she\'d send them before noon.'],
    ['M', 'Great. Then I can add them and send you the final version by three o\'clock.']],
    qs: [
      { q: 'What are the speakers preparing?', o: ['A budget report', 'A client presentation', 'A training session', 'A job interview'], a: 1 },
      { q: 'What is the man waiting for?', o: ['Approval from a manager', 'Sales figures', 'A new computer', 'Client feedback'], a: 1 },
      { q: 'When will the man send the final version?', o: ['Before noon', 'By three o\'clock', 'Tomorrow morning', 'At the end of the week'], a: 1 }
    ] },
  { lines: [
    ['M', 'Excuse me, I\'m supposed to be on the 10:15 train to Manchester, but I don\'t see it on the departures board.'],
    ['W', 'I\'m sorry, sir. That train has been cancelled due to a signal problem.'],
    ['M', 'Oh no. I have a meeting there at one o\'clock.'],
    ['W', 'There\'s a bus service replacing it. It leaves from the front entrance in ten minutes, and your ticket is valid on it.']],
    qs: [
      { q: 'Where is the conversation taking place?', o: ['At an airport', 'At a train station', 'At a bus stop', 'At a hotel'], a: 1 },
      { q: 'Why was the train cancelled?', o: ['Bad weather', 'A staff shortage', 'A signal problem', 'A late arrival'], a: 2 },
      { q: 'What does the woman suggest?', o: ['Taking a replacement bus', 'Buying a new ticket', 'Waiting for the next train', 'Rescheduling the meeting'], a: 0 }
    ] },
  { lines: [
    ['W', 'I noticed that our office supply costs went up a lot last quarter.'],
    ['M', 'Yes, our usual supplier raised its prices by fifteen percent.'],
    ['W', 'Maybe we should compare offers from other companies.'],
    ['M', 'Good idea. I\'ll ask three suppliers for quotes and we can review them at next week\'s meeting.']],
    qs: [
      { q: 'What are the speakers discussing?', o: ['Rising costs', 'A new office', 'Staff training', 'A sales target'], a: 0 },
      { q: 'By how much did prices increase?', o: ['Five percent', 'Ten percent', 'Fifteen percent', 'Fifty percent'], a: 2 },
      { q: 'What will the man do?', o: ['Cancel an order', 'Request quotes', 'Call a meeting today', 'Sign a contract'], a: 1 }
    ] },
  { lines: [
    ['M', 'Hi, Sarah. Are you going to the training session on the new accounting software this afternoon?'],
    ['W', 'I\'d like to, but I have a call with a client in Tokyo at two.'],
    ['M', 'They\'re recording the session, so you can watch it later on the intranet.'],
    ['W', 'Perfect. I\'ll watch it tomorrow morning, then.']],
    qs: [
      { q: 'What is the training session about?', o: ['Customer service', 'Accounting software', 'Safety rules', 'Sales techniques'], a: 1 },
      { q: 'Why can\'t the woman attend?', o: ['She is on vacation', 'She has a client call', 'She is not invited', 'She is sick'], a: 1 },
      { q: 'What will the woman do tomorrow?', o: ['Watch a recording', 'Fly to Tokyo', 'Call the man', 'Install the software'], a: 0 }
    ] },
  { lines: [
    ['W', 'Welcome to Greenway Apartments. How can I help you?'],
    ['M', 'I saw your listing online for a two-bedroom apartment. Is it still available?'],
    ['W', 'Yes, it is. The rent is fourteen hundred a month, utilities included. Would you like to see it?'],
    ['M', 'Yes, please. Could I also bring my wife this evening to look at it with me?']],
    qs: [
      { q: 'Who most likely is the woman?', o: ['A real estate agent', 'A hotel receptionist', 'A bank employee', 'A construction worker'], a: 0 },
      { q: 'What is included in the rent?', o: ['Parking', 'Furniture', 'Utilities', 'Internet only'], a: 2 },
      { q: 'What does the man ask?', o: ['To lower the rent', 'To come back with his wife', 'To sign a lease today', 'To see a larger apartment'], a: 1 }
    ] },
  { lines: [
    ['M', 'Jennifer, the client called. They want to move the product launch up by two weeks.'],
    ['W', 'Two weeks? That\'s going to be difficult. The packaging isn\'t ready yet.'],
    ['M', 'I know. Could we ask the design team to work over the weekend?'],
    ['W', 'Let me talk to their manager first. I\'ll let you know by the end of the day.']],
    qs: [
      { q: 'What does the client want to do?', o: ['Cancel the launch', 'Change the packaging', 'Launch the product earlier', 'Lower the price'], a: 2 },
      { q: 'What problem does the woman mention?', o: ['The packaging is not ready', 'The budget is too small', 'The client is unhappy', 'The team is on vacation'], a: 0 },
      { q: 'What will the woman do first?', o: ['Call the client', 'Speak to a manager', 'Work over the weekend', 'Send a new design'], a: 1 }
    ] },
  { lines: [
    ['W', 'Hello, I bought this coffee maker here last week, and it already stopped working.'],
    ['M', 'I\'m sorry to hear that. Do you have your receipt?'],
    ['W', 'Yes, here it is. I\'d prefer a refund rather than a replacement.'],
    ['M', 'No problem. Since it\'s within thirty days, I can refund the full amount to your card.']],
    qs: [
      { q: 'Why is the woman at the store?', o: ['To buy a gift', 'To return a product', 'To apply for a job', 'To pick up an order'], a: 1 },
      { q: 'What does the man ask for?', o: ['A receipt', 'An ID card', 'A phone number', 'A product code'], a: 0 },
      { q: 'What will the woman receive?', o: ['A replacement', 'A store credit', 'A full refund', 'A discount coupon'], a: 2 }
    ] },
  { lines: [
    ['M', 'Did you hear that the company is opening a new branch in Lisbon next year?'],
    ['W', 'Yes! They\'re looking for someone from our team to manage it for the first six months.'],
    ['M', 'You speak Portuguese, don\'t you? You should apply.'],
    ['W', 'I\'m thinking about it. The application deadline is next Friday, so I\'ll update my résumé this weekend.']],
    qs: [
      { q: 'What is the company planning to do?', o: ['Close an office', 'Open a new branch', 'Hire a new CEO', 'Merge with a competitor'], a: 1 },
      { q: 'Why does the man suggest the woman apply?', o: ['She has management experience', 'She speaks Portuguese', 'She lives in Lisbon', 'She wants a promotion'], a: 1 },
      { q: 'What will the woman do this weekend?', o: ['Travel to Lisbon', 'Update her résumé', 'Meet the manager', 'Study Portuguese'], a: 1 }
    ] },
  { lines: [
    ['W', 'Mark, the air conditioning in the conference room isn\'t working, and we have visitors arriving at ten.'],
    ['M', 'I\'ll call maintenance, but they might not fix it in time.'],
    ['W', 'Is the boardroom on the fifth floor free this morning?'],
    ['M', 'Let me check the booking system. Yes, it\'s free until noon. I\'ll reserve it now.']],
    qs: [
      { q: 'What is the problem?', o: ['A room is too small', 'The air conditioning is broken', 'Visitors are late', 'The elevator is out of order'], a: 1 },
      { q: 'What does the woman suggest?', o: ['Postponing the meeting', 'Using another room', 'Calling the visitors', 'Opening the windows'], a: 1 },
      { q: 'What will the man do now?', o: ['Reserve a room', 'Repair the unit', 'Meet the visitors', 'Order lunch'], a: 0 }
    ] },
  { lines: [
    ['M', 'Hi, this is Tom from Rapid Couriers. I have a package for Ms. Alvarez, but nobody is answering at reception.'],
    ['W', 'Sorry about that, our receptionist is at lunch. I can sign for it. Which entrance are you at?'],
    ['M', 'The one on Elm Street.'],
    ['W', 'Okay, I\'ll come down right now. Give me two minutes.']],
    qs: [
      { q: 'Who is the man?', o: ['A receptionist', 'A delivery person', 'A new employee', 'A security guard'], a: 1 },
      { q: 'Why is nobody at reception?', o: ['The office is closed', 'The receptionist is at lunch', 'It is a holiday', 'The receptionist is sick'], a: 1 },
      { q: 'What will the woman do?', o: ['Call Ms. Alvarez', 'Go to the entrance', 'Reschedule the delivery', 'Open the door remotely'], a: 1 }
    ] }
];

window.PART4 = [
  { text: 'Attention, shoppers. Today only, all winter jackets and boots are thirty percent off. This special offer applies to items in our clothing department on the second floor. Please note that the discount cannot be combined with other coupons. And don\'t forget: members of our loyalty program receive an additional five percent off at the register. Thank you for shopping at Benson\'s.',
    qs: [
      { q: 'Where is this announcement being made?', o: ['At a supermarket', 'At a department store', 'At an airport', 'At a factory'], a: 1 },
      { q: 'What items are on sale?', o: ['Electronics', 'Winter clothing', 'Furniture', 'Books'], a: 1 },
      { q: 'Who can receive an extra discount?', o: ['First-time customers', 'Loyalty program members', 'Employees', 'People with coupons'], a: 1 }
    ] },
  { text: 'Hello, this message is for Mr. David Klein. This is Linda from Dr. Park\'s dental office. I\'m calling to remind you of your appointment tomorrow, Thursday, at 3:30. Please arrive fifteen minutes early to fill out an updated insurance form. If you need to reschedule, please call us back at 555-0182 before 5 p.m. today. Thank you.',
    qs: [
      { q: 'What is the purpose of the call?', o: ['To cancel an appointment', 'To remind about an appointment', 'To request a payment', 'To offer a job'], a: 1 },
      { q: 'What is the listener asked to do?', o: ['Bring a friend', 'Arrive early', 'Pay in advance', 'Send an e-mail'], a: 1 },
      { q: 'When must the listener call back to reschedule?', o: ['Before 5 p.m. today', 'Tomorrow morning', 'On Thursday at 3:30', 'Next week'], a: 0 }
    ] },
  { text: 'Good morning, everyone, and welcome to your first day at Horizon Tech. My name is Ana, and I work in human resources. This morning, you\'ll receive your ID badges and laptops. After lunch, your team leaders will show you around your departments. Before you leave today, please make sure you sign the confidentiality agreement in your welcome folder and return it to me.',
    qs: [
      { q: 'Who are the listeners?', o: ['New employees', 'Clients', 'Investors', 'Job applicants'], a: 0 },
      { q: 'What will happen after lunch?', o: ['A safety test', 'A tour of departments', 'A team dinner', 'A computer training'], a: 1 },
      { q: 'What must listeners do before leaving?', o: ['Return a signed document', 'Take a photo', 'Meet the CEO', 'Choose a parking space'], a: 0 }
    ] },
  { text: 'This is the WKRP traffic update. Drivers heading into the city center should expect delays this morning. Highway 9 is closed between exits 12 and 15 because of road repairs. We recommend taking Riverside Drive instead. The work is expected to be finished by Friday evening. Our next update will be in thirty minutes.',
    qs: [
      { q: 'What is the report mainly about?', o: ['The weather', 'Traffic conditions', 'A sports event', 'Public transportation'], a: 1 },
      { q: 'Why is the highway closed?', o: ['An accident', 'Road repairs', 'A parade', 'Flooding'], a: 1 },
      { q: 'What does the speaker recommend?', o: ['Taking the train', 'Leaving later', 'Using another road', 'Working from home'], a: 2 }
    ] },
  { text: 'Thank you all for coming to this quarterly meeting. I\'m pleased to report that our online sales increased by twenty-two percent compared to last quarter, mainly thanks to our new mobile app. However, sales in our physical stores were slightly lower. Next month, we will launch a campaign to bring more customers into our stores, and I\'ll ask each store manager to share their ideas by the end of next week.',
    qs: [
      { q: 'What increased last quarter?', o: ['Store sales', 'Online sales', 'Staff numbers', 'Prices'], a: 1 },
      { q: 'What contributed to the increase?', o: ['A new mobile app', 'Lower prices', 'A TV advertisement', 'A new store'], a: 0 },
      { q: 'What are store managers asked to do?', o: ['Reduce costs', 'Share ideas', 'Hire staff', 'Close early'], a: 1 }
    ] },
  { text: 'Welcome aboard Coastal Airlines flight 248 to Vancouver. Our flight time today will be approximately two hours and fifteen minutes. In a few moments, our cabin crew will begin the safety demonstration. Please make sure your seat belts are fastened and your electronic devices are in airplane mode. Snacks and drinks will be served shortly after takeoff.',
    qs: [
      { q: 'Who is most likely speaking?', o: ['A pilot or flight attendant', 'A travel agent', 'A tour guide', 'A ticket seller'], a: 0 },
      { q: 'How long is the flight?', o: ['One hour', 'Two hours and fifteen minutes', 'Three hours', 'Fifteen minutes'], a: 1 },
      { q: 'What will happen after takeoff?', o: ['A movie will be shown', 'Snacks will be served', 'Passengers can change seats', 'Duty-free sales will begin'], a: 1 }
    ] },
  { text: 'Hi Jessica, it\'s Paul from the marketing department. I\'ve looked at the brochure draft you sent yesterday, and it looks great. I just have one small comment: the phone number on the back page is our old one. Could you replace it with the new number before sending it to the printer? I\'ve e-mailed you the correct number. Thanks!',
    qs: [
      { q: 'Why is the speaker calling?', o: ['To give feedback on a brochure', 'To order supplies', 'To schedule a meeting', 'To introduce a new employee'], a: 0 },
      { q: 'What problem does the speaker mention?', o: ['A price is wrong', 'A phone number is outdated', 'A photo is missing', 'The brochure is too long'], a: 1 },
      { q: 'What did the speaker send by e-mail?', o: ['A new design', 'The correct number', 'An invoice', 'A contract'], a: 1 }
    ] },
  { text: 'Good afternoon and welcome to the Riverside Art Museum. Our guided tour will last about one hour. We\'ll start with the modern sculpture gallery and finish in the photography exhibition on the top floor. Please note that photography is not allowed in the special exhibition rooms. At the end of the tour, you\'re welcome to visit our gift shop, where tour participants get ten percent off.',
    qs: [
      { q: 'Who most likely is the speaker?', o: ['A tour guide', 'An artist', 'A photographer', 'A shop assistant'], a: 0 },
      { q: 'What is not allowed in some rooms?', o: ['Eating', 'Taking photos', 'Talking', 'Bags'], a: 1 },
      { q: 'What do tour participants receive?', o: ['A free poster', 'A discount at the shop', 'A free drink', 'A guidebook'], a: 1 }
    ] },
  { text: 'Are you tired of waiting in line at the bank? With the new FirstCity mobile app, you can deposit checks, transfer money and pay bills anytime, anywhere. Download the app this month and receive a twenty-five-dollar bonus in your account. Visit our website or any FirstCity branch for more details.',
    qs: [
      { q: 'What is being advertised?', o: ['A credit card', 'A mobile banking app', 'A new branch', 'A savings account'], a: 1 },
      { q: 'What can users do with the product?', o: ['Buy stocks', 'Deposit checks', 'Book travel', 'Apply for a loan only'], a: 1 },
      { q: 'What is offered this month?', o: ['A free phone', 'A cash bonus', 'Lower fees', 'A gift card'], a: 1 }
    ] },
  { text: 'Before we begin today\'s workshop on time management, I\'d like to make a quick announcement. The lunch originally planned in the cafeteria will instead be served here in this room, because the cafeteria is being repainted. Lunch will arrive at 12:30. Also, the afternoon session will end thirty minutes early, at four o\'clock, so everyone can avoid the evening traffic.',
    qs: [
      { q: 'What is the topic of the workshop?', o: ['Public speaking', 'Time management', 'Customer service', 'Leadership'], a: 1 },
      { q: 'Why has the lunch location changed?', o: ['The cafeteria is being repainted', 'The room is too small', 'The caterer is late', 'It is raining'], a: 0 },
      { q: 'When will the afternoon session end?', o: ['At 3:30', 'At 4:00', 'At 4:30', 'At 12:30'], a: 1 }
    ] }
];
