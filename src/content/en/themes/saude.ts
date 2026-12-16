/**
 * Tema: Saúde e bem-estar. Formato das linhas: ver themes/trabalho.ts.
 */
import type { ThemeBank } from '../../types';

const grammar = `
# ── A1 ──
a1_be|I ___ very tired today.|am|is|are
a1_be|My doctor ___ very kind.|is|am|are
a1_be|The vitamins ___ in the kitchen.|are|is|am
a1_be|We ___ at the gym.|are|is|am
a1_be|Water ___ good for you.|is|are|am
a1_be|You ___ in good health.|are|is|am
a1_be|My eyes ___ red.|are|is|am
a1_be|The pharmacy ___ open until ten.|is|are|am
a1_be|I ___ allergic to cats.|am|is|are
a1_ps3|My mother ___ every morning.|runs|run|running
a1_ps3|He ___ eight hours every night.|sleeps|sleep|sleeping
a1_ps3|The doctor ___ patients from 9 to 5.|sees|see|seeing
a1_ps3|She ___ a lot of water.|drinks|drink|drinking
a1_ps3|My father ___ his blood pressure every day.|checks|check|checking
a1_ps3|The nurse ___ in the hospital.|works|work|working
a1_ps3|My son ___ a cold.|has|have|having|"Have" is irregular: with he/she/it it becomes "has".
a1_ps3|This medicine ___ very bitter.|tastes|taste|tasting
a1_ps3|My sister ___ yoga twice a week.|does|do|doing|"Do" adds -es with he/she/it: "does".
a1_neg|He ___ smoke.|doesn't|don't|isn't
a1_neg|I ___ feel well today.|don't|doesn't|not
a1_neg|The clinic ___ open on Sundays.|isn't|doesn't|don't
a1_neg|We ___ eat fast food.|don't|doesn't|aren't
a1_neg|My knee ___ hurt now.|doesn't|don't|isn't
a1_neg|The children ___ sick.|aren't|don't|doesn't
a1_neg|My parents ___ drink coffee at night.|don't|doesn't|aren't
a1_neg|She ___ take any medicine.|doesn't|don't|isn't
a1_do|___ you exercise every day?|Do|Does|Are
a1_do|___ your head hurt?|Does|Do|Is
a1_do|___ the doctor in today?|Is|Does|Do
a1_do|___ you hungry?|Are|Do|Does
a1_do|___ she sleep well?|Does|Do|Is
a1_do|___ we need an appointment?|Do|Does|Are
a1_do|___ this medicine safe for children?|Is|Does|Do
a1_do|___ your children eat vegetables?|Do|Does|Are
a1_article|I have ___ appointment at three.|an|a|many
a1_article|She's ___ nurse.|a|an|some
a1_article|Eat ___ apple every day.|an|a|many
a1_article|He has ___ headache.|a|an|some
a1_article|I need ___ X-ray.|an|a|many
a1_article|She takes ___ vitamin every morning.|a|an|many
a1_article|My uncle is ___ eye doctor.|an|a|many
a1_article|I walk for ___ hour every day.|an|a|many
a1_prep_time|My appointment is ___ 10:30.|at|on|in
a1_prep_time|I go to the gym ___ Mondays.|on|at|in
a1_prep_time|Many people get colds ___ winter.|in|on|at
a1_prep_time|Don't eat a lot ___ night.|at|in|on
a1_prep_time|The hospital opened ___ 1990.|in|on|at
a1_prep_time|I take my medicine ___ the evening.|in|at|on
a1_prep_time|The check-up is ___ 5 March.|on|in|at
a1_prep_time|I go running ___ six in the morning.|at|in|on
a1_possessive|This is ___ medicine.|my|mine|me
a1_possessive|Is this water bottle ___?|yours|your|you
a1_possessive|The yoga mat is ___. She uses it every day.|hers|her|she
a1_possessive|We need to change ___ diet.|our|ours|us
a1_possessive|The patients are in ___ rooms.|their|theirs|them
a1_possessive|Can you help ___? I feel dizzy.|me|my|mine
a1_possessive|Mario broke ___ leg.|his|him|he
a1_possessive|The hospital is famous for ___ doctors.|its|it's|them
a1_there|There ___ a pharmacy on the corner.|is|are|am
a1_there|There ___ many doctors in this hospital.|are|is|am
a1_there|There ___ a lot of sugar in this drink.|is|are|be
a1_there|There ___ two gyms in my street.|are|is|am
a1_there|___ there a doctor here?|Is|Are|Am
a1_there|There ___ some vitamins in the cupboard.|are|is|be
a1_there|___ there any free appointments today?|Are|Is|Am
a1_there|There ___ a swimming pool in the sports centre.|is|are|am
a1_this|___ pills here are for my back.|These|This|That
a1_this|Is ___ hospital over there new?|that|these|those
a1_this|___ is my doctor, Dr. Lima.|This|These|Those
a1_this|Can you see ___ people running over there?|those|that|this
a1_this|___ exercises here are easy.|These|That|This
a1_this|I like ___ gym. It's very clean.|this|these|those
a1_this|___ building over there is the clinic.|That|Those|These
a1_this|Are ___ shoes here good for running?|these|this|that
a1_can|I ___ 10 kilometres.|can run|can runs|can to run
a1_can|She ___ very well.|can swim|can swims|can to swim
a1_can|You ___ this medicine with food.|can take|can takes|can to take
a1_can|He ___ his toes.|can touch|can touches|can to touch
a1_can|We ___ yoga at home.|can do|can does|can to do
a1_can|The doctor ___ you at four.|can see|can sees|can seeing
a1_can|My grandmother ___ without a stick.|can walk|can walks|can to walk
a1_can|They ___ in the park every morning.|can exercise|can exercises|can exercising
a1_plural|Take two ___ a day.|tablets|tablet|tabletes
a1_plural|My ___ hurt after the run.|feet|foot|foots
a1_plural|Brush your ___ twice a day.|teeth|tooth|tooths
a1_plural|Eat five ___ of fruit a day.|portions|portion|portiones
a1_plural|There are three ___ in this clinic.|dentists|dentist|dentistes
a1_plural|The ___ are playing football.|children|child|childs
a1_plural|I do twenty ___ every morning.|push-ups|push-up|push-upes
a1_plural|We have two ___ of water.|glasses|glass|glasss
a1_wh|___ is the matter? — I have a sore throat.|What|Where|Who
a1_wh|___ does it hurt? — Here, in my back.|Where|When|Who
a1_wh|___ is your doctor? — Dr. Sousa.|Who|What|Where
a1_wh|___ hours do you sleep? — Seven.|How many|How much|How old
a1_wh|___ water do you drink? — Two litres a day.|How much|How many|Who
a1_wh|___ is your appointment? — On Friday.|When|Where|Who
a1_wh|___ do you feel? — Much better, thanks.|How|What|Who
a1_wh|___ are you at home? — Because I'm sick.|Why|When|Where
a1_wh|___ does the gym open? — At 6 a.m.|What time|Where|Who
# ── A2 ──
a2_pc|Look! He ___ a lot of weight.|is lifting|lifts|lifting
a2_pc|Shh! The baby ___.|is sleeping|sleeps|sleeping
a2_pc|I can't talk now; I ___ to the gym.|am going|go|going
a2_pc|Listen! Someone ___ in the waiting room.|is coughing|coughs|coughing
a2_pc|At the moment, the doctor ___ a patient.|is seeing|sees|seeing
a2_pc|Right now, my mother ___ her blood pressure.|is checking|checks|checking
a2_pc|Look! Those people ___ in the rain.|are running|run|running
a2_pc|I ___ a lot of water this week because it's very hot.|am drinking|drink|drinking
a2_past|I ___ the flu last winter.|had|have|have had
a2_past|She ___ her arm two years ago.|broke|breaks|has broken
a2_past|We ___ ten kilometres yesterday.|walked|walk|have walked
a2_past|He ___ to the dentist last Monday.|went|goes|has gone
a2_past|They ___ smoking in 2018.|stopped|stop|have stopped
a2_past|I ___ a headache yesterday, but it's gone now.|had|have|have had
a2_past|The doctor ___ me some pills last week.|gave|gives|has given
a2_past|She ___ a marathon in 2022.|ran|runs|has run
a2_did|Did you ___ well last night?|sleep|slept|sleeping
a2_did|I didn't ___ my medicine.|take|took|taking
a2_did|Did she ___ to the doctor?|go|went|going
a2_did|We didn't ___ to the gym yesterday.|go|went|going
a2_did|Did he ___ his leg playing football?|injure|injured|injuring
a2_did|They didn't ___ any vegetables.|eat|ate|eating
a2_did|Why did you ___ the appointment?|cancel|cancelled|cancelling
a2_did|Did the medicine ___?|work|worked|working
a2_comp|Walking is ___ than running for your knees.|better|best|gooder
a2_comp|Fruit is ___ than sweets.|healthier|healthiest|more healthier
a2_comp|I feel ___ today than yesterday.|stronger|strongest|more stronger
a2_comp|This exercise is ___ than that one.|more difficult|most difficult|difficulter
a2_comp|Brown bread is ___ than white bread.|healthier|healthiest|more healthier
a2_comp|My back pain is ___ today.|worse|worst|badder
a2_comp|Cycling is ___ than driving.|cheaper|cheapest|more cheaper
a2_comp|This hospital is ___ than the old one.|bigger|biggest|more bigger
a2_comp|Swimming is ___ than lifting weights for me.|more relaxing|most relaxing|relaxinger
a2_super|This is the ___ gym in the city.|best|better|goodest
a2_super|Sleep is one of the ___ things for your health.|most important|more important|importantest
a2_super|It was the ___ cold I've ever had.|worst|worse|baddest
a2_super|She's the ___ person in our running club.|fastest|faster|most fast
a2_super|This is the ___ exercise in the class.|easiest|easier|most easy
a2_super|He's the ___ doctor in the hospital.|youngest|younger|most young
a2_super|That was the ___ walk of my life!|longest|longer|most long
a2_super|This is the ___ hospital in the region.|most modern|more modern|modernest
a2_modal|You ___ take this medicine with food. It's very important.|must|might|would
a2_modal|You ___ drink alcohol with these pills. It's dangerous.|mustn't|don't have to|might
a2_modal|You have a fever. You ___ stay in bed.|should|mustn't|can't
a2_modal|I'm not sure, but I ___ have the flu.|might|must|mustn't
a2_modal|___ you call the doctor for me, please?|Could|Must|Mustn't
a2_modal|My grandfather is 90, but he ___ still walk 5 km.|can|must|should
a2_modal|Visitors ___ wash their hands before entering. It's the rule.|must|might|would
a2_modal|It ___ rain later, so let's run now. I'm not sure.|might|must|mustn't
a2_going_to|I ___ healthier food this year.|am going to eat|am going eat|going to eat
a2_going_to|She ___ a gym next month.|is going to join|is going join|going to join
a2_going_to|We ___ a marathon in May.|are going to run|are going run|going to run
a2_going_to|He ___ smoking.|is going to stop|is going stop|going to stop
a2_going_to|They ___ more vegetables in their garden.|are going to grow|are going grow|going to grow
a2_going_to|I ___ to bed earlier.|am going to go|am going go|going to go
a2_going_to|The doctor ___ your blood pressure.|is going to check|is going check|going to check
a2_going_to|We ___ yoga classes in January.|are going to start|are going start|going to start
a2_pastcont|I ___ when I hurt my ankle.|was running|am running|were running
a2_pastcont|She ___ in the garden when she felt dizzy.|was working|is working|were working
a2_pastcont|We ___ in the pool when it started to rain.|were swimming|are swimming|was swimming
a2_pastcont|They ___ football when he fell.|were playing|are playing|was playing
a2_pastcont|At 7 a.m. yesterday, I ___ in the park.|was walking|am walking|were walking
a2_pastcont|The patients ___ when the doctor arrived.|were waiting|are waiting|was waiting
a2_pastcont|He ___ weights when he hurt his back.|was lifting|is lifting|were lifting
a2_pastcont|I ___ dinner when I cut my finger.|was cooking|am cooking|were cooking
a2_interrupt|While I was jogging, I ___ my knee.|twisted|twist|have twisted
a2_interrupt|She was cycling when a dog ___ in front of her.|ran|runs|has run
a2_interrupt|While we were at the gym, the lights ___ out.|went|go|have gone
a2_interrupt|He was swimming when he ___ a pain in his chest.|felt|feels|has felt
a2_interrupt|I was sleeping when the phone ___.|rang|rings|has rung
a2_interrupt|While she was skiing, she ___ her leg.|broke|breaks|has broken
a2_interrupt|They were playing tennis when it ___ to rain.|started|starts|has started
a2_interrupt|While I was waiting for the doctor, I ___ an old friend.|met|meet|have met
a2_quant|How ___ sleep do you get?|much|many|a few
a2_quant|How ___ cigarettes do you smoke a day?|many|much|a little
a2_quant|There isn't ___ medicine left.|any|many|a few
a2_quant|You need ___ rest.|some|any|many
a2_quant|Take ___ deep breaths.|a few|a little|much
a2_quant|Add ___ honey to your tea.|a little|a few|many
a2_quant|Are there ___ side effects?|any|much|a little
a2_quant|I don't do ___ exercise.|much|many|a few
a2_quant|There are ___ doctors in the village; it's hard to get an appointment.|few|little|much
a2_quant|Can I have ___ water, please?|some|many|a few
a2_adv|Breathe ___.|slowly|slow|slowness
a2_adv|She recovered ___.|quickly|quick|quickness
a2_adv|Lift the box ___ or you'll hurt your back.|carefully|careful|care
a2_adv|He sleeps very ___.|badly|bad|badness
a2_adv|The nurse spoke to me ___.|kindly|kind|kindness
a2_adv|Chew your food ___.|thoroughly|thorough|thoroughness
a2_adv|My grandmother walks ___ with her stick.|steadily|steady|steadiness
a2_adv|The doctor explained the results ___.|clearly|clear|clarity
a2_adv|She exercises ___.|regularly|regular|regularity
a2_to_inf|I want ___ weight.|to lose|lose|losing
a2_to_inf|She decided ___ a doctor.|to see|see|seeing
a2_to_inf|We need ___ more water.|to drink|drink|drinking
a2_to_inf|He hopes ___ the marathon.|to finish|finish|finishing
a2_to_inf|Would you like ___ a walk?|to go for|go for|going for
a2_to_inf|I forgot ___ my pills this morning.|to take|take|taking
a2_to_inf|They plan ___ a healthy diet.|to start|start|starting
a2_to_inf|She promised ___ more vegetables.|to eat|eat|eating
# ── B1 ──
b1_since_for|I've been a vegetarian ___ 2020.|since|for|during
b1_since_for|She's had a cough ___ two weeks.|for|since|during
b1_since_for|He hasn't smoked ___ his son was born.|since|for|during
b1_since_for|I've been waiting for the doctor ___ an hour.|for|since|ago
b1_since_for|We haven't been to the gym ___ Christmas.|since|for|ago
b1_since_for|My back has hurt ___ three days.|for|since|ago
b1_since_for|She's been a nurse ___ she was 22.|since|for|during
b1_since_for|They have practised yoga ___ many years.|for|since|ago
b1_pp|I ___ any fast food this month.|haven't eaten|don't eat|didn't ate
b1_pp|She ___ her medicine already.|has taken|takes|did took
b1_pp|We ___ five kilometres so far today.|have walked|walk|did walked
b1_pp|He ___ the test results yet.|hasn't received|doesn't receive|didn't received
b1_pp|They ___ smoking already.|have stopped|stop|did stopped
b1_pp|I ___ this kind of pain before.|have had|have|did had
b1_pp|The doctor ___ me yet.|hasn't called|doesn't call|didn't called
b1_pp|We ___ three yoga classes so far this week.|have done|do|did done
b1_pp|She ___ 5 kilos so far this year.|has lost|loses|did lost
b1_first_cond|If you eat too much sugar, you ___ weight.|will gain|would gained|had gained
b1_first_cond|If you don't sleep enough, you ___ tired.|will feel|would felt|had felt
b1_first_cond|If she takes the medicine, she ___ better soon.|will feel|would felt|had felt
b1_first_cond|If we walk every day, we ___ fitter.|will get|would got|had got
b1_first_cond|If the pain continues, I ___ a doctor.|will see|would saw|had seen
b1_first_cond|If you drink more water, your skin ___ better.|will look|would looked|had looked
b1_first_cond|If he stops smoking, his health ___.|will improve|would improved|had improved
b1_first_cond|If they exercise regularly, they ___ more energy.|will have|would had|had had
b1_first_if|If you ___ a fever, stay at home.|have|will have|had
b1_first_if|We will go running if it ___ sunny.|is|will be|was
b1_first_if|If the pain ___ worse, call the doctor.|gets|will get|got
b1_first_if|I'll go to bed early if I ___ tired.|feel|will feel|felt
b1_first_if|If you ___ these exercises, your back will get stronger.|do|will do|did
b1_first_if|If she ___ more, she will feel better.|sleeps|will sleep|slept
b1_first_if|If they ___ healthy food, they'll lose weight.|eat|will eat|ate
b1_first_if|You won't get better unless you ___.|rest|will rest|rested
b1_passive_pres|This medicine ___ twice a day.|is taken|takes|is taking
b1_passive_pres|Patients ___ by a nurse first.|are seen|see|are seeing
b1_passive_pres|Vitamin D ___ by the body in the sun.|is produced|produces|is producing
b1_passive_pres|Flu vaccines ___ every year.|are given|give|are giving
b1_passive_pres|Blood tests ___ in the morning.|are done|do|are doing
b1_passive_pres|Smoking ___ in hospitals.|is banned|bans|is banning
b1_passive_pres|The results ___ to your email.|are sent|send|are sending
b1_passive_pres|Many diseases ___ by poor diet.|are caused|cause|are causing
b1_passive_past|Penicillin ___ in 1928.|was discovered|discovered|was discovering
b1_passive_past|He ___ to hospital by ambulance.|was taken|took|was taking
b1_passive_past|The patients ___ yesterday.|were examined|examined|were examining
b1_passive_past|The hospital ___ in the 1950s.|was built|built|was building
b1_passive_past|She ___ in a car accident.|was injured|injured|was injuring
b1_passive_past|The vaccine ___ in record time.|was developed|developed|was developing
b1_passive_past|I ___ some antibiotics for the infection.|was given|gave|was giving
b1_passive_past|The operation ___ by a famous surgeon.|was performed|performed|was performing
b1_relative|The doctor ___ treated me was very kind.|who|which|whose
b1_relative|This is the hospital ___ I was born.|where|which|who
b1_relative|The medicine ___ you gave me worked.|which|who|whose
b1_relative|I know a woman ___ son is a surgeon.|whose|who|which
b1_relative|I remember the day ___ I ran my first marathon.|when|which|who
b1_relative|The nurse ___ helped me is from Angola.|who|which|whose
b1_relative|The diet ___ she follows is very strict.|which|who|where
b1_relative|That's the gym ___ I train.|where|which|who
b1_relative|He's the patient ___ test results are late.|whose|who|which
b1_second_cond|If I had more time, I ___ every day.|would exercise|will exercise|exercised
b1_second_cond|If she slept more, she ___ less tired.|would feel|will feel|felt
b1_second_cond|If I were you, I ___ to a doctor.|would go|will go|went
b1_second_cond|If he didn't smoke, he ___ healthier.|would be|will be|was
b1_second_cond|If we lived near a park, we ___ more often.|would run|will run|ran
b1_second_cond|If the gym were cheaper, more people ___.|would join|will join|joined
b1_second_cond|If I ate less sugar, I ___ weight.|would lose|will lose|lost
b1_second_cond|If they had a pool, they ___ every day.|would swim|will swim|swam
b1_indirect|Can you tell me where ___?|the pharmacy is|is the pharmacy|does the pharmacy be
b1_indirect|Do you know when ___?|the doctor arrives|does the doctor arrive|arrives the doctor
b1_indirect|I don't know how many pills ___.|I should take|should I take|take I should
b1_indirect|The doctor asked me how long ___ the pain.|I had had|had I had|did I have
b1_indirect|Could you tell me what time ___?|the clinic opens|does the clinic open|opens the clinic
b1_indirect|I wonder why ___ so tired.|I feel|do I feel|feel I
b1_indirect|She asked if ___ any allergies.|I had|did I have|had I
b1_indirect|Do you know how much ___?|this treatment costs|does this treatment cost|costs this treatment
b1_prep_ing|I'm interested in ___ yoga.|trying|try|to try
b1_prep_ing|She is good at ___ long distances.|running|run|to run
b1_prep_ing|Thanks for ___ care of me.|taking|take|to take
b1_prep_ing|He left without ___ his medicine.|taking|take|to take
b1_prep_ing|I'm thinking about ___ a gym.|joining|join|to join
b1_prep_ing|Before ___, warm up for ten minutes.|running|run|to run
b1_prep_ing|After ___ the operation, she felt much better.|having|have|to have
b1_prep_ing|We're tired of ___ for the doctor.|waiting|wait|to wait
b1_used_to|I used to ___ a lot, but I quit.|smoke|smoking|smoked
b1_used_to|She used to ___ every day.|run|running|ran
b1_used_to|People used to ___ shorter lives.|live|living|lived
b1_used_to|Did you use to ___ sports at school?|play|playing|played
b1_used_to|He didn't use to ___ vegetables.|eat|eating|ate
b1_used_to|We used to ___ to bed very late.|go|going|went
b1_used_to|This building used to ___ a hospital.|be|being|was
b1_used_to|My grandfather used to ___ 10 km a day.|walk|walking|walked
b1_linkers|I stayed home ___ I had a fever.|because|although|despite
b1_linkers|I was tired, ___ I went to bed early.|so|because|although
b1_linkers|She went to work ___ she was sick.|although|because|despite
b1_linkers|You won't get better ___ you rest.|unless|because|so
b1_linkers|The match was cancelled ___ the rain.|because of|because|although
b1_linkers|___ his age, he runs marathons.|Despite|Although|Because
b1_linkers|I like running, ___ I hate the gym.|but|so|because
b1_linkers|The diet worked. ___, it was very hard to follow.|However|Although|Because
b1_necessity|You ___ fast before this test; you can eat normally.|don't have to|mustn't|couldn't
b1_necessity|You ___ drive after taking this medicine. It's dangerous.|mustn't|don't have to|couldn't
b1_necessity|She ___ pay; the treatment is free.|doesn't have to|mustn't|couldn't
b1_necessity|Patients ___ use their phones in the operating room. It's prohibited.|mustn't|don't have to|didn't have to
b1_necessity|We ___ book; you can just walk in.|don't have to|mustn't|must
b1_necessity|I ___ stay in hospital last night; they sent me home.|didn't have to|mustn't|don't have to
b1_necessity|You ___ smoke in the hospital. It's against the law.|mustn't|don't have to|didn't have to
b1_necessity|He ___ take the pills every day; only when he has pain.|doesn't have to|mustn't|must
# ── B2 ──
b2_past_perf|By the time the ambulance arrived, he ___ consciousness.|had lost|has lost|loses
b2_past_perf|I ___ never felt so tired before that night.|had|have|do
b2_past_perf|When I got to the clinic, the doctor ___.|had already left|has already left|already leaves
b2_past_perf|She realised she ___ her medicine at home.|had left|has left|leaves
b2_past_perf|He was exhausted because he ___ all night.|hadn't slept|hasn't slept|doesn't sleep
b2_past_perf|The patient told the nurse he ___ some pills.|had taken|has taken|takes
b2_past_perf|We discovered that the food ___ bad.|had gone|has gone|goes
b2_past_perf|She ___ three operations before she was twenty.|had had|has had|has
b2_third_cond|If you had worn a helmet, you ___ your head.|wouldn't have hurt|won't have hurt|wouldn't hurt
b2_third_cond|If she had gone to the doctor earlier, she ___ so ill.|wouldn't have got|won't have got|wouldn't get
b2_third_cond|He ___ the race if he hadn't injured his knee.|would have won|will have won|would win
b2_third_cond|If we had known about the allergy, we ___ peanuts.|wouldn't have used|won't have used|wouldn't use
b2_third_cond|If I had warmed up, I ___ my muscle.|wouldn't have pulled|won't have pulled|wouldn't pull
b2_third_cond|They ___ the virus if they had washed their hands.|wouldn't have caught|won't have caught|wouldn't catch
b2_third_cond|If he had stopped smoking earlier, he ___ healthier.|would have stayed|will have stayed|would stay
b2_third_cond|If the ambulance had come sooner, they ___ him.|would have saved|will have saved|would save
b2_deduction|She looks very tanned. She ___ a lot of time on the beach last month.|must have spent|must spend|must spending
b2_deduction|He ___ the flu last week; he had a vaccine.|can't have caught|can't catch|can't catching
b2_deduction|Your ankle is very swollen. You ___ it badly.|must have twisted|must twist|must twisting
b2_deduction|I feel sick. I ___ something bad.|might have eaten|might eat|might eating
b2_deduction|The pills are gone. Someone ___ them.|must have taken|must take|must taking
b2_deduction|She's not here. She ___ to the doctor an hour ago.|may have gone|may go|may going
b2_deduction|He ___ 10 kilos last week; it's impossible.|can't have lost|can't lose|can't losing
b2_deduction|They didn't come to the gym. They ___ well.|might not have felt|might not feel|might not feeling
b2_future_perf|By the end of the year, I ___ 10 kilos.|will have lost|would losing|have losing
b2_future_perf|By the time you arrive, the doctor ___.|will have left|would leaving|have leaving
b2_future_perf|By Friday, she ___ all her treatment.|will have finished|would finishing|have finishing
b2_future_perf|By next month, he ___ smoking for a year.|will have stopped|would stopping|have stopping
b2_future_perf|By 2030, scientists ___ a cure.|will have found|would finding|have finding
b2_future_perf|By the time the race starts, we ___ for six months.|will have trained|would training|have training
b2_future_perf|By tonight, I ___ 10,000 steps.|will have walked|would walking|have walking
b2_future_perf|By the end of the course, you ___ to meditate.|will have learned|would learning|have learning
b2_wish|I wish I ___ healthier.|were|will be|am
b2_wish|I wish I ___ more energy.|had|will have|have
b2_wish|She wishes she ___ sleep better.|could|will|can
b2_wish|We wish we ___ near a park.|lived|will live|live
b2_wish|I wish I ___ the answer to my health problem.|knew|will know|know
b2_wish|He wishes he ___ so much stress.|didn't have|won't have|doesn't have
b2_wish|They wish the gym ___ open on Sundays.|were|will be|is
b2_wish|I wish my parents ___ more exercise.|did|will do|do
b2_causative|I had my eyes ___.|tested|test|testing
b2_causative|She got her teeth ___.|cleaned|clean|cleaning
b2_causative|He had his blood pressure ___.|checked|check|checking
b2_causative|We need to have the X-rays ___.|done|do|doing
b2_causative|I'm going to get my glasses ___.|repaired|repair|repairing
b2_causative|They had the old hospital ___.|renovated|renovate|renovating
b2_causative|She got her knee ___ by a specialist.|examined|examine|examining
b2_causative|She had her wound ___ by the nurse.|stitched|stitch|stitching
b2_despite|Despite ___ ill, she went to work.|being|she was|to be
b2_despite|Despite ___ a lot, he didn't lose weight.|exercising|he exercised|to exercise
b2_despite|In spite of ___ the medicine, I still feel bad.|taking|I took|to take
b2_despite|Despite ___ 80, my grandmother swims every day.|being|she is|to be
b2_despite|In spite of ___ eight hours, I'm still tired.|sleeping|I slept|to sleep
b2_despite|Despite ___ the diet, she gained weight.|following|she followed|to follow
b2_despite|In spite of ___ an injury, he finished the race.|having|he had|to have
b2_despite|Despite ___ the doctor's advice, he kept smoking.|hearing|he heard|to hear
b2_gerund|I suggest ___ more water.|drinking|to drink|drink
b2_gerund|Do you mind ___ your mask?|wearing|to wear|wear
b2_gerund|You should avoid ___ too much salt.|eating|to eat|eat
b2_gerund|Have you considered ___ yoga?|trying|to try|try
b2_gerund|He denied ___ the pills.|taking|to take|take
b2_gerund|I recommend ___ for at least 30 minutes a day.|walking|to walk|walk
b2_gerund|She admitted ___ the doctor's advice.|ignoring|to ignore|ignore
b2_gerund|They kept ___ even when it rained.|running|to run|run
b2_gerund|Have you finished ___ the course of antibiotics?|taking|to take|take
b2_nondefining|Vitamin C, ___ is found in oranges, helps the immune system.|which|that|what
b2_nondefining|Dr. Alves, ___ works at the city hospital, is my doctor.|who|that|which
b2_nondefining|The clinic, ___ I had my operation, is very modern.|where|which|that
b2_nondefining|My neighbour, ___ son is a nurse, helped me.|whose|who|which
b2_nondefining|Yoga, ___ started in India, is popular all over the world.|which|that|what
b2_nondefining|My grandfather, ___ is 95, still walks every day.|who|that|which
b2_nondefining|The new hospital, ___ doctors are very young, opened last year.|whose|which|that
b2_nondefining|My trainer, ___ I trust completely, changed my diet.|whom|that|what
b2_nondefining|Running, ___ is free, is a great way to stay fit.|which|that|what
b2_rather|I'd rather you ___ in the house.|didn't smoke|won't smoke|not to smoke
b2_rather|The doctor would rather I ___ more.|rested|will rest|to rest
b2_rather|I'd rather we ___ to the park than to the gym.|went|will go|to go
b2_rather|She'd rather her children ___ less sugar.|ate|will eat|to eat
b2_rather|I'd rather you ___ a doctor about that pain.|saw|will see|to see
b2_rather|We'd rather the hospital ___ us the results by email.|sent|will send|to send
b2_rather|I'd rather you ___ my medicine without asking.|didn't take|won't take|not to take
b2_rather|He'd rather his wife ___ to work.|walked|will walk|to walk
b2_contrast|___ the pain, he finished the marathon.|Despite|Although|However
b2_contrast|___ the treatment was long, it worked.|Although|Despite|In spite
b2_contrast|The diet is healthy. ___, it is quite expensive.|However|Although|Despite
b2_contrast|She went running ___ the rain.|in spite of|although|however
b2_contrast|___ he eats well, he is often ill.|Even though|Despite|However
b2_contrast|He recovered quickly ___ being 85.|despite|although|however
b2_contrast|___ the warnings, many people still smoke.|In spite of|Although|However
b2_contrast|She kept training ___ she was injured.|even though|despite|however
b2_passive_cont|A new hospital ___ in our town.|is being built|is building|has built
b2_passive_cont|The patient ___ right now.|is being operated on|is operating on|has operated on
b2_passive_cont|Thousands of people ___ against flu this year.|have been vaccinated|have vaccinated|are vaccinating
b2_passive_cont|The results ___ when the system crashed.|were being analysed|were analysing|had analysed
b2_passive_cont|A new vaccine ___ at the moment.|is being tested|is testing|has tested
b2_passive_cont|The gym ___ twice this year.|has been renovated|has renovated|is renovating
b2_passive_cont|He ___ when the power went off.|was being examined|was examining|had examined
b2_passive_cont|Smoking ___ in all public places since 2011.|has been banned|has banned|is banning
# ── C1 ──
c1_inv_adv|Rarely ___ so much energy.|have I felt|I have felt|I did feel
c1_inv_adv|Never ___ such a painful injury.|had he suffered|he had suffered|he did suffer
c1_inv_adv|Seldom ___ ill.|does she get|she gets|she does get
c1_inv_adv|Under no circumstances ___ more than the recommended dose.|should you take|you should take|you take
c1_inv_adv|At no time ___ that the treatment was risky.|did the doctor say|the doctor said|the doctor did say
c1_inv_adv|Little ___ how serious the illness was.|did they realise|they realised|they did realise
c1_inv_adv|Hardly ever ___ to the doctor.|does he go|he goes|he does go
c1_inv_adv|On no account ___ these pills with alcohol.|should you mix|you should mix|you mix
c1_inv_adv|Not once ___ a training session.|did she miss|she missed|she did miss
c1_inv_adv|Never before ___ so many people interested in healthy food.|have there been|there have been|there were
c1_inv_only|Not until I got sick ___ how important health is.|did I realise|I realised|had I realise
c1_inv_only|Only after the operation ___ able to walk again.|was he|he was|did he was
c1_inv_only|Only when you stop smoking ___ the difference.|will you feel|you will feel|did you felt
c1_inv_only|Only then ___ that she needed help.|did she accept|she accepted|had she accept
c1_inv_only|Not until the test results came ___ the cause.|did the doctors find|the doctors found|had the doctors find
c1_inv_only|Only by changing his diet ___ his health.|did he improve|he improved|had he improve
c1_inv_only|Only after a week of rest ___ better.|did she feel|she felt|had she feel
c1_inv_only|Not until next month ___ the new clinic.|will they open|they will open|did they opened
c1_inv_only|Only if the pain continues ___ an X-ray.|will you need|you will need|did you needed
c1_inv_only|Only later ___ that the medicine had side effects.|did we learn|we learned|had we learn
c1_mixed|If I had started exercising earlier, I ___ fitter now.|would be|will be|had been
c1_mixed|If she hadn't broken her leg, she ___ in the race today.|would be running|will run|had run
c1_mixed|If he had stopped smoking years ago, he ___ healthier today.|would be|will be|had been
c1_mixed|If we had eaten better as children, we ___ these problems now.|wouldn't have|won't have|hadn't had
c1_mixed|If you had slept last night, you ___ so tired now.|wouldn't be|won't be|hadn't been
c1_mixed|If I hadn't eaten that fish, I ___ fine now.|would feel|will feel|had felt
c1_mixed|If she had studied medicine, she ___ a doctor today.|would be|will be|had been
c1_mixed|If they had taken the medicine, they ___ better now.|would feel|will feel|had felt
c1_mixed|If he had warmed up, he ___ with an injury now.|wouldn't be|won't be|hadn't been
c1_mixed|If we had joined the gym in January, we ___ in shape now.|would be|will be|had been
c1_subjunctive|It is essential that the patient ___ in bed.|stay|to stay|staying
c1_subjunctive|The doctor insisted that he ___ smoking.|stop|to stop|stopping
c1_subjunctive|I recommend that she ___ more water.|drink|to drink|drinking
c1_subjunctive|It is vital that he ___ the full course of antibiotics.|complete|to complete|completing
c1_subjunctive|The nurse asked that every visitor ___ a mask.|wear|to wear|wearing
c1_subjunctive|It is important that everyone ___ enough sleep.|get|to get|getting
c1_subjunctive|The trainer suggested that we ___ more slowly.|run|to run|running
c1_subjunctive|We recommend that the patient ___ heavy food.|avoid|to avoid|avoiding
c1_subjunctive|The specialist advised that she ___ surgery.|have|to have|having
c1_subjunctive|It is crucial that the wound ___ clean.|remain|to remain|remaining
c1_subj_passive|The doctor insisted that the patient ___ immediately.|be admitted|to admit|being admitted
c1_subj_passive|It is essential that all equipment ___.|be sterilised|to sterilise|being sterilised
c1_subj_passive|The family demanded that the case ___.|be investigated|to investigate|being investigated
c1_subj_passive|It is vital that the vaccine ___ in the fridge.|be kept|to keep|being kept
c1_subj_passive|The report recommended that sugar ___ more heavily.|be taxed|to tax|being taxed
c1_subj_passive|We ask that phones ___ off in the waiting room.|be switched|to switch|being switched
c1_subj_passive|It is important that children ___ against measles.|be vaccinated|to vaccinate|being vaccinated
c1_subj_passive|The nurse asked that the results ___ to the doctor.|be sent|to send|being sent
c1_subj_passive|The law requires that patients ___ about risks.|be informed|to inform|being informed
c1_subj_passive|It is recommended that the medicine ___ with water.|be taken|to take|being taken
c1_perf_part|___ the marathon, she rested for a week.|Having run|Having ran|To having run
c1_perf_part|___ the test results, the doctor called me.|Having seen|Having see|To having seen
c1_perf_part|___ for years, he finally quit smoking.|Having tried|Having try|To having tried
c1_perf_part|___ the operation, she stayed in hospital for three days.|Having had|Having have|To having had
c1_perf_part|___ my ankle, I couldn't play football.|Having twisted|Having twist|To having twisted
c1_perf_part|___ the course, he became a personal trainer.|Having completed|Having complete|To having completed
c1_perf_part|___ the medicine, I felt much better.|Having taken|Having take|To having taken
c1_perf_part|___ a healthy breakfast, we went for a run.|Having eaten|Having eat|To having eaten
c1_perf_part|___ the risks, she decided against surgery.|Having considered|Having consider|To having considered
c1_perf_part|___ in a hospital for years, she knew the system well.|Having worked|Having work|To having worked
c1_inv_cond|___ about his allergy, the doctor would have chosen another drug.|Had she known|Did she know|Has she known
c1_inv_cond|___ any side effects, stop taking the medicine.|Should you notice|Do you notice|Had you notice
c1_inv_cond|___ a helmet, he wouldn't have been hurt.|Had he worn|Did he wear|Has he worn
c1_inv_cond|___ to the doctor earlier, she would have recovered faster.|Had she gone|Did she go|Has she gone
c1_inv_cond|___, the clinic would lose its best doctor.|Were Dr. Lima to retire|Did Dr. Lima retire|Has Dr. Lima retired
c1_inv_cond|___ the pain return, call us immediately.|Should|Does|Had
c1_inv_cond|___ the instructions, they wouldn't have taken too much.|Had they read|Did they read|Have they read
c1_inv_cond|___ more, he wouldn't have got so weak.|Had he eaten|Did he eat|Has he eaten
c1_inv_cond|___ you feel dizzy, sit down at once.|Should|Do|Had
c1_inv_cond|___ the warning signs, we could have acted sooner.|Had we noticed|Did we notice|Have we noticed
c1_passive_inf|The new hospital is expected ___ next year.|to be opened|to opening|being opened
c1_passive_inf|The patient is likely ___ tomorrow.|to be discharged|to discharging|being discharged
c1_passive_inf|This medicine needs ___ in a cool place.|to be stored|to storing|being stored
c1_passive_inf|The form has ___ by a doctor.|to be signed|to signing|being signed
c1_passive_inf|The results are due ___ on Monday.|to be released|to releasing|being released
c1_passive_inf|The vaccine is supposed ___ once a year.|to be given|to giving|being given
c1_passive_inf|The surgery is unlikely ___ before May.|to be done|to doing|being done
c1_passive_inf|She wants ___ by a specialist.|to be seen|to seeing|being seen
c1_passive_inf|These pills are not ___ with alcohol.|to be taken|to taking|being taken
c1_passive_inf|The new drug is expected ___ next month.|to be approved|to approving|being approved
c1_regret|I ___ so much last night. I feel terrible this morning.|shouldn't have eaten|shouldn't eat|must have eaten
c1_regret|You ___ before running! Now your leg hurts.|should have stretched|should stretch|must have stretched
c1_regret|We ___ the doctor sooner last year. The problem got worse.|should have seen|should see|must have seen
c1_regret|I really regret it: I ___ to stop smoking years ago.|should have tried|should try|must have tried
c1_regret|You ___ those heavy boxes alone yesterday! You've hurt your back.|shouldn't have lifted|shouldn't lift|must have lifted
c1_regret|She ___ the warning signs last month. Now she's in hospital.|shouldn't have ignored|shouldn't ignore|must have ignored
c1_regret|They ___ the vaccine before last winter's trip. They both got ill.|should have had|should have|must have had
c1_regret|I ___ coffee so late last night. I couldn't sleep at all.|shouldn't have drunk|shouldn't drink|must have drunk
c1_regret|You ___ me you were allergic! I gave you peanuts yesterday.|should have told|should tell|must have told
c1_regret|We ___ more water during yesterday's hike. We were dehydrated.|should have brought|should bring|must have brought
c1_part_clause|People ___ in big cities often have more stress.|living|live|lived
c1_part_clause|The medicine ___ by my doctor worked well.|prescribed|prescribes|prescribing
c1_part_clause|Anyone ___ pain should call the nurse.|feeling|feels|felt
c1_part_clause|Food ___ in the sun can make you sick.|left|leave|leaving
c1_part_clause|The man ___ in the waiting room is my father.|sitting|sits|sat
c1_part_clause|Patients ___ before 8 a.m. will be seen first.|arriving|arrive|arrived
c1_part_clause|Vegetables ___ without chemicals are healthier.|grown|grow|growing
c1_part_clause|The nurse ___ the patient is very experienced.|helping|helps|helped
c1_part_clause|Studies ___ last year showed the benefits of walking.|published|publish|publishing
c1_part_clause|The runner, ___ by the heat, stopped to drink.|exhausted|exhausts|exhausting
# ── C2 ──
c2_were_to|Were the virus to spread, hospitals ___ overwhelmed.|would be|will have been|had been
c2_were_to|Were you to exercise every day, you ___ the difference.|would notice|will have noticed|had noticed
c2_were_to|Were sugar to be taxed, people ___ less of it.|would eat|will have eaten|had eaten
c2_were_to|Were the hospital to close, patients ___ to travel far.|would have|will have had|had had
c2_were_to|Were he to stop smoking, his health ___.|would improve|will have improved|had improved
c2_were_to|Were a cure to be found, millions ___ saved.|would be|will have been|had been
c2_were_to|Were the pain to return, you ___ surgery.|might need|will have needed|had needed
c2_were_to|Were doctors to strike, many operations ___ cancelled.|would be|will have been|had been
c2_were_to|Were she to follow the diet, she ___ weight.|would lose|will have lost|had lost
c2_no_sooner|No sooner had I left the hospital ___ I felt ill again.|than|when|then
c2_no_sooner|Hardly had the race started ___ he fell.|when|than|then
c2_no_sooner|Scarcely had she taken the pill ___ she felt better.|when|than|then
c2_no_sooner|No sooner had we arrived at the gym ___ it closed.|than|when|then
c2_no_sooner|Barely had he recovered ___ he got sick again.|when|than|then
c2_no_sooner|No sooner had the doctor arrived ___ the patient woke up.|than|when|then
c2_no_sooner|Hardly had I started running ___ it began to rain.|when|than|then
c2_no_sooner|No sooner had she started the diet ___ she gave up.|than|when|then
c2_however|___ tired you are, try to walk a little every day.|However|Although|Whatever
c2_however|___ the cause, the pain must be treated.|Whatever|However|Although
c2_however|___ healthy you are, you should have check-ups.|However|Whatever|Although
c2_however|___ diet you follow, eat plenty of vegetables.|Whatever|However|Although
c2_however|___ feels sick should stay at home.|Whoever|However|Whatever
c2_however|___ busy you are, make time to exercise.|However|Although|Whatever
c2_however|The diet, ___ popular it may be, has no scientific basis.|however|although|whatever
c2_however|___ hard he trains, he never improves his time.|However|Whatever|Although
c2_however|___ small the symptom, tell your doctor.|However|Whatever|Although
c2_so_inv|So painful ___ that he couldn't walk.|was the injury|the injury was|the injury had
c2_so_inv|So effective ___ that the patient recovered in days.|was the treatment|the treatment was|the treatment had
c2_so_inv|Such ___ that the hospital called extra staff.|was the demand|the demand was|the demand had
c2_so_inv|So quickly ___ that the doctors were amazed.|did she recover|she recovered|she did recover
c2_so_inv|So tired ___ that she slept for twelve hours.|was she|she was|she had
c2_so_inv|Such ___ that the race was cancelled.|was the heat|the heat was|the heat had
c2_so_inv|So little ___ about nutrition that he ate only junk food.|did he know|he knew|he did know
c2_so_inv|So strong ___ that it caused side effects.|was the medicine|the medicine was|the medicine had
c2_so_inv|So hard ___ that he lost 20 kilos.|did he train|he trained|he did train
c2_as_though|He talked about the illness as though he ___ it himself, but he never had.|had had|has had|would have
c2_as_though|She ran as if she ___ for years, though she had only just started.|had trained|has trained|would train
c2_as_though|He acted as though nothing ___, even after the accident.|had happened|has happened|would happen
c2_as_though|She spoke as if she ___ a doctor, but she had no medical training.|were|is|would be|For an unreal PRESENT situation, "as if" takes "were".
c2_as_though|He eats as if he ___ for a week.|hadn't eaten|hasn't eaten|wouldn't eat
c2_as_though|The coach shouted as though we ___ the race, but we had come second.|had lost|have lost|would lose
c2_as_though|She looked as if she ___ a ghost.|had seen|has seen|would see
c2_as_though|He described the treatment as if he ___ it, but it was his colleague's idea.|had invented|has invented|would invent
c2_fused|___ I need is a good night's sleep.|What|Which|That
c2_fused|This is exactly ___ the doctor recommended.|what|which|that
c2_fused|The results were nothing like ___ we had feared.|what|which it|that
c2_fused|___ worries me is the pain in my chest.|What|Which|That
c2_fused|I can't remember ___ the doctor told me.|what|which|that
c2_fused|___ you need is more rest.|What|Which|That
c2_fused|The diet was not ___ I had expected.|what|which|that
c2_fused|She explained ___ had caused the infection.|what|which|that
c2_fused|We did ___ the nurse said.|what|which|that
c2_correl|It was not so much the pain ___ the fear that kept him awake.|as|than|but
c2_correl|Not only did he lose weight, ___ he also felt happier.|but|as|than
c2_correl|Neither the medicine ___ the rest helped.|nor|or|as
c2_correl|I'd rather walk ___ take the bus.|than|as|but
c2_correl|Whether you feel ill ___ not, get a check-up every year.|or|nor|as
c2_correl|The problem is not so much the diet ___ the lack of sleep.|as|than|but
c2_correl|Both exercise ___ sleep are essential.|and|nor|or
c2_correl|She is not so much a coach ___ a friend.|as|than|but
c2_correl|Not so much the cost ___ the waiting time put patients off.|as|than|but rather than
c2_but_for|___ for the quick response, he would have died.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for my knee, I would still run every day.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the vaccine, millions would have been infected.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for my doctor, I wouldn't know about this treatment.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the seatbelt, she would have been badly injured.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for the stress, my job would be perfect.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the helmet, he would have hurt his head.|Had it not been|If it would not have been|Were it not have been
c2_but_for|___ for the cost, I would join that gym.|Were it not|If it would not be|Had it not be
c2_the_more|The more you exercise, ___.|the fitter you become|the fitter become you|fitter you become
c2_the_more|The earlier you go to bed, ___.|the better you sleep|the better sleep you|better you sleep
c2_the_more|The more sugar you eat, ___.|the more weight you gain|the more weight gain you|more weight you gain
c2_the_more|The older we get, ___.|the more careful we must be|the more careful must we be|more careful we must be
c2_the_more|The longer you wait, ___.|the worse the pain gets|the worse gets the pain|worse the pain gets
c2_the_more|The more water you drink, ___.|the better you feel|the better feel you|better you feel
c2_the_more|The less you smoke, ___.|the healthier your lungs will be|the healthier will be lungs|healthier your lungs will be
c2_the_more|The more stressed I am, ___.|the less I sleep|the less sleep I|less I sleep
c2_the_more|The sooner you start, ___.|the faster you will recover|the faster will you recover|faster you will recover
c2_agree|She is one of those doctors who ___ to their patients.|listen|listens|is listening|"Who" refers to "doctors" (plural), not to "one", so the verb is plural.
c2_agree|Diabetes ___ a serious disease.|is|are|have been|"Diabetes" ends in -s but is singular.
c2_agree|The number of patients ___ increased.|has|have|are having|The subject is "the number", which is singular.
c2_agree|A number of studies ___ shown the benefits of sleep.|have|has|is|"A number of" means "several", so the verb is plural.
c2_agree|Neither the doctor nor the nurses ___ the answer.|know|knows|is knowing|With "neither ... nor", the verb agrees with the nearer subject ("the nurses", plural).
c2_agree|Each of the patients ___ a private room.|has|have|are having|"Each" is singular, so the verb is singular.
c2_agree|The news about the vaccine ___ encouraging.|is|are|have been|"News" is uncountable and takes a singular verb.
c2_agree|Eight hours of sleep ___ ideal for most adults.|is|are|have been|A period of time seen as one amount takes a singular verb.
c2_agree|Measles ___ very contagious.|is|are|have been|"Measles" ends in -s but is singular.
c2_agree|Not only the patient but also his parents ___ worried.|were|was|is|With "not only ... but also", the verb agrees with the nearer subject ("his parents", plural).
c2_high_time|It's high time you ___ smoking.|stopped|stop|will stop
c2_high_time|It's time we ___ healthier.|ate|eat|will eat
c2_high_time|It's about time he ___ a doctor.|saw|sees|will see
c2_high_time|It's high time schools ___ more sport.|offered|offer|will offer
c2_high_time|It's time we ___ to bed.|went|go|will go
c2_high_time|It's about time she ___ a break.|took|takes|will take
c2_high_time|It's high time the government ___ fast food advertising.|limited|limits|will limit
c2_high_time|It's time you ___ care of yourself.|took|take|will take
c2_absolute|The operation ___ over, she was taken to her room.|being|was|been
c2_absolute|Weather ___, the race will start at nine.|permitting|permits|permitted
c2_absolute|The treatment ___, he went home.|finished|was finished|finishing
c2_absolute|His leg ___ broken, he couldn't play.|being|was|been
c2_absolute|All things ___, the surgery was a success.|considered|consider|considering
c2_absolute|Time ___, we'll do some stretching too.|permitting|permits|permitted
c2_absolute|The pain ___ gone, she slept well.|having|had|have
c2_absolute|The tests ___, the doctor gave the diagnosis.|done|were done|doing
c2_absolute|Other things ___ equal, a walk is better than nothing.|being|are|been
# ── extras ──
a1_wh|___ is the hospital? — Next to the park.|Where|When|Who
b2_wish|I wish I ___ run as fast as my brother.|could|will|can
b2_gerund|Would you mind ___ the window? I need some fresh air.|opening|to open|open
b2_past_perf|By the time I got to the pharmacy, it ___.|had closed|has closed|closes
`;

const reading = `
R1|Sign at a clinic: "Please switch off your mobile phone in the waiting room." What should you do?|Turn off your phone.|Talk quietly on the phone.|Leave your phone at home.|The sign asks people to switch off their phones.|Using the phone is not allowed.|You don't have to leave it at home.
R1|Medicine label: "Take one tablet three times a day after meals." When should you take the tablet?|After eating|Before eating|At night only|"After meals" means after eating.|The label says the opposite.|Three times a day, not only at night.
R1|Gym notice: "Open 24 hours, Monday to Friday. Weekends: 8 a.m.–8 p.m." Can you go at 10 p.m. on Saturday?|No|Yes|Only with a trainer|On weekends it closes at 8 p.m.|10 p.m. is after closing on Saturday.|Trainers are not mentioned.
R1|Pharmacy sign: "Closed for lunch 1–2 p.m." Can you buy medicine at 1:30?|No, it's closed.|Yes|Only with a prescription|1:30 is during the lunch closure.|The pharmacy is closed then.|Prescriptions don't change the opening time.
R1|Hospital sign: "Visiting hours: 3–8 p.m. Maximum two visitors per patient." How many people can visit a patient at the same time?|Two|Three|As many as they want|The sign says "maximum two visitors".|Three is more than the maximum.|There is a limit.
R1|Label: "Keep out of reach of children." What does this mean?|Children must not be able to get it.|Children should take it.|Only children can use it.|"Out of reach" means where children cannot get it.|It means the opposite.|It means the opposite.
R1|Notice at a pool: "Shower before swimming." When should you shower?|Before you swim|After you swim|Only on Mondays|The notice says to shower "before swimming".|After swimming is not mentioned.|Days are not mentioned.
R1|Running club ad: "Every Sunday at 7 a.m. All levels welcome. Free!" Who can join?|Anyone, of any level|Only fast runners|Only paying members|"All levels welcome" means anyone can join.|Beginners are welcome too.|It is free.
R1|Message from a dentist: "Your appointment is on Tuesday at 9:15. Please arrive 10 minutes early." What time should you arrive?|9:05|9:15|9:25|10 minutes before 9:15 is 9:05.|9:15 is the appointment, but you should come earlier.|That would be late.
R1|Sign: "Drink water. Stay cool. Heat warning today." Why is there a warning?|It's very hot today.|The water is dirty.|It's very cold.|"Heat warning" means it's very hot.|The sign tells you to drink water.|"Heat" means hot.
R2|Email from a clinic: "Your blood test is on Monday at 8 a.m. Please don't eat anything after midnight." What must you do?|Not eat after midnight before the test|Eat a big breakfast before the test|Bring food to the clinic|The email says not to eat after midnight.|Eating is not allowed before the test.|Bringing food is not mentioned.
R2|Message from a gym: "From next week, you'll need to book classes online. Places are limited to 15 per class." What changes?|Classes must be booked online.|Classes will be free.|Classes will have no limit.|"You'll need to book classes online" is the change.|Price is not mentioned.|Places are "limited to 15".
R2|Email from a doctor: "Your test results are normal. No further action is needed, but come back if the symptoms continue." What should the patient do?|Return only if the symptoms continue.|Take more tests immediately.|Start a new treatment.|The doctor says no action is needed unless symptoms continue.|"No further action is needed."|No treatment is mentioned.
R2|Note from a friend: "I can't come running tomorrow; I've hurt my ankle. Let's go next week instead." Why can't the friend go running?|She hurt her ankle.|She is busy.|She doesn't like running.|"I've hurt my ankle" is the reason.|Being busy is not mentioned.|She suggests going next week.
R2|Message from a pharmacy: "Your prescription is ready. Please collect it within 7 days or it will be returned." What happens after 7 days?|The prescription will be returned.|It will be sent to your home.|It will cost more.|The message says "it will be returned".|Home delivery is not mentioned.|Price is not mentioned.
R2|Email from a yoga teacher: "Tonight's class is cancelled because I'm ill. It will be replaced by an extra class on Saturday." What will happen?|There will be a class on Saturday instead.|Tonight's class will be online.|There are no more classes.|An extra class on Saturday replaces tonight's.|Online classes are not mentioned.|There will be a replacement class.
R2|Message from a hospital: "Visitors with a cold or flu should not visit patients." Who should stay away?|People who are ill with a cold or flu|Children|Everybody|The message asks ill visitors not to visit.|Children are not mentioned.|Only visitors with a cold or flu.
R2|Email from a nutritionist: "Try to eat fish twice a week and cut down on red meat." What does the nutritionist recommend?|Eat more fish and less red meat.|Stop eating fish.|Eat only red meat.|"Fish twice a week" and "cut down on red meat" (eat less).|The opposite is recommended.|"Cut down on" means eat less of it.
R2|Message: "The free health check at the community centre is for people over 50. Bring your ID." Who can get the free check?|People over 50|Everyone|Only children|The health check is "for people over 50".|There is an age limit.|Children are not mentioned.
R2|Email: "Your appointment has been moved from Thursday to Friday at the same time. If this is not convenient, please call us." What should you do if Friday is a problem?|Call the clinic.|Go on Thursday anyway.|Do nothing.|"If this is not convenient, please call us."|The appointment is no longer on Thursday.|You should call if there's a problem.
R3|"I stopped going to the gym. It wasn't the cost; it was the long journey to get there." Why did the writer stop?|The gym was too far away.|It was too expensive.|The gym closed.|"It was the long journey" gives the reason.|"It wasn't the cost."|Closing is not mentioned.
R3|"My headaches disappeared when I started drinking more water. The doctor said I had been dehydrated." What caused the headaches?|Not drinking enough water|Too much coffee|Lack of sleep|Being "dehydrated" means not having enough water.|Coffee is not mentioned.|Sleep is not mentioned.
R3|"He finished the marathon in good time. He hadn't trained much, but he had run many races before." How was he able to finish well?|He had a lot of race experience.|He trained a lot.|The race was short.|"But he had run many races before" explains it.|He "hadn't trained much".|A marathon is long.
R3|"The clinic has long waiting lists. It has enough equipment, but there are not enough doctors." Why are the waiting lists long?|There are not enough doctors.|There is not enough equipment.|The clinic is too small.|"Not enough doctors" is the cause.|It "has enough equipment".|Size is not mentioned.
R3|"Sarah lost weight last year. She didn't go on a diet; she started cycling to work." How did Sarah lose weight?|By cycling to work|By going on a diet|By taking pills|"She started cycling to work" explains it.|"She didn't go on a diet."|Pills are not mentioned.
R3|"Many people in the town got sick. The food was fine, but the water supply had been contaminated." What made people sick?|Contaminated water|Bad food|A virus from abroad|The water supply "had been contaminated".|"The food was fine."|A virus from abroad is not mentioned.
R3|"I sleep badly when I use my phone in bed. The light from the screen keeps my brain awake." Why does the writer sleep badly?|The screen light keeps the brain awake.|The bed is uncomfortable.|The room is noisy.|"The light from the screen keeps my brain awake."|The bed is not mentioned.|Noise is not mentioned.
R3|"The football player missed the season, not because of an injury, but because of a heart problem found in a routine check." Why did he miss the season?|A heart problem was found.|He was injured.|He changed clubs.|"But because of a heart problem" gives the reason.|"Not because of an injury."|Changing clubs is not mentioned.
R3|"Fewer people smoke now. Cigarettes are not cheaper, but taxes are higher and smoking is banned in most public places." Which is one reason fewer people smoke?|Smoking is banned in many places.|Cigarettes are cheaper.|Cigarettes taste worse.|The ban is one of the reasons given.|The text says cigarettes are not cheaper.|Taste is not mentioned.
R3|"My knee pain got better after I changed my running shoes. My old ones were completely worn out." What helped the knee pain?|New running shoes|Running more|A knee operation|Changing the worn-out shoes helped.|Running more is not mentioned.|An operation is not mentioned.
R4|The doctor said, "You're as fit as a fiddle." What does she mean?|You are very healthy.|You should play music.|You are ill.|"Fit as a fiddle" means in very good health.|The idiom is not about music.|It means the opposite.
R4|A friend said, "I'm feeling a bit under the weather." What does he mean?|He feels slightly ill.|He is outside in the rain.|He feels great.|"Under the weather" means slightly ill.|The idiom is not about the weather.|It means the opposite.
R4|The trainer said, "No pain, no gain." What does he mean?|You need to work hard to improve.|You should stop if it hurts.|Exercise is easy.|The saying means effort is necessary for results.|The saying encourages effort, not stopping.|It suggests exercise is hard.
R4|A colleague said, "I'm running on empty today." What does she mean?|She is very tired.|She is going for a run.|She just ate a big meal.|"Running on empty" means having no energy left.|The idiom is not about running.|It means the opposite.
R4|The nurse said, "You'll be back on your feet in no time." What does she mean?|You will recover quickly.|You need to stand up now.|You will never walk again.|"Back on your feet" means recovered, and "in no time" means soon.|It is not literal.|It means the opposite.
R4|The doctor said, "Let's not jump to conclusions until we see the results." What does he mean?|Wait for the results before deciding.|The patient is seriously ill.|The patient should exercise more.|"Jump to conclusions" means decide too quickly.|He wants to wait before deciding anything.|Exercise is not mentioned.
R4|A friend said, "I've been burning the candle at both ends." What does she mean?|She has been working too much and not resting.|She likes candles.|She has been sleeping a lot.|The idiom means getting too little rest by doing too much.|The idiom is not literal.|It means the opposite.
R4|A runner said, "I hit the wall at kilometre 30." What does he mean?|He suddenly had no energy left.|He crashed into a wall.|He ran his fastest kilometre.|"Hit the wall" means suddenly becoming exhausted.|It is not literal.|It means the opposite.
R4|The doctor said, "An apple a day keeps the doctor away." What does she mean?|Healthy eating helps you stay well.|You must eat only apples.|Doctors don't like apples.|The saying means good habits prevent illness.|It is a general saying, not a strict rule.|The saying is not literal.
R4|A colleague said, "I need to take it easy this week." What does he mean?|He needs to relax and not do too much.|He needs to work harder.|He wants an easy exam.|"Take it easy" means relax.|It means the opposite.|Exams are not mentioned.
R5|"Although the new diet promises quick results, most people who follow it regain the weight within a year." What does the writer suggest?|The diet's results don't usually last.|The diet works permanently.|People never lose weight on it.|Regaining weight within a year shows results don't last.|The writer suggests the opposite.|The diet "promises quick results", so people do lose weight first.
R5|"The supplement company funded the study that found its product effective." What does the writer imply?|The results might not be completely reliable.|The study is definitely accurate.|The product doesn't exist.|When the company pays for its own study, the results may be biased.|The writer suggests doubt.|The product exists.
R5|"Officially, the hospital has no waiting list for surgery; in practice, patients wait months for the first consultation." What does the writer suggest?|The long wait is just moved to an earlier stage.|Patients never wait.|Surgery is always immediate.|"In practice" contrasts with "officially": the wait happens before surgery.|Patients wait months.|The text suggests long waits.
R5|"Gym memberships rise every January, as do the number of unused memberships by March." What can be inferred?|Many people stop going after a few weeks.|Most people go to the gym all year.|Gyms close in March.|More unused memberships by March means people stop going.|The text suggests the opposite.|Closing is not mentioned.
R5|"Had the symptoms been taken seriously, the disease could have been treated at an earlier stage." What can be inferred?|The symptoms were ignored at first.|The symptoms were taken seriously.|The disease was treated early.|The third conditional shows the opposite of reality: symptoms were NOT taken seriously.|The conditional implies they were ignored.|It implies treatment came late.
R5|"Fitness trackers count every step, yet studies suggest they rarely change how much people actually move." What is implied?|Measuring activity doesn't necessarily increase it.|Fitness trackers make everyone more active.|Fitness trackers don't count steps.|"Yet" contrasts counting steps with little change in behaviour.|Studies suggest the opposite.|They "count every step".
R5|"The government praised the rise in life expectancy while cutting the budget for elderly care." What does the writer suggest?|The government's actions contradict its praise.|The government increased care for the elderly.|Life expectancy has fallen.|Praising longer lives while cutting care is contradictory.|The budget was cut.|Life expectancy rose.
R5|"Few patients ask about side effects, which is precisely why doctors should mention them without being asked." What is the writer's view?|Doctors should give this information proactively.|Patients always ask about side effects.|Side effects are not important.|"Precisely why ... without being asked" shows doctors should take the initiative.|"Few patients ask."|The writer thinks they are important.
R5|"The 'natural' remedy sells well, despite there being no evidence that it works any better than a sugar pill." What does the writer imply?|People buy it even though it may not work.|It is scientifically proven to work.|Sugar pills are dangerous.|No evidence of effectiveness, yet it sells well.|There is "no evidence" it works.|The comparison is about effectiveness, not danger.
R5|"Working from home was expected to reduce stress; for many, however, the line between work and rest simply disappeared." What can be inferred?|Working from home increased stress for some people.|Everyone became less stressed.|People stopped working.|When work and rest are not separated, stress can increase.|"For many, however" shows a different result.|People were still working.
`;

export const SAUDE: ThemeBank = {
  id: 'saude',
  title: 'Saúde e bem-estar',
  subtitle: 'Médico, exercícios, alimentação e sono',
  icon: 'fitness-outline',
  grammar,
  reading,
};
