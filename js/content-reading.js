/* Contenu Reading : Part 6 (textes à trous) et Part 7 (compréhension). */

window.READING_LESSONS = {
  p5: { title: 'Part 5 : gérer son temps', html: `
<p>30 phrases à trou. <b>Objectif : 10 minutes maximum</b> pour toute la Part 5, soit 20 secondes par question.</p>
<ul><li><b>Étape 1</b> : regarde les 4 options. Même famille de mots → question de grammaire (type de mot, temps, pronom). Mots différents → question de vocabulaire.</li>
<li><b>Étape 2</b> : lis seulement autour du trou pour la grammaire ; lis toute la phrase pour le vocabulaire.</li>
<li><b>Étape 3</b> : si tu hésites plus de 30 secondes, coche une réponse et passe. Chaque minute gagnée ici sert à la Part 7.</li></ul>` },
  p6: { title: 'Part 6 : textes à trous', html: `
<p>4 textes (e-mails, annonces, articles), 4 trous chacun. Trois trous ressemblent à la Part 5, le quatrième demande d'<b>insérer une phrase entière</b>.</p>
<ul><li>Lis le texte <b>en entier</b>, rapidement : le bon temps verbal ou le bon mot de liaison dépend souvent de la phrase d'avant ou d'après.</li>
<li>Pour la phrase à insérer : cherche un <b>lien logique</b> avec la phrase précédente (un pronom <i>this, they, it</i> qui renvoie à quelque chose, un mot comme <i>however, also</i>).</li>
<li>Objectif : environ 2 minutes par texte.</li></ul>` },
  p7: { title: 'Part 7 : lire vite et bien', html: `
<p>54 questions sur des textes simples, doubles et triples. C'est la partie la plus longue : il faut garder <b>au moins 55 minutes</b> pour elle.</p>
<ul><li><b>Lis d'abord les questions</b>, puis cherche la réponse dans le texte (<i>scanning</i>). Ne lis pas tout le texte mot à mot.</li>
<li><b>Skimming</b> : le titre, la première et la dernière phrase donnent le sujet et le but (<i>What is the purpose of the e-mail?</i>).</li>
<li>Les bonnes réponses <b>reformulent</b> le texte. Une option qui reprend exactement les mots du texte peut être un piège.</li>
<li>Questions <i>NOT true</i> : vérifie chaque option une par une dans le texte et élimine.</li>
<li>Textes multiples : une question au moins demande de <b>croiser</b> deux documents (une date dans l'e-mail + un tarif dans le tableau).</li></ul>` }
};

/* Part 6 : le texte contient [1] … [4] ; chaque blank a ses options. */
window.PART6 = [
  { title: 'E-mail : changement d\'horaires', text: `To: All staff<br>From: Facilities Management<br>Subject: Elevator maintenance<br><br>Please be aware that the main elevators [1] out of service this Saturday from 8 a.m. to 2 p.m. Technicians will be performing the annual safety inspection. [2] During this time, employees who need to access the building should use the stairs or the freight elevator at the back of the building. We apologize for any [3] this may cause. If you have questions, please contact the facilities office at extension 204. Thank you for your [4].`,
    blanks: [
      { o: ['were', 'will be', 'have been', 'being'], a: 1, e: '« this Saturday » est dans le futur → will be.' },
      { o: ['The inspection is required by law.', 'The cafeteria will serve lunch.', 'Our sales increased last year.', 'Please submit your timesheets.'], a: 0, e: 'Phrase qui complète l\'information sur l\'inspection.' },
      { o: ['convenient', 'inconvenience', 'inconvenient', 'conveniently'], a: 1, e: 'Après « any », un nom : inconvenience.' },
      { o: ['understand', 'understanding', 'understood', 'understandable'], a: 1, e: 'Après « your », un nom : understanding.' }
    ] },
  { title: 'Annonce : ouverture d\'un magasin', text: `Fresh Market is pleased to announce the [1] of its newest store on Harbor Avenue on May 3. The store will offer a wide selection of local produce, freshly baked bread and international foods. To celebrate, the first 100 customers [2] a free reusable shopping bag. [3] The store will be open daily from 7 a.m. to 10 p.m., [4] it the perfect place for early risers and late shoppers alike.`,
    blanks: [
      { o: ['open', 'opening', 'opened', 'opens'], a: 1, e: 'Après « the », un nom : opening.' },
      { o: ['received', 'will receive', 'receiving', 'have received'], a: 1, e: 'Événement futur (May 3) → will receive.' },
      { o: ['In addition, all products will be 10 percent off during the first week.', 'The store closed last year.', 'Our employees work in the warehouse.', 'Please return your bag.'], a: 0, e: 'Continue la liste des avantages de l\'ouverture.' },
      { o: ['make', 'makes', 'making', 'made'], a: 2, e: 'Participe présent qui ajoute une conséquence : making it…' }
    ] },
  { title: 'Lettre : confirmation de candidature', text: `Dear Ms. Romero,<br><br>Thank you for your application for the position of marketing assistant. We have received a large number of applications, and we are currently [1] them. [2] We will contact the selected candidates by May 20 to schedule interviews. Interviews [3] place at our head office during the last week of May. We appreciate your interest in Delta Consulting and wish you the best of luck.<br><br>Sincerely,<br>Karen Wu, Human Resources [4]`,
    blanks: [
      { o: ['review', 'reviews', 'reviewing', 'reviewed'], a: 2, e: '« are currently » + V-ing : reviewing.' },
      { o: ['Due to the high volume, this process may take two weeks.', 'You have been hired.', 'Our office is closed on Sundays.', 'The position has been cancelled.'], a: 0, e: 'Explique le délai, logique après « a large number of applications ».' },
      { o: ['take', 'will take', 'took', 'taking'], a: 1, e: 'Futur : will take place.' },
      { o: ['Manage', 'Manager', 'Managing', 'Managed'], a: 1, e: 'Titre de la personne : Manager.' }
    ] },
  { title: 'Article : nouveau service de vélos', text: `The city of Brookfield launched a new bike-sharing program last month. So far, the program has been very [1]. More than 5,000 residents have signed up, and the bikes are used about 3,000 times a day. [2] Officials say they plan to add 200 more bikes and 15 new stations next year. "We want to make cycling a [3] option for everyone," said Mayor Lisa Grant. Residents can register online or at [4] of the city\'s public libraries.`,
    blanks: [
      { o: ['success', 'successful', 'successfully', 'succeed'], a: 1, e: 'Après « very », un adjectif : successful.' },
      { o: ['Because of this success, the program will expand.', 'The bikes are very old.', 'Cars are not allowed in the city.', 'The program was cancelled.'], a: 0, e: 'Fait le lien entre les bons chiffres et l\'expansion annoncée.' },
      { o: ['convenience', 'convenient', 'conveniently', 'convene'], a: 1, e: 'Entre « a » et le nom « option » : adjectif convenient.' },
      { o: ['any', 'every', 'much', 'little'], a: 0, e: 'any of the libraries = n\'importe laquelle.' }
    ] },
  { title: 'E-mail : commande retardée', text: `Dear Mr. Okafor,<br><br>We are writing to inform you that your order #48213 has been [1] due to a shortage of one of the components. We now expect to ship it on June 12, one week later than originally planned. [2] As a token of our appreciation for your patience, we [3] a 10 percent discount to your invoice. Please do not hesitate to contact us [4] you have any questions.<br><br>Best regards,<br>Customer Service, Allied Parts`,
    blanks: [
      { o: ['delay', 'delays', 'delayed', 'delaying'], a: 2, e: 'has been + participe passé : delayed.' },
      { o: ['We sincerely apologize for this delay.', 'Your order has already arrived.', 'We are hiring new staff.', 'The component is in stock.'], a: 0, e: 'Excuses logiques après l\'annonce d\'un retard.' },
      { o: ['applied', 'have applied', 'applying', 'apply to'], a: 1, e: 'Action terminée avec résultat présent → have applied.' },
      { o: ['if', 'unless', 'despite', 'whether'], a: 0, e: 'Condition : if you have any questions.' }
    ] },
  { title: 'Note : nouvelle politique de télétravail', text: `To: All employees<br>Subject: Remote work policy<br><br>Starting next month, employees will be allowed to work from home up to two days per week. Requests must be [1] by your direct supervisor. [2] Employees working remotely are expected to remain available by phone and e-mail during regular business hours. The policy will be reviewed after six months to [3] whether it should be extended. Please read the attached document [4] and send any questions to the HR department.`,
    blanks: [
      { o: ['approve', 'approved', 'approving', 'approval'], a: 1, e: 'Passif : must be approved.' },
      { o: ['A request form is available on the intranet.', 'The office will close permanently.', 'Salaries will be reduced.', 'Lunch is served at noon.'], a: 0, e: 'Précise comment faire la demande mentionnée juste avant.' },
      { o: ['determine', 'determined', 'determination', 'determining'], a: 0, e: 'to + base verbale : determine.' },
      { o: ['careful', 'carefully', 'care', 'caring'], a: 1, e: 'Adverbe qui modifie « read » : carefully.' }
    ] }
];

/* Part 7 : passages et questions. */
window.PART7 = [
  { title: 'Annonce', text: `<b>Riverside Community Center – Spring Classes</b><br>Registration for spring classes opens on March 1. Classes include beginner painting (Mondays), conversational Spanish (Wednesdays) and yoga (Saturdays). Each class costs $60 for eight weeks. Residents of Riverside receive a 20 percent discount. Register online at www.riversidecc.org or in person at the front desk. Space is limited to 15 participants per class.`,
    qs: [
      { q: 'What is the purpose of the notice?', o: ['To announce class registration', 'To hire new teachers', 'To advertise a sale', 'To report a closure'], a: 0 },
      { q: 'How much would a Riverside resident pay for one class?', o: ['$40', '$48', '$60', '$75'], a: 1, e: '20 % de réduction sur 60 $ = 48 $.' },
      { q: 'What is NOT mentioned about the classes?', o: ['Their price', 'Their maximum size', 'The teachers\' names', 'How to register'], a: 2 }
    ] },
  { title: 'E-mail', text: `<b>From:</b> Michael Tan<br><b>To:</b> Sophie Laurent<br><b>Subject:</b> Visit next week<br><br>Hi Sophie,<br>I'm writing to confirm my visit to your Lyon office next Tuesday. My flight lands at 9:40 a.m., so I should arrive at your office by 11:00. I'd like to spend the morning meeting your sales team and the afternoon visiting the new warehouse. Could you book a hotel near the office for Tuesday night? I'll fly back to Singapore on Wednesday afternoon.<br>Best,<br>Michael`,
    qs: [
      { q: 'Why did Michael write the e-mail?', o: ['To cancel a trip', 'To confirm a visit', 'To apply for a job', 'To order products'], a: 1 },
      { q: 'What is Sophie asked to do?', o: ['Pick Michael up at the airport', 'Reserve a hotel room', 'Visit Singapore', 'Prepare a sales report'], a: 1 },
      { q: 'When will Michael visit the warehouse?', o: ['Tuesday morning', 'Tuesday afternoon', 'Wednesday morning', 'Wednesday afternoon'], a: 1 }
    ] },
  { title: 'Messagerie instantanée', text: `<b>Kevin Diaz [10:02]</b> : Hi Amy, are you still in the office? The client from Norton Foods just arrived early.<br><b>Amy Chen [10:03]</b> : I'm on my way back from the bank. I'll be there in fifteen minutes.<br><b>Kevin Diaz [10:03]</b> : OK. Should I start the presentation without you?<br><b>Amy Chen [10:04]</b> : Yes, go ahead. The slides are on the shared drive. I'll join you for the pricing part.<br><b>Kevin Diaz [10:05]</b> : Got it.`,
    qs: [
      { q: 'What is the problem?', o: ['A client arrived early', 'The slides are missing', 'The bank is closed', 'The meeting was cancelled'], a: 0 },
      { q: 'At 10:05, what does Kevin mean when he writes "Got it"?', o: ['He found the slides', 'He understands and will start', 'He received a payment', 'He will call the client'], a: 1 },
      { q: 'Which part of the presentation will Amy join?', o: ['The introduction', 'The pricing part', 'The product demo', 'The question session'], a: 1 }
    ] },
  { title: 'Article', text: `<b>Local Bakery Expands Overseas</b><br>Golden Crust, a family-owned bakery founded in Portland in 1995, will open its first international location in Seoul this autumn. The company, which now operates 12 shops in the United States, chose South Korea because of the growing popularity of Western-style pastries there. "Our customers in Seoul will find the same recipes our grandmother created," said co-owner Grace Miller. The Seoul shop will employ about 25 people, most of whom will be hired locally.`,
    qs: [
      { q: 'What is the article mainly about?', o: ['A new bakery recipe', 'A company\'s international expansion', 'A family\'s history', 'Job openings in Portland'], a: 1 },
      { q: 'How many shops does Golden Crust currently operate?', o: ['1', '12', '25', '1995'], a: 1 },
      { q: 'Why did the company choose South Korea?', o: ['Rents are low', 'Western pastries are popular there', 'The owners live there', 'It has a factory there'], a: 1 }
    ] },
  { title: 'Formulaire et e-mail (texte double)', text: `<b>Document 1 – Office Supply Order Form</b><br>Item: Printer paper (box of 10 reams) – Quantity: 3 – Unit price: $45<br>Item: Black ink cartridges – Quantity: 4 – Unit price: $30<br>Item: Desk organizers – Quantity: 2 – Unit price: $18<br>Orders over $250 qualify for free delivery.<br><br><b>Document 2 – E-mail</b><br>From: Jake Morris, Office Manager<br>To: PrintPlus Supplies<br>Hi, I placed an order this morning, but I need to change it. Please remove the desk organizers. Everything else stays the same. Thank you!`,
    qs: [
      { q: 'What was the total of the original order?', o: ['$255', '$291', '$135', '$120'], a: 1, e: '3×45 + 4×30 + 2×18 = 135 + 120 + 36 = 291 $.' },
      { q: 'Why did Jake Morris write the e-mail?', o: ['To cancel the order', 'To modify the order', 'To complain about a delivery', 'To ask for a discount'], a: 1 },
      { q: 'What is suggested about the revised order?', o: ['It will still qualify for free delivery', 'It will be delivered late', 'It includes more paper', 'It costs less than $200'], a: 0, e: '291 − 36 = 255 $, toujours au-dessus de 250 $ : la livraison reste gratuite.' }
    ] },
  { title: 'Offre d\'emploi', text: `<b>Customer Service Representative – Lakeside Hotel</b><br>We are seeking a friendly, organized person to join our front desk team. Responsibilities include checking guests in and out, answering phone calls and handling reservations. Candidates must have at least one year of experience in hospitality and be available to work weekends. Knowledge of a second language is an advantage. To apply, send your résumé and a cover letter to jobs@lakesidehotel.com by April 15.`,
    qs: [
      { q: 'What is a requirement for the job?', o: ['A university degree', 'Weekend availability', 'Speaking three languages', 'A driver\'s license'], a: 1 },
      { q: 'What is NOT a responsibility of the position?', o: ['Answering phone calls', 'Handling reservations', 'Cleaning guest rooms', 'Checking guests in'], a: 2 },
      { q: 'The word "seeking" in line 1 is closest in meaning to', o: ['looking for', 'hiding', 'paying', 'training'], a: 0 }
    ] },
  { title: 'Avis client', text: `<b>★★★★☆ Great service, small issue</b><br>I stayed at the Bayview Inn for three nights last week for a business conference. The staff were extremely helpful, especially Marco at the front desk, who arranged a taxi for me at 5 a.m. The room was clean and quiet. My only complaint is that the Wi-Fi was very slow, which made it difficult to work in the evening. I would still recommend this hotel to other business travelers. – Priya S.`,
    qs: [
      { q: 'Why did Priya stay at the hotel?', o: ['For a vacation', 'For a business conference', 'To visit family', 'For a wedding'], a: 1 },
      { q: 'What did Priya complain about?', o: ['The noise', 'The slow internet', 'The staff', 'The price'], a: 1 },
      { q: 'What is indicated about Marco?', o: ['He is the hotel manager', 'He helped arrange transportation', 'He fixed the Wi-Fi', 'He cleaned the room'], a: 1 }
    ] },
  { title: 'Mémo', text: `<b>MEMO</b><br>To: All department heads<br>From: Rachel Owens, Finance Director<br>Re: Budget proposals<br><br>Please submit your department's budget proposal for next year no later than October 31. Proposals should include expected costs for staff, equipment and training. This year, we ask you to also include a short explanation for any increase of more than 10 percent compared to last year. The finance committee will review all proposals in the second week of November.`,
    qs: [
      { q: 'What is the purpose of the memo?', o: ['To announce budget cuts', 'To request budget proposals', 'To introduce a new director', 'To schedule training'], a: 1 },
      { q: 'What is new this year?', o: ['The deadline', 'Explaining large increases', 'Including staff costs', 'Sending proposals by e-mail'], a: 1 },
      { q: 'When will the committee review the proposals?', o: ['By October 31', 'In early October', 'In the second week of November', 'At the end of the year'], a: 2 }
    ] },
  { title: 'Programme d\'événement et e-mail (texte double)', text: `<b>Document 1 – Annual Tech Forum, Program</b><br>9:00 – Opening speech, Dr. Helen Ross<br>10:00 – Workshop A: Cloud security (Room 1)<br>10:00 – Workshop B: Data analysis (Room 2)<br>12:00 – Lunch (Main hall)<br>13:30 – Panel: The future of AI<br><br><b>Document 2 – E-mail</b><br>From: Forum Organizers<br>To: All participants<br>Please note a change to the program: because of a scheduling conflict, Workshop B will now take place at 15:00 in Room 3. All other sessions are unchanged.`,
    qs: [
      { q: 'What is the purpose of the e-mail?', o: ['To cancel the forum', 'To announce a schedule change', 'To introduce a speaker', 'To change the lunch menu'], a: 1 },
      { q: 'Where will the data analysis workshop now take place?', o: ['Room 1', 'Room 2', 'Room 3', 'Main hall'], a: 2, e: 'Workshop B = Data analysis, déplacé en Room 3.' },
      { q: 'What will happen at 10:00?', o: ['Only the cloud security workshop', 'Both workshops', 'The opening speech', 'The AI panel'], a: 0 }
    ] },
  { title: 'Lettre de réclamation', text: `Dear Customer Service,<br>On September 3, I purchased a Zento X5 vacuum cleaner from your online store (order #77120). It was delivered on September 6. After using it only twice, the motor stopped working. According to your website, all products come with a two-year warranty. I would like either a replacement or a full refund. I have attached a copy of my receipt and a photo of the product's serial number.<br>Sincerely,<br>Omar Haddad`,
    qs: [
      { q: 'Why did Mr. Haddad write the letter?', o: ['To order a new product', 'To report a defective product', 'To ask about delivery times', 'To cancel an order'], a: 1 },
      { q: 'What did Mr. Haddad include with the letter?', o: ['A receipt and a photo', 'The broken motor', 'A warranty card', 'A check'], a: 0 },
      { q: 'When was the product delivered?', o: ['September 3', 'September 6', 'Two years ago', 'The date is not mentioned'], a: 1 }
    ] }
];
