/* Leçons de grammaire TOEIC (Part 5 / Part 6).
   Chaque leçon : explication en français + questions type TOEIC corrigées.
   q = phrase à trou, o = options, a = index de la bonne réponse, e = explication. */
window.GRAMMAR = [
{
  id: 'g01', title: 'La méthode Part 5 : trouver le type de mot',
  summary: 'Avant de lire les options, repère la nature du mot qui manque.',
  html: `
<p>En Part 5, beaucoup de questions se résolvent <b>sans comprendre toute la phrase</b>. Regarde les 4 options : si ce sont des mots de la même famille (<i>success, successful, successfully, succeed</i>), la question porte sur le <b>type de mot</b>.</p>
<table><tr><th>Position du trou</th><th>Type de mot attendu</th><th>Exemple</th></tr>
<tr><td>après <i>the, a, my, their</i></td><td>nom (ou adjectif + nom)</td><td>the <b>decision</b></td></tr>
<tr><td>entre déterminant et nom</td><td>adjectif</td><td>a <b>successful</b> launch</td></tr>
<tr><td>après <i>be, become, seem, remain</i></td><td>adjectif</td><td>The results are <b>impressive</b>.</td></tr>
<tr><td>avant/après un verbe, avant un adjectif</td><td>adverbe (-ly)</td><td>She <b>quickly</b> replied. / <b>highly</b> qualified</td></tr>
<tr><td>après le sujet, phrase sans verbe</td><td>verbe conjugué</td><td>The manager <b>approved</b> it.</td></tr></table>
<p><b>Suffixes à reconnaître :</b> nom <i>-tion, -ment, -ness, -ity, -ance, -er/-or</i> ; adjectif <i>-ful, -ive, -able, -ous, -al, -ic</i> ; adverbe <i>-ly</i> ; verbe <i>-ize, -en, -ify</i>.</p>
<p class="tip">Réflexe : 1) je regarde les options, 2) je regarde les mots juste avant et juste après le trou, 3) je choisis. 20 secondes maximum.</p>`,
  qs: [
    { q: 'The new software will significantly improve the ___ of our customer service team.', o: ['efficient', 'efficiently', 'efficiency', 'efficiencies of'], a: 2, e: 'Après « the » et avant « of », il faut un nom : efficiency.' },
    { q: 'Ms. Tanaka gave a very ___ presentation at the annual meeting.', o: ['inform', 'informative', 'information', 'informatively'], a: 1, e: 'Entre « very » et le nom « presentation », il faut un adjectif : informative.' },
    { q: 'All employees must ___ complete the safety training before March.', o: ['success', 'successful', 'successfully', 'succeed'], a: 2, e: 'Entre le modal « must » et le verbe « complete », on met un adverbe : successfully.' },
    { q: 'The price of raw materials has remained ___ for six months.', o: ['stable', 'stably', 'stability', 'stabilize'], a: 0, e: 'Après « remain » (comme « be »), on met un adjectif : stable.' },
    { q: 'Our sales representatives ___ the client\'s office every Monday.', o: ['visiting', 'visit', 'to visit', 'visitor'], a: 1, e: 'La phrase n\'a pas de verbe conjugué : il faut « visit ».' },
    { q: 'The board was impressed by the ___ of the marketing campaign.', o: ['create', 'creative', 'creatively', 'creativity'], a: 3, e: 'Après « the » et avant « of » : un nom. -ity est un suffixe de nom.' },
    { q: 'Applications will be reviewed ___ by the human resources department.', o: ['careful', 'carefully', 'care', 'caring'], a: 1, e: 'Le verbe passif « will be reviewed » est complété par un adverbe : carefully.' },
    { q: 'Please submit your ___ for reimbursement by Friday.', o: ['request', 'requested', 'requesting', 'requestable'], a: 0, e: 'Après le possessif « your », il faut un nom : request.' },
    { q: 'The hotel offers ___ priced rooms for business travelers.', o: ['reason', 'reasonable', 'reasonably', 'reasoning'], a: 2, e: '« priced » est un adjectif (participe). Devant un adjectif, on met un adverbe : reasonably.' },
    { q: 'Mr. Lopez is ___ for organizing the company picnic this year.', o: ['responsibility', 'responsible', 'responsibly', 'respond'], a: 1, e: '« be responsible for » : après « is », un adjectif.' }
  ]
},
{
  id: 'g02', title: 'Présent simple ou présent continu',
  summary: 'Habitudes et vérités générales vs action en cours ou temporaire.',
  html: `
<table><tr><th></th><th>Présent simple</th><th>Présent continu (be + V-ing)</th></tr>
<tr><td>Usage</td><td>habitude, vérité générale, horaires</td><td>action en cours, situation temporaire, futur planifié</td></tr>
<tr><td>Mots-indices</td><td>every day, usually, always, often, on Mondays</td><td>now, currently, at the moment, this week, presently</td></tr>
<tr><td>Exemple</td><td>The store <b>opens</b> at 9 a.m.</td><td>We <b>are currently renovating</b> the lobby.</td></tr></table>
<p><b>3e personne du singulier :</b> he/she/it + <b>-s</b> (<i>The company <b>employs</b> 200 people</i>).</p>
<p><b>Verbes d'état</b> (jamais au continu) : know, believe, need, want, own, belong, contain, seem, cost. ❌ <i>This package is containing</i> → ✅ <i>This package contains</i>.</p>
<p class="tip">Au TOEIC, « currently » ou « at the moment » dans la phrase = présent continu presque à coup sûr.</p>`,
  qs: [
    { q: 'The cafeteria ___ lunch from 11:30 a.m. to 2:00 p.m. every weekday.', o: ['serving', 'is serve', 'serves', 'serve'], a: 2, e: 'Horaire régulier (every weekday) + sujet singulier : serves.' },
    { q: 'Our engineers are ___ testing the new prototype.', o: ['current', 'currently', 'currency', 'currents'], a: 1, e: 'Entre « are » et « testing » : adverbe currently.' },
    { q: 'Please be quiet; the director ___ an important call right now.', o: ['takes', 'is taking', 'took', 'take'], a: 1, e: '« right now » : action en cours → is taking.' },
    { q: 'This invoice ___ all the items you ordered last week.', o: ['is containing', 'contain', 'contains', 'containing'], a: 2, e: '« contain » est un verbe d\'état : pas de forme en -ing. Sujet singulier → contains.' },
    { q: 'Mr. Kim usually ___ the train to work.', o: ['takes', 'is taking', 'take', 'taken'], a: 0, e: '« usually » = habitude → présent simple, 3e personne : takes.' },
    { q: 'We ___ for a new accountant at the moment.', o: ['look', 'are looking', 'looks', 'looked'], a: 1, e: '« at the moment » → présent continu : are looking.' },
    { q: 'The shuttle bus ___ the airport every thirty minutes.', o: ['leave', 'leaving', 'is leave', 'leaves'], a: 3, e: 'Horaire régulier + singulier : leaves.' },
    { q: 'Ms. Ortiz ___ the Tokyo office this week, so she cannot attend the meeting.', o: ['visits', 'is visiting', 'visit', 'has visit'], a: 1, e: 'Situation temporaire (this week) → is visiting.' }
  ]
},
{
  id: 'g03', title: 'Prétérit ou present perfect',
  summary: 'Moment passé précis vs lien avec le présent.',
  html: `
<table><tr><th></th><th>Prétérit (V-ed / irrégulier)</th><th>Present perfect (have/has + participe passé)</th></tr>
<tr><td>Usage</td><td>action terminée à un moment <b>précis</b> du passé</td><td>bilan, expérience, action qui continue jusqu'à maintenant</td></tr>
<tr><td>Mots-indices</td><td>yesterday, last week, ago, in 2020, when</td><td>since, for, already, yet, recently, so far, just, ever</td></tr>
<tr><td>Exemple</td><td>We <b>signed</b> the contract <b>last Monday</b>.</td><td>Sales <b>have increased since</b> January.</td></tr></table>
<p><b>since</b> + point de départ (since 2019, since Monday). <b>for</b> + durée (for three years).</p>
<p><b>Participes irréguliers fréquents :</b> begin → begun, choose → chosen, write → written, send → sent, buy → bought, take → taken, give → given, grow → grown.</p>
<p class="tip">« ago » ou une date passée = prétérit. « since » = present perfect. Ce sont des points faciles.</p>`,
  qs: [
    { q: 'The company ___ its headquarters to Chicago three years ago.', o: ['has moved', 'moved', 'moves', 'has been moving'], a: 1, e: '« three years ago » = moment précis du passé → prétérit moved.' },
    { q: 'Ms. Chen has worked in the finance department ___ 2018.', o: ['for', 'during', 'since', 'ago'], a: 2, e: '2018 est un point de départ → since.' },
    { q: 'We ___ received your payment yet.', o: ['didn\'t', 'haven\'t', 'don\'t', 'wasn\'t'], a: 1, e: '« yet » + participe « received » → present perfect négatif : haven\'t.' },
    { q: 'The marketing team has ___ finished the new brochure.', o: ['already', 'yet', 'ago', 'since'], a: 0, e: '« already » se place entre have et le participe.' },
    { q: 'Mr. Patel ___ the sales report to the manager yesterday afternoon.', o: ['has sent', 'sent', 'sends', 'has been sent'], a: 1, e: '« yesterday afternoon » → prétérit : sent.' },
    { q: 'Our revenue has grown steadily ___ the past five years.', o: ['since', 'over', 'ago', 'from'], a: 1, e: '« over the past five years » = durée jusqu\'à maintenant (on peut aussi dire « for »).' },
    { q: 'Since the new manager arrived, productivity ___ by 15 percent.', o: ['rose', 'is rising', 'has risen', 'rises'], a: 2, e: '« Since » → present perfect : has risen.' },
    { q: 'When I ___ the office, the meeting had already started.', o: ['have reached', 'reached', 'reach', 'had reach'], a: 1, e: 'Action passée précise (when …) → prétérit reached.' },
    { q: 'The client has not ___ a decision about the proposal.', o: ['make', 'made', 'making', 'makes'], a: 1, e: 'has not + participe passé : made.' }
  ]
},
{
  id: 'g04', title: 'Le futur et le past perfect',
  summary: 'will, be going to, présent après when/if ; had + participe pour l\'antériorité.',
  html: `
<p><b>Futur :</b> <i>will + base verbale</i> (décision, prédiction, promesse) ; <i>be going to</i> (intention, prévision évidente) ; présent continu pour un rendez-vous planifié.</p>
<p><b>Piège très fréquent :</b> après <b>when, as soon as, before, after, until, once, if</b>, on met le <b>présent</b> même si le sens est futur.<br>
✅ <i>We will call you <b>as soon as</b> the parts <b>arrive</b>.</i> ❌ <i>as soon as the parts will arrive</i></p>
<p><b>Futur antérieur :</b> <i>will have + participe</i> = sera terminé avant un moment futur. <i>By next Friday, we <b>will have completed</b> the audit.</i> (Indice : <b>by</b> + moment futur.)</p>
<p><b>Past perfect :</b> <i>had + participe</i> = action antérieure à une autre action passée. <i>When the guests arrived, the chef <b>had</b> already <b>prepared</b> the meal.</i> (Indices : <b>by the time</b> + passé, <b>before</b>, <b>already</b> dans un récit au passé.)</p>`,
  qs: [
    { q: 'Ms. Grant will contact you as soon as she ___ from her business trip.', o: ['will return', 'returns', 'returned', 'returning'], a: 1, e: 'Après « as soon as », présent avec sens futur : returns.' },
    { q: 'By the end of next month, the construction crew ___ the new wing.', o: ['completes', 'will have completed', 'has completed', 'completed'], a: 1, e: '« By the end of next month » = avant un moment futur → futur antérieur.' },
    { q: 'By the time the technician arrived, the printer ___ working again.', o: ['has started', 'had started', 'starts', 'will start'], a: 1, e: '« By the time » + passé → past perfect : had started.' },
    { q: 'The new branch ___ next spring, according to the press release.', o: ['opened', 'will open', 'has opened', 'opening'], a: 1, e: '« next spring » → futur : will open.' },
    { q: 'Please do not leave the building until the fire alarm ___.', o: ['will stop', 'stops', 'stopped', 'stopping'], a: 1, e: 'Après « until », présent : stops.' },
    { q: 'Mr. Silva realized that he ___ his presentation notes at home.', o: ['has left', 'had left', 'leaves', 'will leave'], a: 1, e: 'Oubli antérieur à « realized » (passé) → had left.' },
    { q: 'If the weather ___ good tomorrow, the picnic will take place in the park.', o: ['will be', 'is', 'was', 'be'], a: 1, e: 'Après « if » (condition réelle sur le futur), présent : is.' },
    { q: 'Look at those dark clouds; it ___ rain soon.', o: ['is going to', 'goes to', 'has', 'had'], a: 0, e: 'Prévision évidente → is going to.' }
  ]
},
{
  id: 'g05', title: 'La voix passive',
  summary: 'be + participe passé : très fréquent dans les documents professionnels.',
  html: `
<p><b>Forme :</b> <i>be</i> (au temps voulu) + <b>participe passé</b>. Le complément d'agent est introduit par <b>by</b>.</p>
<table><tr><th>Temps</th><th>Passif</th></tr>
<tr><td>Présent</td><td>The rooms <b>are cleaned</b> daily.</td></tr>
<tr><td>Prétérit</td><td>The order <b>was shipped</b> yesterday.</td></tr>
<tr><td>Present perfect</td><td>The meeting <b>has been postponed</b>.</td></tr>
<tr><td>Futur / modal</td><td>The results <b>will be announced</b>. / Forms <b>must be signed</b>.</td></tr>
<tr><td>Continu</td><td>The road <b>is being repaired</b>.</td></tr></table>
<p><b>Comment savoir si c'est passif ?</b> Le sujet <i>subit</i> l'action et il n'y a <b>pas de complément d'objet</b> après le trou. <i>The package ___ yesterday.</i> → un colis ne livre pas, il est livré → <b>was delivered</b>.</p>
<p class="tip">Si l'option active est suivie d'un objet dans la phrase (<i>The manager approved the budget</i>), c'est actif. Si rien ne suit, pense passif.</p>`,
  qs: [
    { q: 'All travel expenses must ___ by a supervisor.', o: ['approve', 'be approved', 'approving', 'been approved'], a: 1, e: 'Les dépenses sont approuvées : modal + be + participe.' },
    { q: 'The annual conference ___ in Singapore last year.', o: ['held', 'was held', 'has held', 'holding'], a: 1, e: 'La conférence est « tenue » (subit) + last year → was held.' },
    { q: 'The cashier ___ immediately after he was caught stealing.', o: ['was made go', 'resigned him', 'was dismissed', 'dismissed'], a: 2, e: 'Il a été renvoyé : passif was dismissed. « dismissed » actif demanderait un objet.' },
    { q: 'Your order has ___ and will arrive within three days.', o: ['shipped', 'been shipped', 'ship', 'being shipped'], a: 1, e: 'has + been + participe = present perfect passif.' },
    { q: 'The parking lot is currently ___ repaved.', o: ['be', 'been', 'being', 'to be'], a: 2, e: 'Passif continu : is being + participe.' },
    { q: 'Ms. Ford ___ the employee of the year award at the ceremony.', o: ['was given', 'gave to', 'was giving to', 'given'], a: 0, e: 'Elle reçoit le prix : was given (passif avec deux compléments).' },
    { q: 'Visitors are ___ to wear safety helmets in the factory.', o: ['require', 'requiring', 'required', 'requirement'], a: 2, e: 'be required to = être obligé de (passif).' },
    { q: 'The new policy will ___ to all staff next week.', o: ['explain', 'be explained', 'explaining', 'been explained'], a: 1, e: 'La politique sera expliquée : will be explained.' },
    { q: 'The documents ___ by the legal team before the meeting.', o: ['had reviewed', 'had been reviewed', 'have reviewing', 'reviewing'], a: 1, e: 'Rien après le trou sauf « by » → passif : had been reviewed.' }
  ]
},
{
  id: 'g06', title: 'Les familles de mots et les suffixes',
  summary: 'Reconnaître nom, verbe, adjectif, adverbe à la terminaison.',
  html: `
<table><tr><th>Verbe</th><th>Nom</th><th>Adjectif</th><th>Adverbe</th></tr>
<tr><td>decide</td><td>decision</td><td>decisive</td><td>decisively</td></tr>
<tr><td>produce</td><td>product / production / productivity</td><td>productive</td><td>productively</td></tr>
<tr><td>compete</td><td>competition / competitor</td><td>competitive</td><td>competitively</td></tr>
<tr><td>rely</td><td>reliability</td><td>reliable</td><td>reliably</td></tr>
<tr><td>expand</td><td>expansion</td><td>expansive</td><td>—</td></tr>
<tr><td>attract</td><td>attraction</td><td>attractive</td><td>attractively</td></tr></table>
<p><b>Personne ou chose ?</b> <i>-er/-or/-ant/-ee</i> = personne (applicant, employee, supervisor). <i>-tion/-ment</i> = chose ou action (application, employment).<br>
<i>The <b>applicants</b> must submit an <b>application</b>.</i></p>
<p><b>Adjectifs -ed / -ing :</b> <i>-ed</i> = ce qu'on ressent (<i>interested, satisfied</i>), <i>-ing</i> = ce qui provoque (<i>interesting, satisfying</i>). <i>The customers were <b>satisfied</b> with the <b>satisfying</b> results.</i></p>`,
  qs: [
    { q: 'All ___ for the position must have at least three years of experience.', o: ['applications', 'applicants', 'apply', 'applicable'], a: 1, e: 'Ce sont des personnes qui ont de l\'expérience : applicants.' },
    { q: 'The company is known for the ___ of its products.', o: ['reliable', 'reliably', 'reliability', 'rely'], a: 2, e: 'Après « the » et avant « of » : nom reliability.' },
    { q: 'We offer ___ salaries and excellent benefits.', o: ['compete', 'competition', 'competitive', 'competitively'], a: 2, e: 'Avant le nom « salaries » : adjectif competitive.' },
    { q: 'The audience was very ___ in the new product demonstration.', o: ['interesting', 'interested', 'interest', 'interestingly'], a: 1, e: 'Le public ressent de l\'intérêt : interested (-ed).' },
    { q: 'The ___ of the factory will create 200 new jobs.', o: ['expand', 'expanded', 'expansion', 'expansive'], a: 2, e: 'Après « the », avant « of » : nom expansion.' },
    { q: 'The results of the survey were ___ for the management team.', o: ['disappointed', 'disappointing', 'disappoint', 'disappointment'], a: 1, e: 'Les résultats provoquent la déception : disappointing (-ing).' },
    { q: 'Ms. Russo was praised for handling the crisis so ___.', o: ['effective', 'effectively', 'effect', 'effectiveness'], a: 1, e: 'Après « so », modifiant le verbe « handling » : adverbe effectively.' },
    { q: 'The new ___ will start working on Monday.', o: ['employ', 'employment', 'employee', 'employable'], a: 2, e: 'Quelqu\'un qui commence à travailler : employee.' },
    { q: 'Our goal is to ___ the number of customer complaints.', o: ['minimal', 'minimize', 'minimum', 'minimally'], a: 1, e: 'Après « to », un verbe : minimize (-ize = verbe).' }
  ]
},
{
  id: 'g07', title: 'Les pronoms personnels, possessifs et réfléchis',
  summary: 'I/me/my/mine/myself : la bonne forme selon la place.',
  html: `
<table><tr><th>Sujet</th><th>Complément</th><th>Adj. possessif (+ nom)</th><th>Pronom possessif (seul)</th><th>Réfléchi</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td><td>myself</td></tr>
<tr><td>you</td><td>you</td><td>your</td><td>yours</td><td>yourself</td></tr>
<tr><td>he</td><td>him</td><td>his</td><td>his</td><td>himself</td></tr>
<tr><td>she</td><td>her</td><td>her</td><td>hers</td><td>herself</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>its</td><td>itself</td></tr>
<tr><td>we</td><td>us</td><td>our</td><td>ours</td><td>ourselves</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td><td>themselves</td></tr></table>
<ul><li>Devant un verbe conjugué → <b>sujet</b> : <i>Ms. Lee will be late, so <b>she</b> asked me to start.</i></li>
<li>Après un verbe ou une préposition → <b>complément</b> : <i>Please send it to <b>them</b>.</i></li>
<li>Devant un nom → <b>adjectif possessif</b> : <i><b>their</b> report</i>. Seul → <b>pronom possessif</b> : <i>the report is <b>theirs</b></i>.</li>
<li><b>by + réfléchi</b> = tout seul : <i>She completed the project <b>by herself</b>.</i></li>
<li>Réfléchi quand sujet et objet sont la même personne : <i>He introduced <b>himself</b>.</i></li></ul>
<p class="tip">Piège : <i>its</i> (possessif) ≠ <i>it's</i> (= it is).</p>`,
  qs: [
    { q: 'Ms. Lee will be late, so ___ asked me to start the meeting.', o: ['hers', 'her', 'herself', 'she'], a: 3, e: 'Devant le verbe « asked », il faut un sujet : she.' },
    { q: 'Mr. Wong prefers to review the contracts ___.', o: ['he', 'him', 'his', 'himself'], a: 3, e: 'Il les relit lui-même : réfléchi himself.' },
    { q: 'The company announced ___ quarterly results this morning.', o: ['it\'s', 'its', 'it', 'itself'], a: 1, e: 'Devant le nom « results » : adjectif possessif its.' },
    { q: 'If you lose your badge, you can borrow ___.', o: ['my', 'me', 'mine', 'myself'], a: 2, e: 'Pronom seul, sans nom après : mine.' },
    { q: 'Please give the completed forms to Ms. Diaz or ___ assistant.', o: ['she', 'her', 'hers', 'herself'], a: 1, e: 'Devant le nom « assistant » : her (adjectif possessif).' },
    { q: 'The interns organized the event by ___.', o: ['them', 'their', 'themselves', 'theirs'], a: 2, e: 'by + réfléchi = tout seuls : themselves.' },
    { q: 'Our team finished its report, but the sales team has not finished ___.', o: ['their', 'theirs', 'them', 'they'], a: 1, e: 'Pronom seul remplaçant « their report » : theirs.' },
    { q: 'The manager thanked ___ for working overtime.', o: ['we', 'our', 'us', 'ours'], a: 2, e: 'Après le verbe « thanked » : complément us.' },
    { q: 'Each participant must introduce ___ at the beginning of the workshop.', o: ['him or herself', 'he or she', 'his or hers', 'them'], a: 0, e: 'Sujet et objet identiques → réfléchi : himself or herself.' }
  ]
},
{
  id: 'g08', title: 'Les pronoms relatifs',
  summary: 'who, which, that, whose, whom, where, when.',
  html: `
<table><tr><th>Relatif</th><th>Remplace</th><th>Exemple</th></tr>
<tr><td><b>who</b></td><td>une personne (sujet)</td><td>The woman <b>who</b> called is our client.</td></tr>
<tr><td><b>whom</b></td><td>une personne (complément, souvent après préposition)</td><td>the person <b>to whom</b> I spoke</td></tr>
<tr><td><b>which</b></td><td>une chose</td><td>the report <b>which</b> was sent</td></tr>
<tr><td><b>that</b></td><td>personne ou chose (pas après une virgule)</td><td>the product <b>that</b> we launched</td></tr>
<tr><td><b>whose</b></td><td>possession (+ nom)</td><td>the employee <b>whose</b> car was towed</td></tr>
<tr><td><b>where / when</b></td><td>lieu / temps</td><td>the office <b>where</b> I work / the day <b>when</b> we met</td></tr></table>
<p><b>Astuce :</b> si un <b>nom</b> suit directement le trou et qu'il y a une idée de possession → <b>whose</b>. Si un <b>verbe</b> suit → who/which/that.</p>
<p><b>Après une virgule</b>, jamais <i>that</i> : <i>Our CEO, <b>who</b> founded the company in 1990, will retire.</i></p>`,
  qs: [
    { q: 'Employees ___ wish to attend the seminar should register by Friday.', o: ['which', 'who', 'whose', 'whom'], a: 1, e: 'Personnes + verbe « wish » → who (sujet).' },
    { q: 'The client ___ order was delayed has received a full refund.', o: ['who', 'which', 'whose', 'whom'], a: 2, e: 'Nom « order » juste après + possession : whose.' },
    { q: 'The printer, ___ was installed last week, is already broken.', o: ['that', 'who', 'which', 'what'], a: 2, e: 'Chose, après une virgule → which (pas that).' },
    { q: 'This is the hotel ___ the conference will be held.', o: ['which', 'where', 'whose', 'who'], a: 1, e: 'Lieu + phrase complète après → where.' },
    { q: 'The candidate to ___ we offered the job has accepted.', o: ['who', 'whom', 'which', 'whose'], a: 1, e: 'Personne après une préposition → whom.' },
    { q: 'The laptop ___ I bought last month has a two-year warranty.', o: ['who', 'whose', 'that', 'where'], a: 2, e: 'Chose (complément) sans virgule → that (ou which).' },
    { q: 'Mr. Adams, ___ team won the award, gave a short speech.', o: ['who', 'whose', 'whom', 'which'], a: 1, e: 'Son équipe : possession + nom « team » → whose.' },
    { q: 'Friday is the day ___ the payroll is processed.', o: ['when', 'where', 'which', 'who'], a: 0, e: 'Moment + phrase complète → when.' }
  ]
},
{
  id: 'g09', title: 'Les prépositions de temps',
  summary: 'in, on, at, by, until, during, for, within.',
  html: `
<table><tr><th>Préposition</th><th>Usage</th><th>Exemple</th></tr>
<tr><td><b>at</b></td><td>heure précise, moments</td><td>at 3 p.m., at noon, at the end of the month</td></tr>
<tr><td><b>on</b></td><td>jour, date</td><td>on Monday, on May 5, on weekdays</td></tr>
<tr><td><b>in</b></td><td>mois, année, saison, période ; « dans » (futur)</td><td>in June, in 2027, in the morning, in two weeks</td></tr>
<tr><td><b>by</b></td><td>au plus tard (date limite)</td><td>Submit it <b>by</b> Friday.</td></tr>
<tr><td><b>until</b></td><td>jusqu'à (action qui continue)</td><td>The store is open <b>until</b> 9 p.m.</td></tr>
<tr><td><b>during</b></td><td>pendant + nom d'événement</td><td>during the meeting</td></tr>
<tr><td><b>for</b></td><td>pendant + durée</td><td>for three hours</td></tr>
<tr><td><b>within</b></td><td>dans un délai de</td><td>within 30 days of purchase</td></tr></table>
<p class="tip"><b>by</b> vs <b>until</b> : <i>by</i> = deadline (une action ponctuelle avant). <i>until</i> = continuité jusqu'au moment. Question piège classique.</p>`,
  qs: [
    { q: 'All expense reports must be submitted ___ the end of the month.', o: ['until', 'by', 'during', 'since'], a: 1, e: 'Date limite → by.' },
    { q: 'The museum is open ___ 6 p.m. on weekdays.', o: ['by', 'until', 'within', 'on'], a: 1, e: 'Continuité jusqu\'à 18 h → until.' },
    { q: 'The training session will begin ___ 9:30 a.m.', o: ['on', 'in', 'at', 'by'], a: 2, e: 'Heure précise → at.' },
    { q: 'Refunds are available ___ 30 days of purchase.', o: ['within', 'during', 'until', 'at'], a: 0, e: 'Délai → within.' },
    { q: 'Please turn off your phones ___ the presentation.', o: ['for', 'during', 'while', 'within'], a: 1, e: 'Pendant + nom d\'événement → during. « while » demande une phrase.' },
    { q: 'The new store will open ___ March 15.', o: ['in', 'at', 'on', 'by the'], a: 2, e: 'Date précise → on.' },
    { q: 'Mr. Hill has been working on the project ___ six months.', o: ['since', 'for', 'during', 'in'], a: 1, e: 'Durée → for.' },
    { q: 'The factory was built ___ 1998.', o: ['on', 'at', 'in', 'by'], a: 2, e: 'Année → in.' },
    { q: 'We expect to hear from the client ___ two weeks.', o: ['in', 'on', 'at', 'since'], a: 0, e: '« dans deux semaines » (futur) → in.' }
  ]
},
{
  id: 'g10', title: 'Prépositions de lieu et verbes + préposition',
  summary: 'in/on/at pour les lieux, et les associations à connaître par cœur.',
  html: `
<p><b>Lieu :</b> <i>at</i> un point/une adresse (at the reception, at 25 Park Street) ; <i>in</i> un espace fermé, une ville, un pays (in the office, in Paris) ; <i>on</i> une surface, un étage, une rue (on the desk, on the third floor, on Main Street).</p>
<p><b>Mouvement / position :</b> across from (en face de), next to, beside, between, among, along, throughout, opposite, behind, above, below.</p>
<p><b>Associations très testées :</b></p>
<table><tr><th>Verbe / adjectif + préposition</th><th>Sens</th></tr>
<tr><td>responsible <b>for</b></td><td>responsable de</td></tr>
<tr><td>interested <b>in</b> / invest <b>in</b> / participate <b>in</b></td><td>intéressé par / investir dans / participer à</td></tr>
<tr><td>depend <b>on</b> / rely <b>on</b> / focus <b>on</b></td><td>dépendre de / compter sur / se concentrer sur</td></tr>
<tr><td>comply <b>with</b> / deal <b>with</b> / familiar <b>with</b></td><td>se conformer à / traiter / familier de</td></tr>
<tr><td>apply <b>for</b> (un poste) / apply <b>to</b> (une entreprise)</td><td>postuler</td></tr>
<tr><td>eligible <b>for</b> / aware <b>of</b> / in charge <b>of</b></td><td>éligible à / conscient de / en charge de</td></tr>
<tr><td>in accordance <b>with</b> / prior <b>to</b> / due <b>to</b></td><td>conformément à / avant / en raison de</td></tr></table>`,
  qs: [
    { q: 'The conference room is located ___ the third floor.', o: ['in', 'at', 'on', 'over'], a: 2, e: 'Étage → on.' },
    { q: 'All staff must comply ___ the new safety regulations.', o: ['to', 'with', 'for', 'at'], a: 1, e: 'comply with.' },
    { q: 'Ms. Nguyen is in charge ___ the recruitment process.', o: ['for', 'with', 'of', 'on'], a: 2, e: 'in charge of.' },
    { q: 'Our success depends ___ the quality of our customer service.', o: ['of', 'on', 'from', 'in'], a: 1, e: 'depend on.' },
    { q: 'The bank is directly across ___ the train station.', o: ['to', 'from', 'of', 'at'], a: 1, e: 'across from = en face de.' },
    { q: 'Employees are eligible ___ a bonus after one year of service.', o: ['to', 'of', 'for', 'with'], a: 2, e: 'eligible for.' },
    { q: 'Please check in at the front desk prior ___ your appointment.', o: ['of', 'to', 'than', 'for'], a: 1, e: 'prior to = avant.' },
    { q: 'Mr. Bauer applied ___ the position of project manager.', o: ['to', 'for', 'at', 'in'], a: 1, e: 'apply for a position.' },
    { q: 'The company plans to invest heavily ___ renewable energy.', o: ['on', 'at', 'in', 'into the'], a: 2, e: 'invest in.' }
  ]
},
{
  id: 'g11', title: 'Comparatifs et superlatifs',
  summary: '-er than / more … than ; the -est / the most.',
  html: `
<table><tr><th></th><th>Adjectif court (1 syllabe, ou 2 en -y)</th><th>Adjectif long</th></tr>
<tr><td>Comparatif</td><td>adj<b>-er than</b> : cheaper than, easier than</td><td><b>more</b> adj <b>than</b> : more expensive than</td></tr>
<tr><td>Superlatif</td><td><b>the</b> adj<b>-est</b> : the cheapest</td><td><b>the most</b> adj : the most reliable</td></tr></table>
<ul><li>Pas de <b>than</b> → pas de comparatif. <b>the</b> + « of all / in the company / ever » → superlatif.</li>
<li>Irréguliers : good → better → the best ; bad → worse → the worst ; far → farther/further ; little → less → the least.</li>
<li>Égalité : <b>as</b> + adj + <b>as</b> : <i>as efficient as</i>.</li>
<li>Renforcer un comparatif : <b>much / far / significantly</b> + comparatif (<i>much cheaper</i>). ❌ <i>very cheaper</i>.</li>
<li><b>the + comparatif, the + comparatif</b> : <i>The sooner, the better.</i></li></ul>`,
  qs: [
    { q: 'The new model is ___ than the previous one.', o: ['light', 'lighter', 'lightest', 'the lightest'], a: 1, e: '« than » → comparatif, adjectif court : lighter.' },
    { q: 'This is ___ proposal we have received this year.', o: ['more interesting', 'the most interesting', 'interestinger', 'most interesting than'], a: 1, e: 'Superlatif (pas de than), adjectif long : the most interesting.' },
    { q: 'Our prices are ___ lower than our competitors\'.', o: ['very', 'much', 'more', 'most'], a: 1, e: 'Renforcer un comparatif : much (pas very).' },
    { q: 'The second quarter was ___ than the first for most retailers.', o: ['bad', 'worse', 'worst', 'the worst'], a: 1, e: 'Comparatif irrégulier de bad : worse.' },
    { q: 'The new printer is not as ___ as we had hoped.', o: ['fast', 'faster', 'fastest', 'more fast'], a: 0, e: 'as + adjectif de base + as.' },
    { q: 'Of all the candidates, Ms. Reyes is the ___ qualified.', o: ['more', 'most', 'much', 'best of'], a: 1, e: 'Superlatif d\'un adjectif long : the most qualified.' },
    { q: 'The ___ you book your flight, the cheaper it will be.', o: ['early', 'earlier', 'earliest', 'more early'], a: 1, e: 'Structure the + comparatif, the + comparatif : earlier.' },
    { q: 'This year\'s conference attracted ___ participants than last year\'s.', o: ['few', 'fewer', 'fewest', 'less of'], a: 1, e: 'Nom dénombrable pluriel + than → fewer.' }
  ]
},
{
  id: 'g12', title: 'Les modaux',
  summary: 'Modal + base verbale, sans to ni -s.',
  html: `
<table><tr><th>Modal</th><th>Sens</th><th>Exemple</th></tr>
<tr><td>can / could</td><td>capacité, possibilité, demande</td><td>Could you send me the file?</td></tr>
<tr><td>must</td><td>obligation forte, règle</td><td>Visitors must sign in.</td></tr>
<tr><td>have to</td><td>obligation (externe)</td><td>We have to renew the license.</td></tr>
<tr><td>should / ought to</td><td>conseil, recommandation</td><td>You should arrive early.</td></tr>
<tr><td>may / might</td><td>possibilité, permission (may)</td><td>The flight may be delayed.</td></tr>
<tr><td>will / would</td><td>futur / conditionnel, politesse</td><td>Would you like some coffee?</td></tr></table>
<p><b>Règle d'or :</b> modal + <b>base verbale</b>. ❌ <i>must to sign</i>, ❌ <i>can signs</i>, ❌ <i>should signed</i>.</p>
<p><b>Modal + have + participe</b> = passé : <i>should have called</i> (aurait dû appeler), <i>might have missed</i> (a peut-être manqué).</p>
<p><b>don't have to</b> = pas obligé ; <b>must not</b> = interdit.</p>`,
  qs: [
    { q: 'Employees ___ wear their badge at all times; it is a company rule.', o: ['might', 'must', 'would', 'shall'], a: 1, e: 'Règle / obligation → must.' },
    { q: 'Passengers should ___ at the gate 30 minutes before departure.', o: ['arrive', 'to arrive', 'arriving', 'arrived'], a: 0, e: 'Modal + base verbale : arrive.' },
    { q: '___ you please close the door on your way out?', o: ['Should', 'Could', 'Must', 'Might'], a: 1, e: 'Demande polie → Could you…?' },
    { q: 'You ___ bring your own laptop; computers will be provided.', o: ['must not', 'don\'t have to', 'can\'t', 'shouldn\'t to'], a: 1, e: 'Pas obligé (ordinateurs fournis) → don\'t have to.' },
    { q: 'The package ___ arrive tomorrow, but it is not certain.', o: ['must', 'might', 'has to', 'should to'], a: 1, e: 'Possibilité incertaine → might.' },
    { q: 'Mr. Clark should ___ the client before changing the order.', o: ['contact', 'have contacted', 'contacted', 'contacting'], a: 1, e: 'Reproche sur le passé (il aurait dû) → should have contacted.' },
    { q: 'Visitors ___ not take photographs inside the laboratory.', o: ['must', 'have', 'don\'t', 'need'], a: 0, e: 'Interdiction → must not.' },
    { q: 'The manager said that she ___ review the proposal next week.', o: ['will', 'would', 'shall', 'can to'], a: 1, e: 'Discours rapporté au passé : will → would.' }
  ]
},
{
  id: 'g13', title: 'Les mots de liaison',
  summary: 'Conjonction (+ phrase) ou préposition (+ nom) : regarde ce qui suit.',
  html: `
<table><tr><th>Sens</th><th>+ phrase (sujet + verbe)</th><th>+ nom / -ing</th><th>Adverbe (début de phrase, virgule)</th></tr>
<tr><td>Cause</td><td>because, since, as</td><td>because of, due to, owing to</td><td>—</td></tr>
<tr><td>Opposition</td><td>although, even though, while, whereas</td><td>despite, in spite of</td><td>however, nevertheless</td></tr>
<tr><td>Conséquence</td><td>so, so that</td><td>—</td><td>therefore, consequently, as a result</td></tr>
<tr><td>Ajout</td><td>and</td><td>in addition to, besides</td><td>moreover, furthermore, in addition</td></tr>
<tr><td>Condition</td><td>if, unless, provided that, as long as</td><td>in case of</td><td>otherwise</td></tr></table>
<p><b>Méthode :</b> 1) Regarde ce qui suit le trou : une phrase complète ou un groupe nominal ? 2) Puis choisis le sens.</p>
<p><i>The event was cancelled ___ the bad weather.</i> → groupe nominal → <b>due to</b> (pas because).</p>
<p><i>___ the price was high, many customers bought it.</i> → phrase + opposition → <b>Although</b>.</p>
<p class="tip"><b>unless</b> = if … not. <i>Unless you register, you cannot attend.</i></p>`,
  qs: [
    { q: 'The event was cancelled ___ the bad weather.', o: ['because', 'although', 'due to', 'even though'], a: 2, e: '« the bad weather » est un groupe nominal → due to.' },
    { q: '___ the price was high, many customers bought the product.', o: ['Despite', 'Although', 'Because of', 'In spite of'], a: 1, e: 'Phrase complète + opposition → Although.' },
    { q: 'Sales fell in March. ___, the company remained profitable.', o: ['However', 'Although', 'Despite', 'Because'], a: 0, e: 'Début de phrase suivi d\'une virgule → adverbe However.' },
    { q: '___ heavy traffic, the delivery arrived on time.', o: ['Although', 'Even though', 'Despite', 'Because'], a: 2, e: 'Groupe nominal + opposition → Despite.' },
    { q: 'You cannot enter the building ___ you show your ID card.', o: ['if', 'unless', 'despite', 'because of'], a: 1, e: 'Sens « sauf si » → unless.' },
    { q: 'The supplier raised its prices; ___, we are looking for a new one.', o: ['therefore', 'although', 'despite', 'unless'], a: 0, e: 'Conséquence → therefore.' },
    { q: 'Farmers improved yields ___ the development of new techniques.', o: ['because', 'although', 'through', 'so that'], a: 2, e: 'Groupe nominal sans verbe → through (grâce à).' },
    { q: 'Ms. Hall left early ___ she could catch the last train.', o: ['so that', 'due to', 'despite', 'in order'], a: 0, e: 'But + phrase → so that.' },
    { q: '___ to the usual benefits, employees receive a transport allowance.', o: ['Moreover', 'In addition', 'Besides of', 'Furthermore'], a: 1, e: 'In addition to + nom.' }
  ]
},
{
  id: 'g14', title: 'Gérondif (V-ing) ou infinitif (to + V)',
  summary: 'Certains verbes veulent -ing, d\'autres to.',
  html: `
<table><tr><th>+ V-ing</th><th>+ to + base verbale</th></tr>
<tr><td>enjoy, avoid, consider, suggest, recommend, finish, mind, postpone, deny, keep, risk</td><td>want, decide, plan, hope, agree, refuse, offer, promise, expect, afford, manage, intend, aim</td></tr></table>
<ul><li>Après une <b>préposition</b> → toujours <b>-ing</b> : <i>before <b>leaving</b>, interested in <b>joining</b>, thank you for <b>coming</b></i>.</li>
<li>Pièges où <b>to</b> est une préposition (donc -ing) : <b>look forward to</b> meeting, <b>be committed to</b> providing, <b>be used to</b> working, <b>in addition to</b> offering, <b>dedicated to</b> improving.</li>
<li><b>to</b> de but = <i>in order to</i> : <i>We hired more staff <b>to reduce</b> wait times.</i></li>
<li>Après <i>make / let / help</i> + personne : base verbale (<i>let me <b>know</b></i>).</li></ul>`,
  qs: [
    { q: 'We look forward to ___ with you next month.', o: ['work', 'working', 'worked', 'be working'], a: 1, e: 'look forward to + V-ing.' },
    { q: 'The board decided ___ the merger until next year.', o: ['postponing', 'to postpone', 'postpone', 'postponed'], a: 1, e: 'decide + to.' },
    { q: 'Please avoid ___ your car in the loading area.', o: ['to park', 'park', 'parking', 'parked'], a: 2, e: 'avoid + V-ing.' },
    { q: 'Thank you for ___ our customer survey.', o: ['complete', 'completing', 'to complete', 'completed'], a: 1, e: 'Après la préposition for → V-ing.' },
    { q: 'The company is committed to ___ high-quality products.', o: ['provide', 'providing', 'provided', 'provides'], a: 1, e: '« committed to » : to est une préposition → providing.' },
    { q: 'Ms. Park agreed ___ the training session on Friday.', o: ['leading', 'to lead', 'lead', 'led'], a: 1, e: 'agree + to.' },
    { q: 'We hired two more technicians ___ repair times.', o: ['reducing', 'to reduce', 'reduced', 'for reduce'], a: 1, e: 'But → to + base verbale.' },
    { q: 'Mr. Evans suggested ___ the meeting to a larger room.', o: ['to move', 'moving', 'move', 'moved'], a: 1, e: 'suggest + V-ing.' },
    { q: 'Please let us ___ if you have any questions.', o: ['know', 'to know', 'knowing', 'known'], a: 0, e: 'let + personne + base verbale.' }
  ]
},
{
  id: 'g15', title: 'Les conditionnels (if)',
  summary: 'Trois structures à reconnaître immédiatement.',
  html: `
<table><tr><th>Type</th><th>Structure</th><th>Exemple</th></tr>
<tr><td>Réel (futur probable)</td><td>If + présent, will + base</td><td>If you <b>order</b> today, you <b>will receive</b> a discount.</td></tr>
<tr><td>Hypothèse (présent)</td><td>If + prétérit, would + base</td><td>If we <b>had</b> more staff, we <b>would open</b> on Sundays.</td></tr>
<tr><td>Regret (passé)</td><td>If + past perfect, would have + participe</td><td>If I <b>had known</b>, I <b>would have called</b>.</td></tr></table>
<ul><li>Avec <i>be</i> à l'hypothèse : <i>If I <b>were</b> you…</i></li>
<li><b>Inversion formelle</b> (fréquente en Part 5) : <i><b>Should</b> you have any questions, please call us.</i> (= If you have…) ; <i><b>Had</b> we known, we would have…</i> (= If we had known…)</li>
<li>Jamais <i>will</i> ou <i>would</i> dans la partie « if ».</li></ul>`,
  qs: [
    { q: 'If you ___ your order before noon, it will ship the same day.', o: ['place', 'will place', 'placed', 'would place'], a: 0, e: 'Conditionnel réel : If + présent, will.' },
    { q: '___ you have any questions, please contact our help desk.', o: ['Should', 'Would', 'Had', 'Were'], a: 0, e: 'Inversion formelle : Should you have any questions = If you have any questions.' },
    { q: 'If the company had more funding, it ___ a second factory.', o: ['will build', 'would build', 'builds', 'would have built'], a: 1, e: 'If + prétérit → would + base.' },
    { q: 'If we ___ the report earlier, we would have met the deadline.', o: ['start', 'started', 'had started', 'would start'], a: 2, e: 'Regret passé : If + past perfect.' },
    { q: 'If I ___ you, I would accept the offer.', o: ['am', 'was being', 'were', 'will be'], a: 2, e: 'Hypothèse avec be : If I were you.' },
    { q: '___ we known about the traffic, we would have left earlier.', o: ['If', 'Had', 'Have', 'Should'], a: 1, e: 'Inversion : Had we known = If we had known.' },
    { q: 'The meeting will be cancelled if fewer than five people ___.', o: ['register', 'will register', 'registered', 'would register'], a: 0, e: 'Pas de will après if : register.' },
    { q: 'If the shipment had arrived on time, we ___ the event as planned.', o: ['will hold', 'would hold', 'would have held', 'held'], a: 2, e: 'Regret passé → would have held.' }
  ]
},
{
  id: 'g16', title: 'Accord sujet-verbe et quantifieurs',
  summary: 'each, every, few, little, much, many, a number of…',
  html: `
<ul><li><b>each / every / either / neither / everyone / nobody</b> + verbe au <b>singulier</b> : <i>Every employee <b>has</b> a locker.</i></li>
<li><b>Le sujet réel</b> peut être loin du verbe : <i>The list of new products <b>is</b> ready.</i> (sujet = list, singulier).</li>
<li><b>a number of</b> + pluriel + verbe pluriel ; <b>the number of</b> + pluriel + verbe <b>singulier</b>.</li></ul>
<table><tr><th>Dénombrable (pluriel)</th><th>Indénombrable</th></tr>
<tr><td>many, few, a few, fewer, several, a number of</td><td>much, little, a little, less, a great deal of, an amount of</td></tr>
<tr><td>many <b>applications</b></td><td>much <b>information</b> (jamais *informations*)</td></tr></table>
<p><b>Indénombrables piège :</b> information, equipment, furniture, advice, luggage/baggage, feedback, research, machinery, merchandise.</p>
<p><b>few</b> = peu (négatif) ; <b>a few</b> = quelques-uns (positif).</p>`,
  qs: [
    { q: 'Each of the participants ___ a certificate at the end of the course.', o: ['receive', 'receives', 'receiving', 'have received'], a: 1, e: 'Each of + pluriel → verbe au singulier : receives.' },
    { q: 'The list of approved suppliers ___ updated every month.', o: ['are', 'is', 'were', 'have been'], a: 1, e: 'Le sujet est « list » (singulier) → is.' },
    { q: 'We received ___ useful feedback from our customers.', o: ['many', 'a lot of', 'several', 'a few'], a: 1, e: 'feedback est indénombrable → a lot of (pas many/several/a few).' },
    { q: 'The number of complaints ___ decreased this year.', o: ['have', 'has', 'are', 'were'], a: 1, e: 'The number of … → singulier : has.' },
    { q: 'Only ___ tickets are still available, so book quickly.', o: ['a little', 'a few', 'much', 'little'], a: 1, e: 'Dénombrable + sens « quelques » : a few.' },
    { q: 'The new office will need some additional ___.', o: ['furnitures', 'furniture', 'furnishings piece', 'furnitured'], a: 1, e: 'furniture est indénombrable : pas de -s.' },
    { q: 'Every customer ___ a free gift with purchases over $50.', o: ['get', 'gets', 'are getting', 'have got'], a: 1, e: 'Every + singulier : gets.' },
    { q: 'A number of employees ___ asked for flexible hours.', o: ['has', 'have', 'is', 'was'], a: 1, e: 'A number of + pluriel → have.' }
  ]
},
{
  id: 'g17', title: 'Phrasal verbs du monde professionnel',
  summary: 'Verbe + particule = sens nouveau. Les plus fréquents au TOEIC.',
  html: `
<table><tr><th>Phrasal verb</th><th>Sens</th><th>Exemple</th></tr>
<tr><td>carry out</td><td>réaliser, mener</td><td>carry out a survey</td></tr>
<tr><td>fill out / fill in</td><td>remplir (formulaire)</td><td>fill out the form</td></tr>
<tr><td>set up</td><td>installer, créer</td><td>set up a meeting</td></tr>
<tr><td>call off</td><td>annuler</td><td>The event was called off.</td></tr>
<tr><td>put off</td><td>reporter</td><td>put off the decision</td></tr>
<tr><td>look into</td><td>examiner, étudier</td><td>We will look into the problem.</td></tr>
<tr><td>look after</td><td>s'occuper de</td><td>look after a client</td></tr>
<tr><td>turn down</td><td>refuser</td><td>turn down an offer</td></tr>
<tr><td>take over</td><td>reprendre (une entreprise, un poste)</td><td>take over the company</td></tr>
<tr><td>run out of</td><td>être à court de</td><td>We ran out of paper.</td></tr>
<tr><td>come up with</td><td>proposer (une idée)</td><td>come up with a solution</td></tr>
<tr><td>go over</td><td>passer en revue</td><td>go over the figures</td></tr>
<tr><td>hand in</td><td>remettre (un document)</td><td>hand in a report</td></tr>
<tr><td>drop off / pick up</td><td>déposer / récupérer</td><td>pick up the package</td></tr>
<tr><td>sign up for</td><td>s'inscrire à</td><td>sign up for the workshop</td></tr>
<tr><td>follow up on</td><td>assurer le suivi de</td><td>follow up on an inquiry</td></tr></table>`,
  qs: [
    { q: 'The outdoor concert was ___ because of the storm.', o: ['called off', 'called up', 'called on', 'called for'], a: 0, e: 'call off = annuler.' },
    { q: 'Please ___ the attached form and return it by Friday.', o: ['fill out', 'fill up', 'fall out', 'feel out'], a: 0, e: 'fill out a form = remplir.' },
    { q: 'The technician promised to ___ the cause of the problem.', o: ['look after', 'look into', 'look up to', 'look forward'], a: 1, e: 'look into = examiner.' },
    { q: 'We have ___ printer ink, so please order more.', o: ['run into', 'run out of', 'run over', 'run for'], a: 1, e: 'run out of = être à court de.' },
    { q: 'Ms. Ali ___ the job offer because the salary was too low.', o: ['turned down', 'turned up', 'turned in', 'turned over'], a: 0, e: 'turn down = refuser.' },
    { q: 'Could you ___ the package at the reception desk on your way in?', o: ['drop off', 'drop out', 'drop by of', 'drop down'], a: 0, e: 'drop off = déposer.' },
    { q: 'The team ___ an innovative marketing strategy.', o: ['came up with', 'came across to', 'came over', 'came in'], a: 0, e: 'come up with = proposer une idée.' },
    { q: 'Let\'s ___ the budget figures before the meeting.', o: ['go over', 'go off', 'go out', 'go on with'], a: 0, e: 'go over = passer en revue.' },
    { q: 'More than 50 employees have ___ for the leadership workshop.', o: ['signed up', 'signed off', 'signed in', 'signed out'], a: 0, e: 'sign up for = s\'inscrire.' }
  ]
},
{
  id: 'g18', title: 'Articles et noms dénombrables',
  summary: 'a/an/the/zéro article, et les déterminants another / other / others.',
  html: `
<ul><li><b>a / an</b> + nom singulier dénombrable, première mention (<i>an invoice, a university</i> : on regarde le <b>son</b>).</li>
<li><b>the</b> : chose précise, déjà connue, unique (<i>the CEO, the report I sent</i>).</li>
<li><b>Zéro article</b> : pluriel ou indénombrable en général (<i>Customers like discounts. Information is power.</i>).</li></ul>
<table><tr><th>Mot</th><th>Usage</th><th>Exemple</th></tr>
<tr><td>another</td><td>+ singulier (un autre)</td><td>another option</td></tr>
<tr><td>other</td><td>+ pluriel / indénombrable</td><td>other options</td></tr>
<tr><td>the other</td><td>l'autre (des deux) / les autres précis</td><td>the other candidate</td></tr>
<tr><td>others</td><td>pronom, seul (d'autres)</td><td>Some agreed; others did not.</td></tr>
<tr><td>each other</td><td>l'un l'autre</td><td>They help each other.</td></tr></table>`,
  qs: [
    { q: 'Please send me ___ copy of the contract.', o: ['an', 'a', 'the each', 'some'], a: 1, e: 'Singulier dénombrable, son consonne : a copy.' },
    { q: 'We need ___ information about the shipping costs.', o: ['an', 'a', 'more', 'many'], a: 2, e: 'information est indénombrable : pas de a/an ni many → more.' },
    { q: 'If this room is not available, we will book ___ one.', o: ['other', 'others', 'another', 'the others'], a: 2, e: 'Un autre (singulier) : another.' },
    { q: 'Some employees prefer to work from home; ___ prefer the office.', o: ['other', 'another', 'others', 'the other'], a: 2, e: 'Pronom seul pluriel : others.' },
    { q: 'Ms. Yamada has ___ MBA from a well-known business school.', o: ['a', 'an', 'the', '(rien)'], a: 1, e: 'MBA commence par le son « em » (voyelle) → an.' },
    { q: 'The two departments must work closely with ___.', o: ['each other', 'another', 'others', 'other'], a: 0, e: 'Réciprocité : each other.' },
    { q: 'One candidate had experience, but ___ one did not.', o: ['another', 'other', 'the other', 'others'], a: 2, e: 'L\'autre des deux : the other.' },
    { q: '___ CEO of the company will speak at the opening ceremony.', o: ['A', 'An', 'The', '(rien)'], a: 2, e: 'Personne unique et précise : The CEO.' }
  ]
}
];

/* Questions de vocabulaire Part 5 (sens des mots, collocations). */
window.PART5_VOCAB = [
  { q: 'The hotel offers free ___ to the airport for all guests.', o: ['transportation', 'transaction', 'translation', 'transition'], a: 0, e: 'transportation = transport.' },
  { q: 'Please ___ the attached document for your records.', o: ['retain', 'remain', 'restrain', 'refrain'], a: 0, e: 'retain = conserver.' },
  { q: 'The marketing director will ___ the new campaign at Monday\'s meeting.', o: ['launch', 'lunch', 'lodge', 'lend'], a: 0, e: 'launch a campaign = lancer.' },
  { q: 'Our customer service team is available to ___ any questions you may have.', o: ['address', 'admit', 'adopt', 'adjust'], a: 0, e: 'address a question = traiter une question.' },
  { q: 'The contract will ___ at the end of the year unless it is renewed.', o: ['expire', 'inspire', 'aspire', 'conspire'], a: 0, e: 'expire = arriver à échéance.' },
  { q: 'All visitors must ___ at the front desk.', o: ['register', 'regret', 'regard', 'reflect'], a: 0, e: 'register = s\'enregistrer.' },
  { q: 'The company achieved record ___ in the third quarter.', o: ['profits', 'prophets', 'profiles', 'proceeds of'], a: 0, e: 'profits = bénéfices.' },
  { q: 'Ms. Grant was ___ to regional manager after five years.', o: ['promoted', 'produced', 'proposed', 'provided'], a: 0, e: 'be promoted to = être promu.' },
  { q: 'The repairs are expected to ___ about two weeks.', o: ['take', 'make', 'do', 'have'], a: 0, e: 'take two weeks = prendre deux semaines.' },
  { q: 'Due to ___ demand, the store will stay open until 10 p.m.', o: ['high', 'tall', 'big', 'large of'], a: 0, e: 'high demand = forte demande.' },
  { q: 'The new software is ___ with most operating systems.', o: ['compatible', 'comparable', 'competent', 'complete'], a: 0, e: 'compatible with.' },
  { q: 'Employees can ___ their vacation days to next year.', o: ['carry over', 'carry out', 'carry on', 'carry off'], a: 0, e: 'carry over = reporter (sur l\'année suivante).' },
  { q: 'The factory must ___ strict environmental standards.', o: ['meet', 'join', 'reach to', 'arrive'], a: 0, e: 'meet standards = respecter des normes.' },
  { q: 'We apologize for any ___ this delay may cause.', o: ['inconvenience', 'incompetence', 'independence', 'inference'], a: 0, e: 'inconvenience = désagrément.' },
  { q: 'The workshop is designed for ___ managers with less than two years of experience.', o: ['newly appointed', 'new appointing', 'newly appoint', 'new appointment'], a: 0, e: 'newly appointed = nouvellement nommés.' },
  { q: 'Mr. Shaw will ___ the meeting in the director\'s absence.', o: ['chair', 'table', 'seat', 'desk'], a: 0, e: 'chair a meeting = présider.' },
  { q: 'The quarterly report must be ___ by the finance director.', o: ['approved', 'approached', 'appeared', 'applied'], a: 0, e: 'approved = approuvé.' },
  { q: 'The ___ for the conference is $250 per person.', o: ['registration fee', 'registered fee', 'register fees of', 'registry free'], a: 0, e: 'registration fee = frais d\'inscription.' },
  { q: 'Our sales figures have been ___ encouraging this quarter.', o: ['particularly', 'particular', 'particulars', 'particularity'], a: 0, e: 'Adverbe devant l\'adjectif : particularly.' },
  { q: 'Please ___ from using your mobile phone during the performance.', o: ['refrain', 'retain', 'remain', 'restrain'], a: 0, e: 'refrain from = s\'abstenir de.' }
];
