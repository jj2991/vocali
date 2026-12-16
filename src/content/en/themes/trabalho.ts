/**
 * Tema: Trabalho. Uma questão por linha.
 * Gramática: padrão|frase com ___|certa|errada1|errada2[|nota em inglês]
 * Leitura:   R1..R5|texto e pergunta|certa|errada1|errada2|por que a certa|por que errada1|por que errada2
 */
import type { ThemeBank } from '../../types';

const grammar = `
# ── A1 ──
a1_be|I ___ a new receptionist.|am|is|are
a1_be|My manager ___ very friendly.|is|am|are
a1_be|The printers ___ on the second floor.|are|is|am
a1_be|We ___ in the marketing team.|are|is|am
a1_be|The office ___ open on Saturdays.|is|are|am
a1_be|You ___ late for the meeting.|are|is|am
a1_be|Tom and Ana ___ engineers.|are|is|am
a1_be|I ___ not at work today; I have a cold.|am|is|are
a1_be|The new intern ___ from Chile.|is|are|am
a1_ps3|My boss ___ to work by bus.|goes|go|going
a1_ps3|She ___ emails every morning.|answers|answer|answering
a1_ps3|The shop ___ at 9 a.m.|opens|open|opening
a1_ps3|Paulo ___ in the finance department.|works|work|working
a1_ps3|The meeting ___ at ten every Monday.|starts|start|starting
a1_ps3|Our receptionist ___ three languages.|speaks|speak|speaking
a1_ps3|He ___ lunch at his desk.|has|have|having|"Have" is irregular: with he/she/it it becomes "has".
a1_ps3|The company ___ shoes.|sells|sell|selling
a1_ps3|My colleague ___ the office at six.|leaves|leave|leaving
a1_neg|He ___ work on Sundays.|doesn't|don't|isn't
a1_neg|We ___ have a meeting today.|don't|doesn't|aren't
a1_neg|The printer ___ work. Can you fix it?|doesn't|don't|isn't
a1_neg|I ___ like my new uniform.|don't|doesn't|not
a1_neg|She ___ at her desk right now.|isn't|doesn't|don't
a1_neg|They ___ busy this afternoon.|aren't|don't|doesn't
a1_neg|My manager ___ drink coffee.|doesn't|don't|isn't
a1_neg|The interns ___ work on Fridays.|don't|doesn't|aren't
a1_do|___ you work in an office?|Do|Does|Are
a1_do|___ she speak English?|Does|Do|Is
a1_do|___ the manager in today?|Is|Does|Do
a1_do|___ they ready for the meeting?|Are|Do|Does
a1_do|___ your company have a canteen?|Does|Do|Is
a1_do|___ we need a password?|Do|Does|Are
a1_do|___ he your new colleague?|Is|Does|Do
a1_do|___ the employees wear uniforms?|Do|Does|Are
a1_article|She is ___ accountant.|an|a|many
a1_article|I work in ___ bank.|a|an|many
a1_article|He has ___ interview tomorrow.|an|a|many
a1_article|I need ___ new chair.|a|an|some
a1_article|This is ___ important email.|an|a|many
a1_article|My brother is ___ nurse.|a|an|some
a1_article|We have ___ hour for lunch.|an|a|many
a1_article|She works for ___ university in London.|a|an|some
a1_prep_time|The meeting is ___ 3 p.m.|at|on|in
a1_prep_time|I start my new job ___ Monday.|on|at|in
a1_prep_time|We are very busy ___ December.|in|on|at
a1_prep_time|The office closes ___ noon on Fridays.|at|in|on
a1_prep_time|My contract ends ___ 2027.|in|at|on
a1_prep_time|I check my emails ___ the morning.|in|at|on
a1_prep_time|The training is ___ 12 May.|on|in|at
a1_prep_time|Security guards often work ___ night.|at|on|in
a1_possessive|This is ___ desk. I sit here every day.|my|mine|me
a1_possessive|Is this laptop ___?|yours|your|you
a1_possessive|The red car is ___. She drives it to work.|hers|her|she
a1_possessive|We love ___ new office.|our|ours|us
a1_possessive|They are in ___ meeting room.|their|theirs|them
a1_possessive|Can you help ___ with this report?|me|my|mine
a1_possessive|Paul is in ___ office.|his|him|he
a1_possessive|The company changed ___ logo last year.|its|it's|them
a1_there|There ___ a coffee machine in the kitchen.|is|are|am
a1_there|There ___ twenty people in my team.|are|is|am
a1_there|There ___ some water on the table.|is|are|am
a1_there|There ___ two meetings today.|are|is|be
a1_there|___ there a printer on this floor?|Is|Are|Am
a1_there|There ___ many desks in the room.|are|is|am
a1_there|There ___ a problem with my computer.|is|are|be
a1_there|___ there any chairs in the meeting room?|Are|Is|Am
a1_this|___ folders on my desk are new.|These|This|That
a1_this|Is ___ your office over there?|that|these|those
a1_this|___ is my business card. Here you are.|This|These|Those
a1_this|Can you see ___ buildings over there? They are our factories.|those|that|this
a1_this|___ documents here are for you.|These|That|This
a1_this|I like ___ new chair. It's very comfortable.|this|these|those
a1_this|___ computer over there is broken.|That|Those|These
a1_this|Who are ___ people at the door over there?|those|that|this
a1_can|I ___ three languages.|can speak|can speaks|can to speak
a1_can|She ___ very fast.|can type|can types|can to type
a1_can|We ___ from home on Fridays.|can work|can works|can to work
a1_can|He ___ the machine.|can fix|can fixes|can fixing
a1_can|You ___ the parking lot.|can use|can uses|can to use
a1_can|My manager ___ Spanish.|can speak|can speaks|can to speak
a1_can|They ___ the report tomorrow.|can send|can sends|can sending
a1_can|The new employee ___ Excel very well.|can use|can uses|can to use
a1_plural|We have two new ___.|employees|employee|employes
a1_plural|There are five ___ in the office.|computers|computer|computeres
a1_plural|I work three ___ a week.|days|day|daies
a1_plural|She has two ___.|jobs|job|jobes
a1_plural|Our company has ten ___ in Brazil.|offices|office|officies
a1_plural|I have meetings with three ___ today.|clients|client|clientes
a1_plural|We need four new ___.|boxes|box|boxs
a1_plural|There are two ___ at the reception desk.|women|woman|womans
a1_wh|___ do you work? — In a bank.|Where|When|Who
a1_wh|___ is your manager? — Mrs. Silva.|Who|Where|When
a1_wh|___ does the meeting start? — At ten.|What time|Where|Who
a1_wh|___ is your job? — I'm a nurse.|What|Where|Who
a1_wh|___ people work in your team? — Eight.|How many|How much|How old
a1_wh|___ is the coffee? — Two dollars.|How much|How many|Who
a1_wh|___ do you go to work? — By bus.|How|Where|Who
a1_wh|___ are you late? — Because of the traffic.|Why|When|Where
a1_wh|___ is your day off? — On Wednesday.|When|Where|Who
# ── A2 ──
a2_pc|Look! The manager ___ a presentation.|is giving|gives|giving
a2_pc|Please be quiet. Sarah ___ on the phone with a client.|is talking|talks|talking
a2_pc|I can't go to lunch now; I ___ a report.|am writing|write|writing
a2_pc|Listen! Someone ___ at the door.|is knocking|knocks|knocking
a2_pc|At the moment, they ___ the new software.|are testing|test|testing
a2_pc|Right now, the cleaners ___ the meeting room.|are cleaning|clean|cleaning
a2_pc|Look! The technicians ___ the new printer.|are installing|install|installing
a2_pc|Hurry up! The boss ___ for you in her office.|is waiting|waits|waiting
a2_past|Yesterday, I ___ my first salary.|received|receive|have received
a2_past|We ___ a new manager last month.|hired|hire|have hired
a2_past|She ___ the company in 2019.|joined|joins|has joined
a2_past|The meeting ___ two hours ago.|ended|ends|has ended
a2_past|Last week, they ___ the contract.|signed|sign|have signed
a2_past|He ___ late yesterday because of the rain.|arrived|arrives|has arrived
a2_past|We ___ the project in March 2023.|finished|finish|have finished
a2_past|I ___ an email to the client last night.|sent|send|have sent
a2_did|Did you ___ the client?|call|called|calling
a2_did|She didn't ___ to the meeting.|come|came|coming
a2_did|Did they ___ the invoice?|pay|paid|paying
a2_did|We didn't ___ the contract yesterday.|sign|signed|signing
a2_did|Did he ___ the job?|get|got|getting
a2_did|Did your team ___ the deadline?|meet|met|meeting
a2_did|Why did she ___ her job?|leave|left|leaving
a2_did|They didn't ___ the new rules.|understand|understood|understanding
a2_comp|My new office is ___ than the old one.|bigger|biggest|more big
a2_comp|This job is ___ than my last job.|more interesting|most interesting|interestinger
a2_comp|The train is ___ than the bus.|faster|fastest|more faster
a2_comp|Today's meeting was ___ than yesterday's.|shorter|shortest|more shorter
a2_comp|Her salary is ___ than mine.|higher|highest|more higher
a2_comp|This laptop is ___ than that one.|better|best|gooder
a2_comp|The new software is ___ to use than the old one.|easier|easiest|more easier
a2_comp|Working from home is ___ than working in the office.|more comfortable|most comfortable|comfortabler
a2_comp|This month was ___ than last month for sales.|worse|worst|badder
a2_super|She is the ___ employee in our team.|youngest|younger|most young
a2_super|This is the ___ project I have ever worked on.|most difficult|more difficult|difficultest
a2_super|Friday is the ___ day of the week for us.|busiest|busier|busyest
a2_super|He is the ___ salesperson in the company.|best|better|goodest
a2_super|That was the ___ meeting of the year.|longest|longer|most long
a2_super|Our office is in the ___ building in the city.|tallest|taller|most tall
a2_super|It's the ___ job in the world!|worst|worse|baddest
a2_super|Maria is the ___ person in the office.|most experienced|more experienced|experiencedest
a2_modal|You ___ wear a helmet in the factory. It's the law.|must|might|would
a2_modal|You ___ smoke in the building. It is not allowed.|mustn't|don't have to|might
a2_modal|You look tired. You ___ take a break.|should|mustn't|can't
a2_modal|I'm not sure, but the manager ___ come to the party.|might|must|mustn't
a2_modal|___ you help me with this report, please?|Could|Must|Mustn't
a2_modal|She ___ speak four languages. She's amazing.|can|must|should
a2_modal|Employees ___ wash their hands before entering the lab. It's a rule.|must|might|would
a2_modal|I ___ finish this today, but I'm not sure yet.|might|must|mustn't
a2_going_to|I ___ for a new job next year.|am going to look|am going look|going to look
a2_going_to|She ___ the Lisbon office next week.|is going to visit|is going visit|going to visit
a2_going_to|We ___ a new employee in January.|are going to hire|are going hire|going to hire
a2_going_to|They ___ the meeting room tomorrow.|are going to paint|are going paint|going to paint
a2_going_to|He ___ his manager for a raise.|is going to ask|is going ask|going to ask
a2_going_to|I ___ the report tonight.|am going to finish|am going finish|going to finish
a2_going_to|Our company ___ a new office in Recife.|is going to open|is going open|going to open
a2_pastcont|When the manager arrived, we ___ coffee.|were drinking|are drinking|was drinking
a2_pastcont|I ___ an email when the power went off.|was writing|am writing|were writing
a2_pastcont|At 10 a.m. yesterday, she ___ a presentation.|was giving|is giving|were giving
a2_pastcont|They ___ the reports when I called them.|were checking|are checking|was checking
a2_pastcont|He ___ on the phone when the client came in.|was talking|is talking|were talking
a2_pastcont|We ___ in the meeting room when the alarm rang.|were waiting|are waiting|was waiting
a2_pastcont|My colleagues ___ lunch when I arrived.|were having|are having|was having
a2_interrupt|While I was working, the phone ___.|rang|rings|has rung
a2_interrupt|I was talking to a client when my boss ___ in.|came|comes|has come
a2_interrupt|While we were having lunch, the fire alarm ___ off.|went|goes|has gone
a2_interrupt|She was typing a report when her computer ___.|crashed|crashes|has crashed
a2_interrupt|While he was driving to work, he ___ an accident.|saw|sees|has seen
a2_interrupt|I was reading my emails when the manager ___ me.|called|calls|has called
a2_interrupt|While the team was celebrating, the director ___ the room.|entered|enters|has entered
a2_quant|How ___ money do we have for the project?|much|many|a few
a2_quant|How ___ employees work here?|many|much|a little
a2_quant|There isn't ___ paper in the printer.|any|many|a few
a2_quant|I need ___ help with this spreadsheet.|some|any|many
a2_quant|We have ___ minutes before the meeting.|a few|a little|much
a2_quant|Can I have ___ sugar in my coffee?|some|many|a few
a2_quant|There aren't ___ chairs in the meeting room.|any|much|a little
a2_quant|Are there ___ questions?|any|much|a little
a2_quant|She has ___ experience in sales, but not much.|a little|a few|many
a2_quant|There are ___ people in the office today; most are on holiday.|few|little|much
a2_adv|Please drive ___ in the parking lot.|carefully|careful|care
a2_adv|She speaks English very ___.|well|good|goodness
a2_adv|The team finished the project ___.|quickly|quick|quickness
a2_adv|Please speak ___; the client is on the phone.|quietly|quiet|quietness
a2_adv|Our manager explained the new rules ___.|clearly|clear|clarity
a2_adv|She answered the angry customer ___.|politely|polite|politeness
a2_adv|They worked ___ to finish on time.|efficiently|efficient|efficiency
a2_adv|She dresses ___ for interviews.|elegantly|elegant|elegance
a2_to_inf|I would like ___ a meeting.|to arrange|arrange|arranging
a2_to_inf|She wants ___ a new job.|to find|find|finding
a2_to_inf|We need ___ the invoice today.|to pay|pay|paying
a2_to_inf|He decided ___ the company.|to leave|leave|leaving
a2_to_inf|They hope ___ the contract next week.|to sign|sign|signing
a2_to_inf|She agreed ___ on Saturday.|to work|work|working
a2_to_inf|We plan ___ a new product in May.|to launch|launch|launching
a2_to_inf|He promised ___ the report by Friday.|to send|send|sending
# ── B1 ──
b1_since_for|We have worked here ___ 2022.|since|for|during
b1_since_for|She has been the manager ___ five years.|for|since|during
b1_since_for|I have known my colleague ___ we were at university.|since|for|during
b1_since_for|They have been in the meeting ___ two hours.|for|since|ago
b1_since_for|He has worked from home ___ the pandemic.|since|for|ago
b1_since_for|I haven't taken a holiday ___ last summer.|since|for|ago
b1_since_for|The machine has been broken ___ three days.|for|since|ago
b1_since_for|She has had this job ___ a long time.|for|since|during
b1_pp|I ___ the report yet.|haven't finished|don't finish|didn't finished
b1_pp|She ___ the new contract already.|has signed|signs|did signed
b1_pp|We ___ three new clients so far this year.|have found|find|did found
b1_pp|They ___ the new system yet.|haven't installed|don't install|didn't installed
b1_pp|She ___ in three countries so far.|has worked|works|did worked
b1_pp|Our team ___ all its goals so far this year.|has reached|reaches|did reached
b1_pp|The new manager ___ any changes yet.|hasn't made|doesn't make|didn't made
b1_pp|He ___ this machine before, so he knows how it works.|has used|uses|did used
b1_pp|We ___ five interviews so far this week.|have done|do|did done
b1_first_cond|If the pump fails, we ___ production.|will stop|would stopped|had stopped
b1_first_cond|If you send it today, the client ___ it tomorrow.|will receive|would received|had received
b1_first_cond|If we don't hurry, we ___ the train.|will miss|would missed|had missed
b1_first_cond|If she gets the promotion, she ___ to London.|will move|would moved|had moved
b1_first_cond|If it rains, the outdoor event ___ cancelled.|will be|would been|had been
b1_first_cond|If they lower the price, we ___ more units.|will sell|would sold|had sold
b1_first_cond|If you need help, I ___ you.|will help|would helped|had helped
b1_first_cond|If the client agrees, we ___ next week.|will start|would started|had started
b1_first_if|If it ___ tomorrow, we will cancel the visit.|rains|will rain|rained
b1_first_if|If the manager ___ the plan, we will start on Monday.|approves|will approve|approved
b1_first_if|We will lose the client if we ___ the deadline.|miss|will miss|missed
b1_first_if|If you ___ late again, you will get a warning.|arrive|will arrive|arrived
b1_first_if|I'll call you if I ___ any news.|have|will have|had
b1_first_if|If the price ___, we will buy more.|falls|will fall|fell
b1_first_if|If she ___ the interview, she will get the job.|passes|will pass|passed
b1_first_if|They won't finish unless they ___ more help.|get|will get|got
b1_passive_pres|The equipment ___ every month.|is checked|checks|is checking
b1_passive_pres|All the invoices ___ by the finance team.|are paid|pay|are paying
b1_passive_pres|Our products ___ in Brazil.|are made|make|are making
b1_passive_pres|The office ___ every evening.|is cleaned|cleans|is cleaning
b1_passive_pres|New employees ___ during their first week.|are trained|train|are training
b1_passive_pres|Salaries ___ on the fifth of each month.|are paid|pay|are paying
b1_passive_pres|The reports ___ to the director every Friday.|are sent|send|are sending
b1_passive_pres|This machine ___ only by qualified staff.|is operated|operates|is operating
b1_passive_past|The factory ___ in 1985.|was built|built|was building
b1_passive_past|The meeting ___ because the manager was ill.|was cancelled|cancelled|was cancelling
b1_passive_past|These emails ___ yesterday.|were sent|sent|were sending
b1_passive_past|The new director ___ last month.|was hired|hired|was hiring
b1_passive_past|All the documents ___ by the lawyer.|were checked|checked|were checking
b1_passive_past|The contract ___ by both companies last week.|was signed|signed|was signing
b1_passive_past|Two workers ___ in the accident.|were injured|injured|were injuring
b1_passive_past|The old computers ___ last year.|were replaced|replaced|were replacing
b1_relative|The technician ___ fixed the motor is on leave.|who|which|whose
b1_relative|This is the office ___ I work.|where|which|who
b1_relative|The report ___ you sent me has some errors.|which|who|whose
b1_relative|She's the colleague ___ husband works at the bank.|whose|who|which
b1_relative|Do you remember the day ___ we started the company?|when|which|who
b1_relative|The client ___ called this morning wants a refund.|who|which|whose
b1_relative|The laptop ___ I use at work is very old.|which|who|where
b1_relative|I met the woman ___ company bought our factory.|whose|who|which
b1_relative|That's the room ___ we have our meetings.|where|which|who
b1_second_cond|If I had more time, I ___ another course.|would take|will take|took
b1_second_cond|If she lived closer, she ___ to work.|would walk|will walk|walked
b1_second_cond|If we had a bigger budget, we ___ more staff.|would hire|will hire|hired
b1_second_cond|If I were the manager, I ___ the rules.|would change|will change|changed
b1_second_cond|If he spoke English, he ___ the job.|would get|will get|got
b1_second_cond|If they paid better, more people ___ there.|would work|will work|worked
b1_second_cond|If I won the lottery, I ___ working.|would stop|will stop|stopped
b1_second_cond|If the office had a gym, I ___ it every day.|would use|will use|used
b1_indirect|She asked me where ___.|I worked|did I work|do I work
b1_indirect|Can you tell me what time ___?|the meeting starts|does the meeting start|starts the meeting
b1_indirect|I don't know how much ___.|this software costs|does this software cost|costs this software
b1_indirect|Do you know where ___ her car?|she parked|did she park|parked she
b1_indirect|He asked me if ___ the report.|I had finished|had I finished|finished I
b1_indirect|Could you tell me when ___?|the training begins|does the training begin|begins the training
b1_indirect|I wonder why ___ the job.|she left|did she leave|left she
b1_indirect|The client wants to know how long ___.|the delivery will take|will the delivery take|will take the delivery
b1_prep_ing|We are interested in ___ costs.|reducing|reduce|to reduce
b1_prep_ing|She is good at ___ problems.|solving|solve|to solve
b1_prep_ing|Thank you for ___ me.|helping|help|to help
b1_prep_ing|He left without ___ goodbye.|saying|say|to say
b1_prep_ing|I'm thinking about ___ my job.|changing|change|to change
b1_prep_ing|Before ___ the machine, read the manual.|using|use|to use
b1_prep_ing|After ___ the report, she went home.|finishing|finish|to finish
b1_prep_ing|They're tired of ___ overtime.|working|work|to work
b1_used_to|I used to ___ night shifts.|work|working|worked
b1_used_to|She used to ___ a cashier before she became a manager.|be|being|was
b1_used_to|We used to ___ our reports by hand.|write|writing|wrote
b1_used_to|Did you use to ___ by train?|commute|commuting|commuted
b1_used_to|He didn't use to ___ so many meetings.|have|having|had
b1_used_to|They used to ___ a small office downtown.|rent|renting|rented
b1_used_to|My boss used to ___ at 6 a.m., but now he starts at 9.|arrive|arriving|arrived
b1_used_to|I used to ___ my lunch from home.|bring|bringing|brought
b1_linkers|The meeting was cancelled ___ the manager was ill.|because|despite|although
b1_linkers|I was tired, ___ I went home early.|so|because|although
b1_linkers|She got the job ___ she had no experience.|although|because|despite
b1_linkers|We can't start the project ___ the director approves it.|unless|because|so
b1_linkers|He arrived late ___ the traffic.|because of|because|although
b1_linkers|___ the bad weather, the event went well.|Despite|Although|Because
b1_linkers|I like my job, ___ the salary is low.|but|so|because
b1_linkers|The office is closed today. ___, you can send us an email.|However|Although|Because
b1_necessity|You ___ bring your own tools; we provide them.|don't have to|mustn't|couldn't
b1_necessity|You ___ use your phone during the safety training. It's forbidden.|mustn't|don't have to|couldn't
b1_necessity|She ___ work tomorrow; it's a public holiday.|doesn't have to|mustn't|couldn't
b1_necessity|Visitors ___ enter the lab without a badge. It's against the rules.|mustn't|don't have to|didn't have to
b1_necessity|We ___ wear a suit; the dress code is casual.|don't have to|mustn't|must
b1_necessity|Yesterday I ___ go to the office because I worked from home.|didn't have to|mustn't|don't have to
b1_necessity|Employees ___ share their passwords with anyone. It's a security rule.|mustn't|don't have to|didn't have to
b1_necessity|He ___ finish the report today; the deadline is next week.|doesn't have to|mustn't|must
# ── B2 ──
b2_past_perf|By the time we arrived, the machine ___.|had already stopped|has already stopped|already stops
b2_past_perf|When I got to the office, the meeting ___.|had started|has started|starts
b2_past_perf|She ___ in three companies before she joined us.|had worked|has worked|works
b2_past_perf|They ___ the contract before the price changed.|had signed|have signed|sign
b2_past_perf|I realised I ___ my badge at home.|had left|have left|leave
b2_past_perf|The client was angry because we ___ his calls.|hadn't returned|haven't returned|don't return
b2_past_perf|When the inspector arrived, we ___ all the documents.|had prepared|have prepared|prepare
b2_past_perf|He told me he ___ the same mistake the year before.|had made|has made|makes
b2_third_cond|If you had checked the schedule, you ___ the deadline.|wouldn't have missed|won't have missed|wouldn't miss
b2_third_cond|If we had known about the strike, we ___ the meeting.|would have postponed|will have postponed|would postpone
b2_third_cond|She ___ the job if she had prepared better.|would have got|will have got|would get
b2_third_cond|If the alarm had worked, the fire ___ so much damage.|wouldn't have caused|won't have caused|wouldn't cause
b2_third_cond|If I had seen your email, I ___ you.|would have called|will have called|would call
b2_third_cond|They ___ the contract if we had offered a discount.|would have signed|will have signed|would sign
b2_third_cond|If he hadn't been late, he ___ the presentation.|wouldn't have missed|won't have missed|wouldn't miss
b2_third_cond|If we had hired more staff, we ___ the order on time.|would have delivered|will have delivered|would deliver
b2_deduction|The lights are off and nobody is answering. They ___ home.|must have gone|must go|must going
b2_deduction|She ___ the email; she replied to it an hour ago.|must have read|must read|must reading
b2_deduction|He ___ the report himself; he was on holiday all week.|can't have written|can't write|can't writing
b2_deduction|The door was open this morning. Someone ___ to lock it last night.|must have forgotten|must forget|must forgetting
b2_deduction|I can't find my keys. I ___ them in the meeting room earlier.|might have left|might leave|might leaving
b2_deduction|The package hasn't arrived. The courier ___ the wrong address.|may have used|may use|may using
b2_deduction|They ___ the deal; they came out of the meeting smiling.|must have closed|must close|must closing
b2_deduction|She didn't reply yesterday. She ___ the message.|might not have seen|might not see|might not seeing
b2_future_perf|By next Friday, we ___ the inspection.|will have completed|would completing|have completing
b2_future_perf|By the end of the year, she ___ here for ten years.|will have worked|would working|have working
b2_future_perf|By 6 p.m., I ___ all the reports.|will have checked|would checking|have checking
b2_future_perf|By the time you arrive, the meeting ___.|will have finished|would finishing|have finishing
b2_future_perf|By 2030, the company ___ 50 new stores.|will have opened|would opening|have opening
b2_future_perf|By Monday, they ___ the new system.|will have installed|would installing|have installing
b2_future_perf|By the time he retires, he ___ in five countries.|will have lived|would living|have living
b2_future_perf|By the end of the month, we ___ our sales target.|will have reached|would reaching|have reaching
b2_wish|I wish I ___ more experience with this software.|had|will have|have
b2_wish|I wish my boss ___ more flexible.|were|will be|is
b2_wish|She wishes she ___ speak German.|could|will|can
b2_wish|We wish we ___ a bigger office.|had|will have|have
b2_wish|I wish I ___ the answer to your question.|knew|will know|know
b2_wish|He wishes he ___ closer to the office.|lived|will live|lives
b2_wish|They wish the meetings ___ shorter.|were|will be|are
b2_wish|I wish our team ___ more often.|met|will meet|meets
b2_causative|The supervisor had the motor ___ by a specialist.|repaired|repair|repairing
b2_causative|We're having the office ___ next week.|painted|paint|painting
b2_causative|She got her laptop ___ by the IT team.|fixed|fix|fixing
b2_causative|I need to have these documents ___ into English.|translated|translate|translating
b2_causative|The company had new software ___ last month.|installed|install|installing
b2_causative|We had the windows ___ yesterday.|cleaned|clean|cleaning
b2_causative|He got his contract ___ by a lawyer.|checked|check|checking
b2_causative|They're going to have the carpets ___.|replaced|replace|replacing
b2_despite|Despite ___ tired, she completed the task.|being|she was|to be
b2_despite|Despite ___ a lot of experience, he didn't get the job.|having|he had|to have
b2_despite|In spite of ___ hard, we missed the deadline.|working|we worked|to work
b2_despite|Despite ___ the instructions, he made a mistake.|reading|he read|to read
b2_despite|In spite of ___ the training, she felt nervous.|completing|she completed|to complete
b2_despite|Despite ___ late, the manager stayed calm.|arriving|he arrived|to arrive
b2_despite|Despite ___ a discount, the client refused the offer.|getting|he got|to get
b2_despite|In spite of ___ ill, he came to work.|feeling|he felt|to feel
b2_gerund|He denied ___ the safety procedure.|ignoring|to ignore|ignore
b2_gerund|She suggested ___ the meeting to Monday.|moving|to move|move
b2_gerund|Would you mind ___ the window?|closing|to close|close
b2_gerund|We should avoid ___ mistakes in the contract.|making|to make|make
b2_gerund|Have you considered ___ for a promotion?|applying|to apply|apply
b2_gerund|He finished ___ the report at midnight.|writing|to write|write
b2_gerund|I recommend ___ the manual first.|reading|to read|read
b2_gerund|She admitted ___ the wrong file.|deleting|to delete|delete
b2_gerund|If we raise prices, we risk ___ our best clients.|losing|to lose|lose
b2_nondefining|The report, ___ was submitted yesterday, contains several errors.|which|that|what
b2_nondefining|Ms. Lopes, ___ joined the company in May, is our new director.|who|that|which
b2_nondefining|Our office in Lisbon, ___ we opened last year, is doing well.|which|that|what
b2_nondefining|The CEO, ___ speech was very inspiring, received a standing ovation.|whose|who|which
b2_nondefining|Our main supplier, ___ factory is in Chile, wants a new contract.|whose|which|that
b2_nondefining|The new warehouse, ___ we store all our products, is near the port.|where|which|that
b2_nondefining|My manager, ___ I respect a lot, is retiring next year.|whom|that|what
b2_nondefining|The project, ___ took two years, was a great success.|which|that|what
b2_nondefining|Dr. Silva, ___ team won the award, gave a short speech.|whose|who|that
b2_rather|I'd rather you ___ the supplier directly.|contacted|will contact|to contact
b2_rather|I'd rather you ___ the meeting room for me.|booked|will book|to book
b2_rather|My boss would rather we ___ in the office on Mondays.|worked|will work|to work
b2_rather|I'd rather you ___ this report to anyone yet.|didn't show|won't show|not to show
b2_rather|She'd rather we ___ by email, not by phone.|communicated|will communicate|to communicate
b2_rather|We'd rather the client ___ in advance.|paid|will pay|to pay
b2_rather|I'd rather you ___ me before changing the plan.|asked|will ask|to ask
b2_rather|He'd rather his team ___ more breaks.|took|will take|to take
b2_contrast|___ the delay, the project was a success.|Despite|Although|However
b2_contrast|___ the delay was long, the client was satisfied.|Although|Despite|In spite
b2_contrast|The salary is good. ___, the hours are very long.|However|Although|Despite
b2_contrast|She accepted the job ___ the low salary.|in spite of|although|however
b2_contrast|___ he had no experience, they hired him.|Even though|Despite|However
b2_contrast|We finished on time ___ having fewer people.|despite|although|however
b2_contrast|___ the bad reviews, the product sold well.|In spite of|Although|However
b2_contrast|He kept working ___ he was exhausted.|even though|despite|however
b2_passive_cont|The kitchen ___ at the moment, so we're eating outside.|is being renovated|is renovating|has renovated
b2_passive_cont|The new software ___ by our IT team this week.|is being tested|is testing|has tested
b2_passive_cont|All the computers ___ since last month.|have been updated|have updated|are updating
b2_passive_cont|The candidate ___ when the fire alarm went off.|was being interviewed|was interviewing|had interviewed
b2_passive_cont|Three new managers ___ this year.|have been hired|have hired|are hiring
b2_passive_cont|The parking lot ___, so please park on the street.|is being repaired|is repairing|has repaired
b2_passive_cont|Our prices ___ twice this year.|have been reduced|have reduced|are reducing
b2_passive_cont|The goods ___ when the truck had an accident.|were being delivered|were delivering|had delivered
# ── C1 ──
c1_inv_adv|Rarely ___ such a serious fault.|do we encounter|we encounter|we do encounter
c1_inv_adv|Never ___ such a disorganised meeting.|have I attended|I have attended|I did attend
c1_inv_adv|Seldom ___ late for work.|is she|she is|she has been
c1_inv_adv|Under no circumstances ___ share your password.|should you|you should|you do
c1_inv_adv|At no time ___ that the company was in trouble.|did the director mention|the director mentioned|the director did mention
c1_inv_adv|Little ___ that the deal would fail.|did they know|they knew|they did know
c1_inv_adv|Hardly ever ___ the office before 8 p.m.|does he leave|he leaves|he does leave
c1_inv_adv|On no account ___ the machine while it is running.|should you open|you should open|you open
c1_inv_adv|Not once ___ for help during the project.|did she ask|she asked|she did ask
c1_inv_adv|Never before ___ so many orders in one day.|had we received|we had received|we received
c1_inv_only|Not until the audit ended ___ the discrepancy.|did we notice|we noticed|had we notice
c1_inv_only|Only after the meeting ___ how serious the problem was.|did I realise|I realised|had I realise
c1_inv_only|Only when the manager arrived ___ to work.|did the team start|the team started|had the team start
c1_inv_only|Only then ___ the full cost of the project.|did we understand|we understood|had we understand
c1_inv_only|Not until she read the contract ___ the mistake.|did she see|she saw|had she see
c1_inv_only|Only by working overtime ___ the deadline.|did we meet|we met|had we meet
c1_inv_only|Only after the director had signed ___ the payment.|did the bank release|the bank released|had the bank release
c1_inv_only|Not until next year ___ the new factory.|will they open|they will open|did they opened
c1_inv_only|Only if the board agrees ___ the plan.|will we change|we will change|did we changed
c1_inv_only|Only later ___ that the figures were wrong.|did we discover|we discovered|had we discover
c1_mixed|If I had accepted that job, I ___ in another city now.|would be living|will live|had lived
c1_mixed|If she hadn't missed the flight, she ___ in Tokyo today.|would be|will be|had been
c1_mixed|If we had invested in training, our staff ___ more confident now.|would feel|will feel|had felt
c1_mixed|If he had studied engineering, he ___ a different job today.|would have|will have|had had
c1_mixed|If they had hired her, the team ___ stronger now.|would be|will be|had been
c1_mixed|If I hadn't changed careers, I ___ in sales today.|would still be|will still be|had still been
c1_mixed|If the company had updated its systems, it ___ these problems now.|wouldn't have|won't have|hadn't had
c1_mixed|If you had saved the file, we ___ a copy now.|would have|will have|had had
c1_mixed|If she had taken the promotion, she ___ a team of twenty now.|would be managing|will manage|had managed
c1_mixed|If we hadn't lost that client, we ___ so worried about money now.|wouldn't be|won't be|hadn't been
c1_subjunctive|It is essential that every employee ___ the procedure.|follow|to follow|following
c1_subjunctive|The manager insisted that he ___ the meeting.|attend|to attend|attending
c1_subjunctive|I recommend that she ___ for the position.|apply|to apply|applying
c1_subjunctive|It is vital that the client ___ the documents today.|sign|to sign|signing
c1_subjunctive|They demanded that the company ___ the money.|return|to return|returning
c1_subjunctive|It is important that everyone ___ on time.|arrive|to arrive|arriving
c1_subjunctive|The director requested that each team ___ a report.|submit|to submit|submitting
c1_subjunctive|We suggest that the supplier ___ the price.|reduce|to reduce|reducing
c1_subjunctive|The lawyer advised that he ___ nothing to the press.|say|to say|saying
c1_subjunctive|It is crucial that the data ___ secure.|remain|to remain|remaining
c1_subj_passive|The manager insisted that the issue ___ immediately.|be addressed|to address|being addressed
c1_subj_passive|It is essential that all accidents ___.|be reported|to report|being reported
c1_subj_passive|The board recommended that the plan ___.|be postponed|to postpone|being postponed
c1_subj_passive|They demanded that the contract ___.|be cancelled|to cancel|being cancelled
c1_subj_passive|It is vital that the machines ___ every week.|be inspected|to inspect|being inspected
c1_subj_passive|The auditor requested that all receipts ___.|be kept|to keep|being kept
c1_subj_passive|We propose that the meeting ___ to Thursday.|be moved|to move|being moved
c1_subj_passive|It is important that new staff ___ properly.|be trained|to train|being trained
c1_subj_passive|The client insisted that the delivery ___ before Friday.|be made|to make|being made
c1_subj_passive|The union demanded that the decision ___.|be reversed|to reverse|being reversed
c1_perf_part|___ the necessary approvals, we proceeded with the installation.|Having obtained|Having obtain|To having obtained
c1_perf_part|___ the report, she sent it to the director.|Having finished|Having finish|To having finished
c1_perf_part|___ in sales for ten years, he knew every client.|Having worked|Having work|To having worked
c1_perf_part|___ the contract, the two companies celebrated.|Having signed|Having sign|To having signed
c1_perf_part|___ the problem, the technician restarted the machine.|Having identified|Having identify|To having identified
c1_perf_part|___ the interview, the candidate waited for an answer.|Having completed|Having complete|To having completed
c1_perf_part|___ the budget, the manager presented it to the board.|Having prepared|Having prepare|To having prepared
c1_perf_part|___ the email, I realised I had attached the wrong file.|Having sent|Having send|To having sent
c1_perf_part|___ all the options, we chose the cheaper supplier.|Having compared|Having compare|To having compared
c1_perf_part|___ his mistake, he apologised to the client.|Having recognised|Having recognise|To having recognised
c1_inv_cond|___ about the defect, we would have delayed the shipment.|Had we known|Did we know|Have we known
c1_inv_cond|___ any questions, please contact HR.|Should you have|Do you have|Had you have
c1_inv_cond|___ a bigger budget, we would have hired more staff.|Had we had|Did we have|Have we had
c1_inv_cond|___ earlier, she would have caught the train.|Had she left|Did she leave|Has she left
c1_inv_cond|___, the team would struggle.|Were the manager to resign|Did the manager resign|Has the manager resigned
c1_inv_cond|___, apologise immediately.|Should the client complain|Does the client complain|Had the client complained
c1_inv_cond|___ the warning, the accident would not have happened.|Had they followed|Did they follow|Have they followed
c1_inv_cond|___ the offer, we would have saved a lot of money.|Had we accepted|Did we accept|Have we accepted
c1_inv_cond|___ you need further information, do not hesitate to call.|Should|Do|Had
c1_inv_cond|___ in time, the project would have succeeded.|Had the funds arrived|Did the funds arrive|Have the funds arrived
c1_passive_inf|The proposal is unlikely ___ before Friday.|to be approved|to approving|being approved
c1_passive_inf|The new rules are expected ___ next month.|to be introduced|to introducing|being introduced
c1_passive_inf|All employees need ___ in first aid.|to be trained|to training|being trained
c1_passive_inf|The results are due ___ on Monday.|to be published|to publishing|being published
c1_passive_inf|This form has ___ by your manager.|to be signed|to signing|being signed
c1_passive_inf|The machine is likely ___ next week.|to be replaced|to replacing|being replaced
c1_passive_inf|The report is supposed ___ by noon.|to be finished|to finishing|being finished
c1_passive_inf|These boxes are not ___ until Friday.|to be opened|to opening|being opened
c1_passive_inf|She wants ___ for the senior position.|to be considered|to considering|being considered
c1_passive_inf|The budget is expected ___ by 10%.|to be cut|to cutting|being cut
c1_regret|I ___ the contract more carefully. I regret it now.|should have read|should read|must have read
c1_regret|You ___ to the client like that! He was really offended.|shouldn't have spoken|shouldn't speak|must have spoken
c1_regret|You ___ the confidential file to everyone! What were you thinking?|shouldn't have sent|shouldn't send|must have sent
c1_regret|I really regret it: I ___ that job offer in 2020.|should have accepted|should accept|must have accepted
c1_regret|We ___ more staff before last year's busy season. It was a disaster.|should have hired|should hire|must have hired
c1_regret|You ___ me about the problem earlier! Now it's too late to fix it.|should have told|should tell|must have told
c1_regret|I ___ so much money on that software last year. It was useless.|shouldn't have spent|shouldn't spend|must have spent
c1_regret|They ___ the deadline more seriously; the client cancelled the order last week.|should have taken|should take|must have taken
c1_regret|You ___ your password with a colleague yesterday! That's against the rules.|shouldn't have shared|shouldn't share|must have shared
c1_regret|I ___ my presentation more. I made so many mistakes this morning.|should have practised|should practise|must have practised
c1_part_clause|Employees ___ in the old building must move by Friday.|working|work|worked
c1_part_clause|The report ___ by the auditors was published yesterday.|prepared|prepares|preparing
c1_part_clause|Anyone ___ to attend the course should contact HR.|wishing|wishes|wished
c1_part_clause|Products ___ in our factory are sold worldwide.|made|make|making
c1_part_clause|The woman ___ to the director is our new lawyer.|talking|talks|talked
c1_part_clause|Bags ___ unattended will be removed by security.|left|leave|leaving
c1_part_clause|Staff ___ overtime will be paid extra.|working|work|worked
c1_part_clause|The machines ___ last year are already broken.|bought|buy|buying
c1_part_clause|Questions ___ by customers are answered within 24 hours.|sent|send|sending
c1_part_clause|Any employee ___ a mistake should report it immediately.|noticing|notices|noticed
# ── C2 ──
c2_were_to|Were the system to fail, production ___ severely affected.|would be|will have been|had been
c2_were_to|Were the company to close, hundreds of people ___ their jobs.|would lose|will have lost|had lost
c2_were_to|Were we to accept the offer, we ___ to move to Chile.|would have|will have had|had had
c2_were_to|Were the price to rise, our clients ___ elsewhere.|would go|will have gone|had gone
c2_were_to|Were the merger to go ahead, the new company ___ the market.|would dominate|will have dominated|had dominated
c2_were_to|Were you to need assistance, our team ___ happy to help.|would be|will have been|had been
c2_were_to|Were the board to reject the plan, we ___ start again.|would have to|will have had to|had had to
c2_were_to|Were the deadline to be extended, we ___ the quality of the report.|could improve|will have improved|had improved
c2_no_sooner|No sooner had the inspection begun ___ another fault was detected.|than|when|then
c2_no_sooner|Hardly had I sat down at my desk ___ the phone rang.|when|than|then
c2_no_sooner|Scarcely had the meeting started ___ the fire alarm went off.|when|than|then
c2_no_sooner|No sooner had we signed the contract ___ the supplier raised its prices.|than|when|then
c2_no_sooner|Barely had she joined the company ___ she was promoted.|when|than|then
c2_no_sooner|No sooner had the CEO announced the plan ___ the shares fell.|than|when|then
c2_no_sooner|Hardly had the new system been installed ___ it crashed.|when|than|then
c2_no_sooner|No sooner had he left the office ___ his boss called him.|than|when|then
c2_however|The recommendations, ___ reasonable they may appear, require further analysis.|however|although|whatever
c2_however|___ hard he tries, he never meets his targets.|However|Although|Whatever
c2_however|___ the reason, the delay is unacceptable.|Whatever|However|Although
c2_however|___ experienced you are, you still need training.|However|Whatever|Although
c2_however|___ decision the board makes, we will respect it.|Whatever|However|Although
c2_however|___ applies for the job will need a degree.|Whoever|However|Whatever
c2_however|___ carefully we plan, problems always appear.|However|Whatever|Although
c2_however|___ busy she is, she always answers emails.|However|Although|Whatever
c2_however|___ small the mistake, it must be reported.|However|Whatever|Although
c2_so_inv|So complex ___ that even experienced engineers struggled to diagnose it.|was the fault|the fault was|the fault had
c2_so_inv|So successful ___ that the company opened two more stores.|was the launch|the launch was|the launch had
c2_so_inv|Such ___ that we had to hire extra staff.|was the demand|the demand was|the demand had
c2_so_inv|So badly ___ that the client cancelled the contract.|did the project go|the project went|the project did go
c2_so_inv|So little ___ about the market that the launch failed.|did they know|they knew|they did know
c2_so_inv|So important ___ that the CEO presented it herself.|was the deal|the deal was|the deal had
c2_so_inv|Such ___ that clients asked for him by name.|was his reputation|his reputation was|his reputation had
c2_so_inv|So quickly ___ that we ran out of stock.|did the product sell|the product sold|the product did sell
c2_so_inv|So tired ___ that she fell asleep at her desk.|was she|she was|she had
c2_as_though|The contractor spoke as though he ___ the site before, but he had never been there.|had visited|has visited|would visit
c2_as_though|She talked as if she ___ the company herself, but she was only an intern.|had founded|has founded|would found
c2_as_though|He acted as though he ___ about the problem for the first time, but he had known for weeks.|had just heard|has just heard|would just hear
c2_as_though|They behaved as if nothing ___, even though the factory had flooded.|had happened|has happened|would happen
c2_as_though|He describes the project as if he ___ it alone, but the whole team worked on it.|had done|has done|would do
c2_as_though|She spoke as though she ___ the decision herself, though it was the board's.|had made|has made|would make
c2_as_though|The new employee talked as if she ___ there for years.|had worked|has worked|would work
c2_as_though|He signed the contract as though he ___ it, but he hadn't read a single page.|had read|has read|would read
c2_fused|The findings are consistent with ___ the original hypothesis would predict.|what|which it|that
c2_fused|___ we need now is a clear plan.|What|Which|That
c2_fused|This is exactly ___ the client asked for.|what|which|that
c2_fused|I can't believe ___ he said in the meeting.|what|which|that
c2_fused|___ surprised me most was the low salary.|What|Which|That
c2_fused|The results were not ___ we had expected.|what|which|that
c2_fused|She explained ___ had gone wrong with the order.|what|which|that
c2_fused|___ the company needs is more investment.|What|Which|That
c2_fused|We will do ___ is necessary to finish on time.|what|which|that
c2_correl|Not so much the cost ___ the uncertainty deterred investors.|as|than|but rather than
c2_correl|It was not so much the salary ___ the location that made me accept the job.|as|than|but
c2_correl|Not only did she finish the project early, ___ she also reduced costs.|but|as|than
c2_correl|Neither the manager ___ the staff knew about the change.|nor|or|as
c2_correl|The company has decided to invest in training rather ___ hire new staff.|than|as|but
c2_correl|Whether we win the contract ___ not, we must improve our service.|or|nor|as
c2_correl|The problem is not so much the software ___ the way people use it.|as|than|but
c2_correl|Both the director ___ the CEO approved the budget.|and|nor|or
c2_correl|He is not so much a manager ___ a coach to his team.|as|than|but
c2_but_for|___ for the timely intervention, the damage would have been irreversible.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for her help, I would have lost my job.|Had it not been|If it would not have been|Were it not have been
c2_but_for|___ for the strong economy, we would be in trouble now.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the new manager, the team would have failed.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for our loyal clients, the company would not survive.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the delay at customs, the goods would have arrived on time.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for his experience, we would not be able to finish this project.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the generous bonus, I would have left last year.|Had it not been|If it would not be|Were it not have been
c2_the_more|The more detailed the specifications, ___.|the fewer errors are likely to occur|the fewer are likely errors|fewer the errors occur
c2_the_more|The more you practise, ___.|the better you will become|the better will you become|better you will become
c2_the_more|The sooner we start, ___.|the sooner we will finish|the sooner will we finish|sooner we will finish
c2_the_more|The higher the price, ___.|the fewer customers we will have|the fewer will we have customers|fewer customers we will have
c2_the_more|The longer the meeting lasts, ___.|the more tired everyone gets|the more gets everyone tired|more tired everyone gets
c2_the_more|The more experience you have, ___.|the more you will earn|the more will you earn|more you will earn
c2_the_more|The bigger the company, ___.|the more complicated decisions become|the more become decisions complicated|more complicated decisions become
c2_the_more|The earlier you book, ___.|the less you will pay|the less will you pay|less you will pay
c2_the_more|The more clients we have, ___.|the more staff we need|the more need we staff|more staff we need
c2_agree|He is one of those engineers who ___ that prevention is better than repair.|believe|believes|is believing|"Who" refers to "engineers" (plural), not to "one", so the verb is plural.
c2_agree|What little evidence ___ available was insufficient to justify the decision.|was|were|have been|"Evidence" is uncountable, so the verb is singular.
c2_agree|The number of applicants ___ increased this year.|has|have|are having|The subject is "the number", which is singular.
c2_agree|A number of employees ___ asked for flexible hours.|have|has|is having|"A number of" means "several", so the verb is plural.
c2_agree|Neither the manager nor the employees ___ happy with the decision.|are|is|has been|With "neither ... nor", the verb agrees with the nearer subject ("the employees", plural).
c2_agree|Each of the candidates ___ a short presentation.|gives|give|are giving|"Each" is singular, so the verb is singular.
c2_agree|The news about the merger ___ surprising.|was|were|have been|"News" is uncountable and takes a singular verb.
c2_agree|Ten thousand dollars ___ too much for this software.|is|are|have been|An amount of money is treated as one single quantity, so the verb is singular.
c2_agree|The equipment in both factories ___ to be replaced.|needs|need|are needing|"Equipment" is uncountable, so the verb is singular, even though "factories" is plural.
c2_agree|Not only the director but also the managers ___ to attend.|have|has|is having|With "not only ... but also", the verb agrees with the nearer subject ("the managers", plural).
c2_high_time|It's high time we ___ the old system.|replaced|replace|will replace
c2_high_time|It's time you ___ for a promotion.|asked|ask|will ask
c2_high_time|It's about time the company ___ salaries.|raised|raises|will raise
c2_high_time|It's high time management ___ to the staff.|listened|listen|will listen
c2_high_time|It's time we ___ the meeting.|started|start|will start
c2_high_time|It's about time he ___ responsibility for his mistakes.|took|takes|will take
c2_high_time|It's high time the government ___ small businesses.|supported|supports|will support
c2_high_time|It's time they ___ a decision.|made|make|will make
c2_absolute|The meeting ___ over, everyone went back to work.|being|was|been
c2_absolute|Weather ___, the company picnic will take place outdoors.|permitting|permits|permitted
c2_absolute|All things ___, the project was a success.|considered|consider|considering
c2_absolute|The contract ___, the two CEOs shook hands.|signed|was signed|signing
c2_absolute|Her report ___, she left the office early.|finished|was finished|finishing
c2_absolute|The factory ___ closed, many workers moved away.|having|had|have
c2_absolute|Time ___, we will also discuss the budget.|permitting|permits|permitted
c2_absolute|The deal ___ done, the team celebrated.|being|was|been
c2_absolute|Other things ___ equal, the cheaper supplier will win.|being|are|been
# ── extras ──
a1_wh|___ is the meeting room? — It's next to the kitchen.|Where|When|Who
a2_pc|Don't call Pedro now; he ___ a job interview.|is doing|does|doing
a2_going_to|Next month, my team ___ a conference in Rio.|is going to attend|is going attend|going to attend
a2_to_inf|I need ___ my manager before I answer.|to ask|ask|asking
a2_interrupt|We were preparing the presentation when the projector ___.|broke|breaks|has broken
a2_pastcont|At 9 a.m. this morning, I ___ the bus to work.|was taking|am taking|were taking
b2_wish|I wish I ___ to work by bike, but it's too far.|could cycle|will cycle|can cycle
b2_causative|Can you have the invoices ___ before Monday?|printed|print|printing
b2_gerund|I can't imagine ___ for any other company.|working|to work|work
`;

const reading = `
R1|Notice: "The workshop will be closed until 10 a.m. on Tuesday." When can employees enter the workshop on Tuesday?|From 10 a.m. onward|Before 10 a.m.|Only on Wednesday|"Until 10 a.m." means the closure ends at 10 a.m., so employees can enter from that time.|Before 10 a.m. is exactly the period when the workshop is closed.|The notice only closes Tuesday morning; nothing says employees must wait until Wednesday.
R1|Sign: "Staff only beyond this point. Visitors must sign in at reception." Where should a visitor go first?|To reception|Beyond this point|To the staff room|Visitors "must sign in at reception", so that is their first stop.|Only staff may go beyond this point.|The sign does not mention a staff room, and visitors are not staff.
R1|Notice: "The canteen is open from 12 to 2 p.m., Monday to Friday. Hot meals are served until 1:30." Can you get a hot meal at 1:45 on a Wednesday?|No, hot meals stop at 1:30.|Yes, because the canteen is open until 2.|No, because the canteen is closed on Wednesdays.|The canteen is open, but hot meals are only served "until 1:30".|The canteen is open at 1:45, but hot meals have already stopped.|Wednesday is between Monday and Friday, so the canteen is open.
R1|Memo: "The printer on floor 3 is out of order. Please use the one on floor 2." Where should you print today?|On floor 2|On floor 3|At home|The memo tells staff to "use the one on floor 2".|The printer on floor 3 is "out of order" (broken).|The memo does not mention printing at home.
R1|Sign: "Spaces A1–A10 are reserved for visitors. Employees must park in Area B." Where does an employee park?|In Area B|In spaces A1–A10|Anywhere in the car park|The sign says employees "must park in Area B".|Spaces A1–A10 are "reserved for visitors".|The word "must" shows there is a rule, so employees cannot park anywhere.
R1|Reminder: "Timesheets must be submitted every Friday by 5 p.m." When is the timesheet due?|On Friday, by 5 p.m. at the latest|Every day at 5 p.m.|On Friday, any time after 5 p.m.|"By 5 p.m." means not later than 5 p.m., and the day is Friday.|The reminder mentions only Fridays, not every day.|"By 5 p.m." means before or at 5 p.m., not after.
R1|Notice: "The lift is out of service today. Please use the stairs." How should staff go to the upper floors today?|By the stairs|By the lift|They cannot go upstairs today.|The notice asks staff to "use the stairs".|The lift is "out of service", so it does not work.|Staff can still go upstairs; they just have to use the stairs.
R1|Job ad: "Part-time receptionist needed. Mornings only, Monday to Friday. No experience required." Which statement is true?|The job is for weekday mornings.|Candidates need previous experience.|The job is full-time.|"Mornings only, Monday to Friday" means weekday mornings.|The ad says "no experience required".|The ad says "part-time", not full-time.
R1|Notice: "Fire drill on Wednesday at 11 a.m. When the alarm sounds, leave the building by the nearest exit. Do not use the lifts." What should employees do during the drill?|Leave by the nearest exit without using the lifts.|Stay at their desks until 11 a.m.|Take the lift to the ground floor.|The notice says to leave by the nearest exit and not to use the lifts.|Employees must leave the building, not stay at their desks.|The notice clearly says "Do not use the lifts".
R1|Sign: "Office hours: Mon–Thu 8:00–17:00, Fri 8:00–13:00." When does the office close on Friday?|At 1 p.m.|At 5 p.m.|It is closed all day on Friday.|On Friday the hours are 8:00–13:00, and 13:00 is 1 p.m.|17:00 (5 p.m.) is the closing time from Monday to Thursday.|The office is open on Friday morning.
R2|Email: "Please send the inspection report by Thursday, even if the repairs are not complete." What should you do?|Send the report no later than Thursday.|Wait until all the repairs are complete.|Complete all the repairs before Thursday.|The deadline is Thursday, and "even if" shows that unfinished repairs do not change it.|"Even if the repairs are not complete" means you should not wait for them.|The email asks for the report, not for the repairs to be finished.
R2|Email: "Hi Ana, the client meeting has moved from Tuesday to Wednesday, same time. Could you update the room booking? Thanks, Leo." What does Leo want Ana to do?|Change the room booking to Wednesday.|Cancel the meeting.|Move the meeting to a different time.|Leo asks Ana to "update the room booking" because the meeting is now on Wednesday.|The meeting is moved, not cancelled.|The email says "same time", so only the day changes.
R2|Email: "Dear team, from next month, expense claims will only be accepted through the new app. Paper forms sent after 30 June will be returned." What happens to a paper form sent on 3 July?|It will be sent back.|It will be accepted.|It will be entered into the app automatically.|3 July is after 30 June, and such forms "will be returned" (sent back).|Paper forms sent after 30 June are not accepted.|Nothing in the email says forms will be entered into the app automatically.
R2|Email: "Hi Carlos, I'll be out of the office until Monday. For urgent matters, please contact Priya. Otherwise, I'll reply when I'm back." Who should Carlos contact about an urgent problem on Friday?|Priya|The writer, on Friday|Nobody until Monday|The email says to contact Priya "for urgent matters".|The writer is out of the office until Monday.|Only non-urgent matters wait until Monday.
R2|Message to all staff: "Please do not leave cups in the meeting rooms. The cleaning team will no longer collect them." What are staff asked to do?|Take their cups out of the meeting rooms.|Clean the meeting rooms themselves.|Stop drinking coffee at work.|The message asks staff not to leave cups in the meeting rooms.|Staff are only asked about their cups, not about cleaning the rooms.|The message does not ask anyone to stop drinking coffee.
R2|Email: "Hi Marta, the invoice you sent has the wrong VAT number. Could you correct it and send it again? We can't pay it until then." Why hasn't the invoice been paid?|It contains an incorrect VAT number.|Marta hasn't sent it yet.|The company has no money.|The invoice "has the wrong VAT number", and it cannot be paid until it is corrected.|Marta has already sent it; she needs to send it again.|The email gives a specific reason, and it is not a lack of money.
R2|Email: "Interview confirmation: please arrive 15 minutes early and bring a photo ID. The interview will last about 45 minutes." What must the candidate bring?|A photo ID|A copy of the job advert|Nothing at all|The email asks the candidate to "bring a photo ID".|The job advert is not mentioned.|The email clearly asks for a document.
R2|Email: "Team, Friday's training is optional for those who attended last year's session, but compulsory for new staff." Who must attend?|New staff|Everyone|Only last year's participants|"Compulsory" means obligatory, and it applies to new staff.|For people who attended last year, the training is optional.|Last year's participants do not have to attend; it is optional for them.
R2|Email: "Hello Mr. Park, unfortunately the part you ordered is out of stock. We can deliver it in three weeks, or we can offer a similar model by Friday. Please let us know." What choice does Mr. Park have?|Wait three weeks or accept a similar model sooner.|Get the same part by Friday.|Get a refund only.|The email offers two options: the same part in three weeks, or a similar model by Friday.|The part he ordered is out of stock and will take three weeks.|A refund is not mentioned.
R2|Email: "Hi all, the server will be updated tonight from 11 p.m. to 1 a.m. Please save your work and log out before 11." What should employees do before 11 p.m.?|Save their work and log out.|Update the server themselves.|Stay online until 1 a.m.|The email asks everyone to "save your work and log out before 11".|The server will be updated; employees are not asked to do it.|The update happens between 11 p.m. and 1 a.m., so staying online is the opposite of what is asked.
R3|"The replacement part arrived on time, but the technician was unavailable. As a result, the repair was postponed." Why was the repair delayed?|The technician was not available.|The part arrived late.|The part was defective.|"But the technician was unavailable" followed by "as a result" gives the cause.|The part "arrived on time".|Nothing suggests the part had a defect.
R3|"Sales fell in March. The product was as popular as ever, but a strike at the port meant that stores ran out of stock for three weeks." What caused the fall in sales?|Stores had no stock because of a strike.|The product became unpopular.|Prices went up.|The strike meant stores "ran out of stock", so they could not sell.|The text says the product was "as popular as ever".|Prices are not mentioned.
R3|"Although we received many applications, none of the candidates had the required licence, so the position is still open." Why is the job still open?|No candidate had the necessary licence.|Few people applied.|The salary was too low.|"None of the candidates had the required licence" is followed by "so", which shows the result.|The text says there were "many applications".|The salary is not mentioned.
R3|"The project finished two weeks late. The team worked hard, but the client changed the design twice after the work had started." Why was the project late?|The client changed the design during the work.|The team did not work hard.|The team started two weeks late.|"But" introduces the real reason: the design was changed twice after the work had started.|The text says "the team worked hard".|There is no information about a late start.
R3|"Our energy bills have dropped by 20%. This is not because prices have fallen; it's because we installed solar panels last year." Why have the bills fallen?|The company installed solar panels.|Energy prices have fallen.|The office uses fewer computers.|The writer says the reason is the solar panels.|The writer clearly says this is "not because prices have fallen".|Computers are not mentioned.
R3|"Several customers complained about delivery times. After investigating, we found that the problem was not the courier but our warehouse, which was understaffed." What was the main cause of the delays?|There were not enough staff at the warehouse.|The courier company was slow.|Customers gave the wrong addresses.|"Understaffed" means without enough workers, and the warehouse was identified as the problem.|The text says the problem was "not the courier".|Wrong addresses are not mentioned.
R3|"Mariana was promoted ahead of more experienced colleagues. Her manager explained that her ability to calm difficult clients had saved several important accounts." Why was Mariana promoted?|She was good at handling difficult clients.|She had the most experience.|She asked for a promotion.|Her manager explains the promotion by her ability to calm difficult clients.|Her colleagues were "more experienced", so experience was not the reason.|The text does not say she asked for it.
R3|"The meeting was moved online. The office was open and everyone was available, but the heating system had broken down." Why was the meeting moved online?|The heating had broken down.|The office was closed.|Some people were unavailable.|"But" introduces the reason: the heating system had broken down.|The text says "the office was open".|The text says "everyone was available".
R3|"Staff turnover fell sharply last year. Salaries stayed the same, but the company introduced flexible working hours, which employees said was the main reason they stayed." Why did fewer employees leave?|Because of flexible working hours|Because of higher salaries|Because of new managers|Employees said flexible hours were "the main reason they stayed".|The text says "salaries stayed the same".|New managers are not mentioned.
R3|"The launch was postponed. The product was ready and the marketing campaign was prepared, but the safety certificate had not been issued yet." What was missing?|The safety certificate|The marketing campaign|The finished product|The safety certificate "had not been issued yet".|The marketing campaign "was prepared".|The text says "the product was ready".
R4|The supervisor said, "I wouldn't rule out replacing the motor, but let's investigate the fault first." What does the supervisor mean?|Replacing the motor is still an option, but more information is needed.|The motor must be replaced immediately.|Replacing the motor is no longer an option.|"Wouldn't rule out" means the possibility stays open, and "investigate first" means more information is needed.|"Let's investigate the fault first" shows there is no immediate decision.|"Wouldn't rule out" means the opposite: the option is still possible.
R4|The director said, "Your proposal has potential, but it's not quite there yet." What does she mean?|The proposal is promising but needs more work.|The proposal is rejected completely.|The proposal is ready to be approved.|"Has potential" is positive, and "not quite there yet" means it is not finished.|"Has potential" shows she does not reject it completely.|"Not quite there yet" means it is not ready.
R4|A colleague said, "I'm snowed under this week, so I can't take on anything else." What does the colleague mean?|He has too much work to accept more.|He is ill because of the cold weather.|He is free to help this week.|"Snowed under" is an idiom meaning "having too much work".|The expression is not about real snow or illness.|He says he "can't take on anything else", so he is not free.
R4|The client wrote, "We'd appreciate it if the next delivery were on time." What does the client imply?|The last delivery was late.|The client is happy with every delivery.|The client wants to cancel the order.|Asking for the NEXT delivery to be on time politely suggests the previous one was not.|The polite complaint shows the client is not completely happy.|The client talks about a "next delivery", so they are not cancelling.
R4|The manager said, "Let's not reinvent the wheel; the old template works fine." What does the manager mean?|There is no need to create something new.|They should design a new template.|The old template has many problems.|"Reinvent the wheel" means wasting time creating something that already exists and works.|The manager says the opposite: keep the old template.|The manager says the old template "works fine".
R4|HR wrote, "Your request for remote work is under review, and we'll get back to you shortly." What does this mean?|No decision has been made yet.|The request has been accepted.|The request has been refused.|"Under review" means it is still being considered.|There is no decision yet, positive or negative.|There is no decision yet, positive or negative.
R4|A coworker said, "Can you keep me in the loop about the negotiations?" What does she want?|To be kept informed about the negotiations.|To lead the negotiations.|To stop the negotiations.|"Keep someone in the loop" means to keep them informed.|She only wants information, not to take control.|Nothing suggests she wants to stop them.
R4|The CEO said, "This quarter's results are nothing to write home about." What does he mean?|The results are not very impressive.|The results are excellent.|The results should be sent to employees' families.|"Nothing to write home about" means ordinary or disappointing.|The expression is negative, not positive.|The idiom is not literal; nobody will send anything home.
R4|The team leader said, "We're on the same page about the budget, so let's move on to the schedule." What does she mean?|Everyone agrees about the budget.|The budget is written on a single page.|The team still disagrees about the budget.|"On the same page" means in agreement.|The idiom is not about the number of pages.|If they disagreed, she would not suggest moving on.
R4|An engineer said, "The new process is a step in the right direction, though it won't solve everything." What does he mean?|The process is an improvement but not a complete solution.|The process solves all the problems.|The process makes things worse.|"A step in the right direction" is positive, and "won't solve everything" limits it.|He says it "won't solve everything".|"A step in the right direction" means things are getting better, not worse.
R5|"Although the new maintenance schedule has reduced downtime, its benefits may be short-lived unless staffing levels are addressed." What is implied?|The improvement may not last if staffing problems are not solved.|The new schedule has failed to reduce downtime.|Staffing changes are unnecessary because downtime has decreased.|"Short-lived" means temporary, and "unless" introduces the condition for the improvement to last.|The text says the schedule "has reduced downtime".|The writer suggests the opposite: staffing must be addressed.
R5|"While remote work has boosted productivity in most departments, the sales team's figures suggest that face-to-face contact with clients remains hard to replace." What can be inferred?|Remote work has not worked as well for the sales team.|Remote work has reduced productivity everywhere.|The sales team prefers working from home.|The contrast ("while ... in most departments") singles out sales, where face-to-face contact is hard to replace.|The text says productivity rose "in most departments".|The text talks about results, not about the team's preferences.
R5|"The merger was presented as a partnership of equals; nevertheless, all the key positions on the new board went to executives from the larger company." What does the writer suggest?|The larger company actually has more control.|Both companies really have the same power.|The smaller company now controls the board.|"Nevertheless" contrasts the official message with the facts: the larger company took all the key positions.|The writer questions the idea of "equals".|The key positions went to the larger company, not the smaller one.
R5|"Few would dispute that the training programme is well designed. Whether employees will have time to attend it, given current workloads, is another matter." What is the writer's main concern?|Employees may be too busy to attend the training.|The programme is poorly designed.|The training is too expensive.|"Is another matter" introduces the real doubt: time, "given current workloads".|"Few would dispute" means almost everyone agrees it is well designed.|Cost is not mentioned.
R5|"The company's profits rose sharply last year, but much of this was due to a one-off sale of property rather than growth in its core business." What can be inferred?|The core business did not grow much.|The core business grew strongly.|The company plans to sell property every year.|The profit came mostly from a "one-off" (single) sale, "rather than growth in its core business".|The text implies the opposite.|"One-off" means it happened only once.
R5|"Management insists that the new monitoring software is intended solely to improve security, yet it records every website employees visit and every hour they are inactive." What does the writer imply?|The software may also be used to monitor employee behaviour.|The software is really only about security.|Employees asked for the software.|"Yet" contrasts the official reason with features that track employees, suggesting another purpose.|The writer doubts the word "solely".|Nothing suggests employees requested it.
R5|"Applications for the graduate programme doubled this year; however, the number of places has remained unchanged." What follows from this?|Getting a place has become more competitive.|More graduates will be accepted.|Fewer people are interested in the programme.|Twice as many applicants for the same number of places means more competition.|The number of places "has remained unchanged".|Applications doubled, so interest increased.
R5|"The consultant's report praises the team's creativity at length, devoting only a single paragraph to its repeated failure to meet deadlines." What does the writer suggest about the report?|It plays down a serious problem.|It focuses mainly on the missed deadlines.|It is unfairly critical of the team.|A repeated failure gets "only a single paragraph", which suggests the report minimises it.|The deadlines get only one paragraph.|The report "praises" the team at length.
R5|"Had the supplier been more transparent about its financial difficulties, we could have found an alternative before production stopped." What can be inferred?|The supplier hid its problems, and production stopped.|The supplier was open about its problems.|Production continued without problems.|The inverted third conditional describes an unreal past: the supplier was NOT transparent, and production DID stop.|The conditional shows the supplier was not transparent.|The sentence says production stopped.
R5|"The policy, which looked excellent on paper, has proved far harder to implement than its authors anticipated." What is implied?|The authors underestimated the practical difficulties.|The policy was badly written.|The policy was easy to put into practice.|"Looked excellent on paper" and "harder ... than its authors anticipated" show they did not expect the practical problems.|It "looked excellent on paper", so the writing was not the issue.|The text says it was "far harder to implement".
`;

export const TRABALHO: ThemeBank = {
  id: 'trabalho',
  title: 'Trabalho',
  subtitle: 'Escritório, reuniões, e-mails e carreira',
  icon: 'briefcase-outline',
  grammar,
  reading,
};
