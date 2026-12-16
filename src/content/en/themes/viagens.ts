/**
 * Tema: Viagens e turismo. Formato das linhas: ver themes/trabalho.ts.
 */
import type { ThemeBank } from '../../types';

const grammar = `
# ── A1 ──
a1_be|I ___ on holiday this week.|am|is|are
a1_be|The hotel ___ near the beach.|is|am|are
a1_be|Our rooms ___ on the fifth floor.|are|is|am
a1_be|We ___ tourists from Brazil.|are|is|am
a1_be|The museum ___ closed on Mondays.|is|are|am
a1_be|You ___ in seat 14C.|are|is|am
a1_be|My suitcase ___ very heavy.|is|are|am
a1_be|The tickets ___ in my bag.|are|is|am
a1_be|I ___ very excited about the trip.|am|is|are
a1_ps3|The bus ___ every twenty minutes.|leaves|leave|leaving
a1_ps3|The guide ___ English and French.|speaks|speak|speaking
a1_ps3|The hotel ___ breakfast from 7 to 10.|serves|serve|serving
a1_ps3|My sister ___ to Europe every summer.|travels|travel|travelling
a1_ps3|The flight ___ at 9:45.|arrives|arrive|arriving
a1_ps3|This room ___ a sea view.|has|have|having|"Have" is irregular: with he/she/it it becomes "has".
a1_ps3|The tour ___ at the main square.|starts|start|starting
a1_ps3|The ferry ___ to the island twice a day.|goes|go|going
a1_ps3|The receptionist ___ the keys at check-in.|gives|give|giving
a1_neg|The hotel ___ have a pool.|doesn't|don't|isn't
a1_neg|We ___ need a visa for this country.|don't|doesn't|aren't
a1_neg|The museum ___ open today.|isn't|doesn't|don't
a1_neg|I ___ like long flights.|don't|doesn't|not
a1_neg|The bus ___ stop here on Sundays.|doesn't|don't|isn't
a1_neg|The beaches ___ crowded in May.|aren't|don't|doesn't
a1_neg|My parents ___ speak English.|don't|doesn't|aren't
a1_neg|This train ___ go to the airport.|doesn't|don't|isn't
a1_do|___ you have a reservation?|Do|Does|Are
a1_do|___ the hotel have Wi-Fi?|Does|Do|Is
a1_do|___ the beach far from here?|Is|Does|Do
a1_do|___ the shops open on Sundays?|Are|Do|Does
a1_do|___ this bus go to the centre?|Does|Do|Is
a1_do|___ you need a taxi?|Do|Does|Are
a1_do|___ breakfast included?|Is|Does|Do
a1_do|___ your friends like camping?|Do|Does|Are
a1_article|I'd like ___ single room, please.|a|an|many
a1_article|We need ___ umbrella; it's raining.|an|a|many
a1_article|There is ___ airport near the city.|an|a|some
a1_article|She bought ___ map of the city.|a|an|many
a1_article|Our flight is ___ hour late.|an|a|many
a1_article|Can I have ___ window seat?|a|an|some
a1_article|We stayed in ___ old castle.|an|a|many
a1_article|He is ___ tour guide in Rome.|a|an|some
a1_prep_time|Our flight leaves ___ 6:30 a.m.|at|on|in
a1_prep_time|We arrive in Paris ___ Friday.|on|at|in
a1_prep_time|The city is beautiful ___ spring.|in|on|at
a1_prep_time|Check-out is ___ noon.|at|in|on
a1_prep_time|We always travel ___ August.|in|on|at
a1_prep_time|The festival is ___ 24 June.|on|in|at
a1_prep_time|The old town is very quiet ___ the evening.|in|at|on
a1_prep_time|The museum is free ___ Sundays.|on|at|in
a1_possessive|Here is ___ passport, sir.|my|mine|me
a1_possessive|Excuse me, is this suitcase ___?|yours|your|you
a1_possessive|The blue backpack is ___. She bought it in Peru.|hers|her|she
a1_possessive|Can you take a photo of ___, please?|us|our|ours
a1_possessive|The children are with ___ grandparents.|their|theirs|them
a1_possessive|Please give ___ your boarding pass.|me|my|mine
a1_possessive|Carlos lost ___ ticket.|his|him|he
a1_possessive|The hotel is famous for ___ restaurant.|its|it's|them
a1_there|There ___ a bank near the hotel.|is|are|am
a1_there|There ___ three beds in the room.|are|is|am
a1_there|There ___ a lot of traffic in the city centre.|is|are|be
a1_there|There ___ many museums in London.|are|is|am
a1_there|___ there a bus to the airport?|Is|Are|Am
a1_there|There ___ two restaurants in the hotel.|are|is|be
a1_there|___ there any free rooms tonight?|Are|Is|Am
a1_there|There ___ a beautiful view from the hill.|is|are|am
a1_this|___ is my first trip abroad.|This|These|Those
a1_this|Look at ___ mountains over there!|those|that|this
a1_this|Are ___ seats here free?|these|this|that
a1_this|How much is ___ hat?|this|these|those
a1_this|___ hotel over there is very expensive.|That|Those|These
a1_this|___ postcards here are for my friends.|These|This|That
a1_this|Who are ___ people over there?|those|that|this
a1_this|I love ___ city. I want to stay longer.|this|these|those
a1_can|I ___ a little Spanish.|can speak|can speaks|can to speak
a1_can|You ___ the museum for free on Sundays.|can visit|can visits|can to visit
a1_can|We ___ the sea from our window.|can see|can sees|can seeing
a1_can|She ___ very well.|can swim|can swims|can to swim
a1_can|Tourists ___ bikes at the hotel.|can rent|can rents|can to rent
a1_can|You ___ by credit card.|can pay|can pays|can paying
a1_can|He ___ the way to the station.|can show you|can shows you|can to show you
a1_can|We ___ the bus to the beach.|can take|can takes|can to take
a1_plural|We visited three ___.|countries|country|countrys
a1_plural|I have two ___.|suitcases|suitcase|suitcasees
a1_plural|The hotel has fifty ___.|rooms|room|roomes
a1_plural|We need two ___ for the train.|tickets|ticket|tickettes
a1_plural|We stayed there for five ___.|nights|night|nightes
a1_plural|There are many ___ on the beach.|families|family|familys
a1_plural|I bought three ___ in the market.|watches|watch|watchs
a1_plural|The museum has two ___ for visitors.|buses|bus|bus's
a1_wh|___ is the train station? — Next to the park.|Where|When|Who
a1_wh|___ does the tour start? — At 10 a.m.|What time|Where|Who
a1_wh|___ is a ticket to the castle? — Twelve euros.|How much|How many|Where
a1_wh|___ nights are you staying? — Four.|How many|How much|How old
a1_wh|___ do you get to the airport? — By taxi.|How|What|Who
a1_wh|___ is your guide? — The woman in the red jacket.|Who|What|Where
a1_wh|___ are you here? — For a conference.|Why|Where|When
a1_wh|___ is your flight? — On Tuesday.|When|Where|Who
a1_wh|___ is the name of your hotel? — The Ocean View.|What|Who|Where
# ── A2 ──
a2_pc|Look! The plane ___ off.|is taking|takes|taking
a2_pc|We can't talk now; we ___ through security.|are going|go|going
a2_pc|Listen! The guide ___ about the history of the castle.|is talking|talks|talking
a2_pc|Right now, my parents ___ in a hotel in Lisbon.|are staying|stay|staying
a2_pc|At the moment, it ___ in London.|is raining|rains|raining
a2_pc|Be quiet! The pilot ___ an announcement.|is making|makes|making
a2_pc|Look at those people! They ___ in the sea in winter.|are swimming|swim|swimming
a2_pc|Hurry! The train ___ the platform.|is leaving|leaves|leaving
a2_pc|I ___ for the bus right now; I'll call you later.|am waiting|wait|waiting
a2_past|We ___ to Chile last year.|went|go|have gone
a2_past|I ___ my passport two weeks ago.|renewed|renew|have renewed
a2_past|They ___ in a lovely hotel last summer.|stayed|stay|have stayed
a2_past|She ___ Machu Picchu in 2021.|visited|visits|has visited
a2_past|Our plane ___ late yesterday.|landed|lands|has landed
a2_past|We ___ the tickets online last night.|bought|buy|have bought
a2_past|I ___ a great fish restaurant on Tuesday.|found|find|have found
a2_past|They ___ home three days ago.|came|come|have come
a2_did|Did you ___ the castle?|visit|visited|visiting
a2_did|We didn't ___ the train.|catch|caught|catching
a2_did|Did she ___ her passport?|bring|brought|bringing
a2_did|I didn't ___ any souvenirs.|buy|bought|buying
a2_did|Did they ___ a good time?|have|had|having
a2_did|He didn't ___ the hotel staff.|tip|tipped|tipping
a2_did|Where did you ___ last night?|go|went|going
a2_did|Did the guide ___ the tickets?|check|checked|checking
a2_comp|The train is ___ than the plane.|cheaper|cheapest|more cheaper
a2_comp|This hotel is ___ than the one we stayed in last year.|nicer|nicest|more nicer
a2_comp|Rome is ___ than Florence.|bigger|biggest|more bigger
a2_comp|The beach is ___ in July than in May.|more crowded|most crowded|crowdeder
a2_comp|Travelling by car is ___ than travelling by bus.|more comfortable|most comfortable|comfortabler
a2_comp|The weather today is ___ than yesterday.|better|best|gooder
a2_comp|This route is ___ than the coast road.|shorter|shortest|more shorter
a2_comp|The north of the island is ___ than the south.|hotter|hottest|more hotter
a2_comp|My suitcase is ___ than yours.|heavier|heaviest|more heavier
a2_super|This is the ___ beach in Brazil.|most beautiful|more beautiful|beautifulest
a2_super|It was the ___ trip of my life.|best|better|goodest
a2_super|Paris is the ___ city I have ever visited.|most expensive|more expensive|expensivest
a2_super|August is the ___ month to visit the city.|hottest|hotter|most hot
a2_super|That was the ___ flight I have ever taken.|worst|worse|baddest
a2_super|This is the ___ hotel in town.|cheapest|cheaper|most cheap
a2_super|Everest is the ___ mountain in the world.|highest|higher|most high
a2_super|The Nile is one of the ___ rivers in the world.|longest|longer|most long
a2_modal|You ___ show your passport at the border. It's the law.|must|might|would
a2_modal|You ___ take photos in the museum. It's forbidden.|mustn't|don't have to|might
a2_modal|It's very hot. You ___ wear a hat.|should|mustn't|can't
a2_modal|I'm not sure, but we ___ visit the islands next year.|might|must|mustn't
a2_modal|___ you tell me the way to the station, please?|Could|Must|Mustn't
a2_modal|Passengers ___ fasten their seatbelts during take-off. It's a rule.|must|might|would
a2_modal|Take an umbrella. It ___ rain later, but I'm not sure.|might|must|mustn't
a2_modal|You ___ swim here. There are sharks!|mustn't|don't have to|might
a2_going_to|We ___ Japan next spring.|are going to visit|are going visit|going to visit
a2_going_to|I ___ a car at the airport.|am going to rent|am going rent|going to rent
a2_going_to|She ___ in a hostel.|is going to stay|is going stay|going to stay
a2_going_to|They ___ the night train.|are going to take|are going take|going to take
a2_going_to|He ___ the hotel tonight.|is going to call|is going call|going to call
a2_going_to|I ___ my suitcase this evening.|am going to pack|am going pack|going to pack
a2_going_to|We ___ a boat trip tomorrow.|are going to do|are going do|going to do
a2_going_to|My brother ___ around South America.|is going to travel|is going travel|going to travel
a2_pastcont|When we arrived at the hotel, it ___.|was raining|is raining|were raining
a2_pastcont|I ___ on the beach when I lost my ring.|was walking|am walking|were walking
a2_pastcont|They ___ dinner when the lights went out.|were having|are having|was having
a2_pastcont|She ___ in Italy when she met her husband.|was living|is living|were living
a2_pastcont|We ___ for the train when it started to snow.|were waiting|are waiting|was waiting
a2_pastcont|At midnight, the tourists ___ in the main square.|were dancing|are dancing|was dancing
a2_pastcont|He ___ photos when someone stole his bag.|was taking|is taking|were taking
a2_pastcont|At 8 a.m. yesterday, I ___ to the airport.|was driving|am driving|were driving
a2_interrupt|While we were sightseeing, it ___ to rain.|started|starts|has started
a2_interrupt|I was sleeping on the plane when the pilot ___.|spoke|speaks|has spoken
a2_interrupt|While they were swimming, a big wave ___ them.|hit|hits|has hit
a2_interrupt|She was checking in when she ___ her friend.|saw|sees|has seen
a2_interrupt|We were having lunch when the guide ___.|arrived|arrives|has arrived
a2_interrupt|While I was walking in the park, I ___ my wallet.|found|find|have found
a2_interrupt|They were driving to the hotel when the car ___ down.|broke|breaks|has broken
a2_interrupt|While he was taking a photo, he ___ into the water.|fell|falls|has fallen
a2_quant|How ___ luggage do you have?|much|many|a few
a2_quant|How ___ suitcases are you taking?|many|much|a little
a2_quant|There aren't ___ hotels in this village.|any|much|a little
a2_quant|I need ___ information about the tours.|some|any|many
a2_quant|We only have ___ days in New York.|a few|a little|much
a2_quant|Is there ___ space for my bag?|any|many|a few
a2_quant|We don't have ___ time before the flight.|much|many|a few
a2_quant|Can I have ___ ice in my drink?|some|many|a few
a2_quant|There are ___ tourists here in winter; it's very quiet.|few|little|much
a2_quant|He speaks ___ Spanish, enough to order food.|a little|a few|many
a2_adv|Please drive ___; the road is dangerous.|slowly|slow|slowness
a2_adv|The tour guide spoke very ___.|clearly|clear|clarity
a2_adv|We arrived ___ at the hotel.|safely|safe|safety
a2_adv|The staff treated us very ___.|kindly|kind|kindness
a2_adv|The children waited ___ for the boat.|patiently|patient|patience
a2_adv|She packed her suitcase very ___.|quickly|quick|quickness
a2_adv|He speaks French ___.|perfectly|perfect|perfection
a2_adv|The receptionist answered all our questions ___.|politely|polite|politeness
a2_to_inf|I want ___ Egypt one day.|to visit|visit|visiting
a2_to_inf|We decided ___ the train.|to take|take|taking
a2_to_inf|She hopes ___ to Australia next year.|to go|go|going
a2_to_inf|They plan ___ two weeks in Mexico.|to spend|spend|spending
a2_to_inf|Would you like ___ a tour of the city?|to take|take|taking
a2_to_inf|I need ___ a hotel for Friday.|to book|book|booking
a2_to_inf|He learned ___ in the sea last summer.|to surf|surf|surfing
a2_to_inf|We agreed ___ at the station at nine.|to meet|meet|meeting
# ── B1 ──
b1_since_for|I've been in Lisbon ___ Monday.|since|for|during
b1_since_for|We've been travelling ___ three weeks.|for|since|during
b1_since_for|She hasn't seen the sea ___ she was a child.|since|for|during
b1_since_for|The museum has been closed ___ two months.|for|since|ago
b1_since_for|They have lived in Spain ___ 2018.|since|for|ago
b1_since_for|I've wanted to visit Peru ___ years.|for|since|ago
b1_since_for|The flight has been delayed ___ six o'clock.|since|for|during
b1_since_for|We've known our tour guide ___ a long time.|for|since|ago
b1_pp|I ___ my bags yet.|haven't packed|don't pack|didn't packed
b1_pp|We ___ to Asia twice so far.|have been|go|did been
b1_pp|She ___ to twenty countries so far.|has been|is|did been
b1_pp|We ___ the hotel yet.|haven't booked|don't book|didn't booked
b1_pp|They ___ the Eiffel Tower already.|have seen|see|did saw
b1_pp|He ___ his passport. He can't find it anywhere.|has lost|loses|did lost
b1_pp|I ___ the local food yet.|haven't tried|don't try|didn't tried
b1_pp|We ___ three museums so far this week.|have visited|visit|did visited
b1_pp|I ___ to New York twice, and I'd love to go again.|have been|am|did been
b1_pp|The guide ___ us the old town already.|has shown|shows|did showed
b1_first_cond|If it rains tomorrow, we ___ in the hotel.|will stay|would stayed|had stayed
b1_first_cond|If you take the early train, you ___ there by noon.|will get|would got|had got
b1_first_cond|If we book now, we ___ a discount.|will get|would got|had got
b1_first_cond|If you don't hurry, you ___ your flight.|will miss|would missed|had missed
b1_first_cond|If the weather is good, we ___ to the beach.|will go|would went|had gone
b1_first_cond|If she loses her passport, she ___ to the embassy.|will go|would went|had gone
b1_first_cond|If they arrive late, the hotel ___ their room.|will cancel|would cancelled|had cancelled
b1_first_cond|If you visit Rio, you ___ the views.|will love|would loved|had loved
b1_first_if|If the flight ___ late, we will miss the connection.|is|will be|was
b1_first_if|We will rent a car if the bus ___ too expensive.|is|will be|was
b1_first_if|If you ___ the museum on Sunday, it will be free.|visit|will visit|visited
b1_first_if|If it ___ sunny tomorrow, we'll go hiking.|is|will be|was
b1_first_if|I'll send you a postcard if I ___ time.|have|will have|had
b1_first_if|If they ___ the last bus, they'll take a taxi.|miss|will miss|missed
b1_first_if|If the hotel ___ full, we'll try the hostel.|is|will be|was
b1_first_if|You won't get a seat unless you ___ early.|arrive|will arrive|arrived
b1_passive_pres|Breakfast ___ from 7 to 10 a.m.|is served|serves|is serving
b1_passive_pres|English ___ in many hotels here.|is spoken|speaks|is speaking
b1_passive_pres|The rooms ___ every morning.|are cleaned|clean|are cleaning
b1_passive_pres|Passports ___ at the border.|are checked|check|are checking
b1_passive_pres|The museum ___ by thousands of people every day.|is visited|visits|is visiting
b1_passive_pres|Tickets ___ at the entrance.|are sold|sell|are selling
b1_passive_pres|Guests ___ to leave their rooms by noon.|are asked|ask|are asking
b1_passive_pres|The castle ___ in the evening.|is lit up|lights up|is lighting up
b1_passive_past|The cathedral ___ in the 13th century.|was built|built|was building
b1_passive_past|Our flight ___ because of the storm.|was cancelled|cancelled|was cancelling
b1_passive_past|My bag ___ at the airport.|was stolen|stole|was stealing
b1_passive_past|The tourists ___ to the hotel by bus.|were taken|took|were taking
b1_passive_past|The bridge ___ in 1937.|was opened|opened|was opening
b1_passive_past|We ___ a free upgrade at check-in.|were given|gave|were giving
b1_passive_past|The old town ___ by an earthquake in 1755.|was destroyed|destroyed|was destroying
b1_passive_past|The photos ___ by a professional photographer.|were taken|took|were taking
b1_relative|The woman ___ runs the hotel is very kind.|who|which|whose
b1_relative|This is the beach ___ we met.|where|which|who
b1_relative|The tour ___ we booked was cancelled.|which|who|whose
b1_relative|I met a man ___ son is a pilot.|whose|who|which
b1_relative|Do you remember the summer ___ we went to Bahia?|when|which|who
b1_relative|The guide ___ showed us the city was from Argentina.|who|which|whose
b1_relative|The restaurant ___ we had dinner was excellent.|where|which|who
b1_relative|The hotel ___ we stayed in had a great pool.|which|who|where
b1_relative|The family ___ house we rented was very helpful.|whose|who|which
b1_second_cond|If I had more money, I ___ around the world.|would travel|will travel|travelled
b1_second_cond|If we lived near the sea, we ___ every day.|would swim|will swim|swam
b1_second_cond|If I spoke Japanese, I ___ to Tokyo alone.|would go|will go|went
b1_second_cond|If the hotel were cheaper, we ___ longer.|would stay|will stay|stayed
b1_second_cond|If she had a passport, she ___ with us.|would come|will come|came
b1_second_cond|If I were you, I ___ the earlier flight.|would take|will take|took
b1_second_cond|If they had a car, they ___ the whole island.|would explore|will explore|explored
b1_second_cond|If I won a trip, I ___ Iceland.|would choose|will choose|chose
b1_indirect|Could you tell me where ___?|the station is|is the station|does the station be
b1_indirect|Do you know what time ___?|the museum opens|does the museum open|opens the museum
b1_indirect|I'd like to know how much ___.|a double room costs|does a double room cost|costs a double room
b1_indirect|Can you tell me which platform ___ from?|the train leaves|does the train leave|leaves the train
b1_indirect|She asked me where ___ the tickets.|I had bought|had I bought|bought I
b1_indirect|I wonder if ___ a room with a view.|they have|do they have|have they
b1_indirect|Do you know how long ___ to the airport?|it takes|does it take|takes it
b1_indirect|The officer asked us why ___ to Canada.|we were travelling|were we travelling|we did travel
b1_prep_ing|I'm interested in ___ the old town.|visiting|visit|to visit
b1_prep_ing|She is afraid of ___.|flying|fly|to fly
b1_prep_ing|Thank you for ___ us at the airport.|meeting|meet|to meet
b1_prep_ing|We left without ___ breakfast.|having|have|to have
b1_prep_ing|I'm thinking of ___ a car.|renting|rent|to rent
b1_prep_ing|Before ___ abroad, check your passport.|travelling|travel|to travel
b1_prep_ing|After ___ the museum, we had lunch.|visiting|visit|to visit
b1_prep_ing|He is good at ___ cheap flights.|finding|find|to find
b1_used_to|We used to ___ to the beach every summer.|go|going|went
b1_used_to|I used to ___ in hostels when I was young.|stay|staying|stayed
b1_used_to|There used to ___ a cinema in this street.|be|being|was
b1_used_to|Did you use to ___ abroad on holiday?|go|going|went
b1_used_to|She didn't use to ___ planes.|like|liking|liked
b1_used_to|My grandparents used to ___ by train.|travel|travelling|travelled
b1_used_to|This hotel used to ___ a palace.|be|being|was|"Used to be" describes a past state that is no longer true.
b1_used_to|We used to ___ postcards to our friends.|send|sending|sent
b1_linkers|We stayed inside ___ it was raining.|because|although|despite
b1_linkers|The hotel was full, ___ we went to another one.|so|because|although
b1_linkers|We enjoyed the trip ___ the bad weather.|despite|although|because
b1_linkers|___ it was expensive, the tour was worth it.|Although|Despite|Because of
b1_linkers|You won't get a seat ___ you book in advance.|unless|because|so
b1_linkers|The flight was delayed ___ the storm.|because of|because|although
b1_linkers|I like travelling, ___ I hate airports.|but|so|because
b1_linkers|The beach was beautiful. ___, the water was very cold.|However|Although|Because
b1_necessity|You ___ book in advance; there are always free tables.|don't have to|mustn't|couldn't
b1_necessity|You ___ bring liquids over 100 ml in your hand luggage. It's not allowed.|mustn't|don't have to|couldn't
b1_necessity|Brazilians ___ get a visa for Argentina.|don't have to|mustn't|must
b1_necessity|You ___ feed the animals in the park. It's prohibited.|mustn't|don't have to|didn't have to
b1_necessity|She ___ pay for breakfast; it's included.|doesn't have to|mustn't|must
b1_necessity|We ___ wait in line yesterday because we had priority boarding.|didn't have to|mustn't|don't have to
b1_necessity|Passengers ___ smoke on board. It's against the law.|mustn't|don't have to|didn't have to
b1_necessity|He ___ carry cash; cards are accepted everywhere.|doesn't have to|mustn't|must
# ── B2 ──
b2_past_perf|When we got to the station, the train ___.|had already left|has already left|already leaves
b2_past_perf|I ___ never seen the sea before that trip.|had|have|do
b2_past_perf|By the time we arrived, the restaurant ___.|had closed|has closed|closes
b2_past_perf|They realised they ___ the wrong bus.|had taken|have taken|take
b2_past_perf|When I opened my suitcase, I saw that someone ___ it.|had opened|has opened|opens
b2_past_perf|We were hungry because we ___ anything since breakfast.|hadn't eaten|haven't eaten|don't eat
b2_past_perf|The hotel was full because we ___ to book.|had forgotten|have forgotten|forget
b2_past_perf|He told us he ___ in Thailand for a year.|had lived|has lived|lives
b2_third_cond|If we had left earlier, we ___ the flight.|wouldn't have missed|won't have missed|wouldn't miss
b2_third_cond|If you had told me, I ___ you at the airport.|would have met|will have met|would meet
b2_third_cond|She ___ the trip if she had known about the strike.|would have cancelled|will have cancelled|would cancel
b2_third_cond|If they had booked earlier, they ___ a better room.|would have got|will have got|would get
b2_third_cond|If it hadn't rained, we ___ to the top of the mountain.|would have climbed|will have climbed|would climb
b2_third_cond|We ___ lost if we hadn't had a map.|would have got|will have got|would get
b2_third_cond|If I had taken travel insurance, I ___ my money back.|would have got|will have got|would get
b2_third_cond|If the guide hadn't helped us, we ___ the last boat.|would have missed|will have missed|would miss
b2_deduction|Their car is not here. They ___ for the beach already.|must have left|must leave|must leaving
b2_deduction|He ___ the hotel; he only arrived in the city five minutes ago.|can't have found|can't find|can't finding
b2_deduction|She looks very tanned. She ___ a lot of time in the sun.|must have spent|must spend|must spending
b2_deduction|My key card doesn't work. I ___ it near my phone.|might have put|might put|might putting
b2_deduction|The flight was full. They ___ more tickets than seats.|must have sold|must sell|must selling
b2_deduction|I can't find my sunglasses. I ___ them on the bus.|may have left|may leave|may leaving
b2_deduction|They ___ the email; they didn't answer.|might not have received|might not receive|might not receiving
b2_deduction|The streets are wet. It ___ during the night.|must have rained|must rain|must raining
b2_future_perf|By the time you arrive, we ___ dinner.|will have had|would having|have having
b2_future_perf|By next summer, I ___ every country in South America.|will have visited|would visiting|have visiting
b2_future_perf|By 10 p.m., the plane ___ in Madrid.|will have landed|would landing|have landing
b2_future_perf|By the end of the trip, we ___ over 3,000 km.|will have driven|would driving|have driving
b2_future_perf|By Friday, they ___ all the museums in the city.|will have seen|would seeing|have seeing
b2_future_perf|By the time she retires, she ___ to 50 countries.|will have travelled|would travelling|have travelling
b2_future_perf|By tomorrow morning, the snow ___.|will have melted|would melting|have melting
b2_future_perf|By the time we check in, they ___ our room.|will have cleaned|would cleaning|have cleaning
b2_wish|I wish I ___ more holidays.|had|will have|have
b2_wish|I wish the hotel ___ closer to the centre.|were|will be|is
b2_wish|She wishes she ___ speak Italian.|could|will|can
b2_wish|We wish we ___ a car here.|had|will have|have
b2_wish|I wish I ___ how to get to the station.|knew|will know|know
b2_wish|He wishes he ___ in a city near the beach.|lived|will live|lives
b2_wish|They wish the flights ___ cheaper.|were|will be|are
b2_wish|I wish my friends ___ with me on this trip.|were|will be|are
b2_causative|We had our photo ___ in front of the Colosseum.|taken|take|taking
b2_causative|I need to get my passport ___.|renewed|renew|renewing
b2_causative|She had her luggage ___ to her room.|carried|carry|carrying
b2_causative|We got the car ___ before the trip.|checked|check|checking
b2_causative|He had his suit ___ at the hotel.|cleaned|clean|cleaning
b2_causative|They had their tickets ___ to the hotel.|delivered|deliver|delivering
b2_causative|I got my visa ___ in only two days.|approved|approve|approving
b2_causative|We're having our bikes ___ to the station.|sent|send|sending
b2_despite|Despite ___ lost, we found the hotel.|getting|we got|to get
b2_despite|Despite ___ very tired, they went sightseeing.|being|they were|to be
b2_despite|In spite of ___ a map, we got lost.|having|we had|to have
b2_despite|Despite ___ early, we missed the train.|leaving|we left|to leave
b2_despite|In spite of ___ the local language, she made many friends.|not speaking|she didn't speak|not to speak
b2_despite|Despite ___ in advance, we didn't get good seats.|booking|we booked|to book
b2_despite|In spite of ___ seasick, he enjoyed the boat trip.|feeling|he felt|to feel
b2_despite|Despite ___ the weather forecast, they went hiking.|checking|they checked|to check
b2_gerund|I suggest ___ the museum early in the morning.|visiting|to visit|visit
b2_gerund|Do you mind ___ seats with me?|changing|to change|change
b2_gerund|We should avoid ___ during rush hour.|travelling|to travel|travel
b2_gerund|Have you considered ___ by train?|going|to go|go
b2_gerund|She enjoys ___ new places.|exploring|to explore|explore
b2_gerund|I recommend ___ a guide in the old city.|hiring|to hire|hire
b2_gerund|He admitted ___ his passport at home.|leaving|to leave|leave
b2_gerund|They kept ___ about the noise from the street.|complaining|to complain|complain
b2_gerund|We finished ___ our bags at midnight.|packing|to pack|pack
b2_nondefining|Lisbon, ___ is built on seven hills, is a beautiful city.|which|that|what
b2_nondefining|Our guide, ___ was born in Cusco, knew everything about the Incas.|who|that|which
b2_nondefining|The Grand Hotel, ___ we stayed last year, has closed.|where|which|that
b2_nondefining|Mr. Tanaka, ___ restaurant is famous, cooked for us.|whose|who|which
b2_nondefining|The cathedral, ___ took 200 years to build, is amazing.|which|that|what
b2_nondefining|My cousin, ___ lives in Rome, showed us around.|who|that|which
b2_nondefining|The island, ___ beaches are stunning, attracts many tourists.|whose|which|that
b2_nondefining|Our driver, ___ we tipped well, was very friendly.|whom|that|what
b2_nondefining|The museum, ___ opened in 1990, has a great collection.|which|that|what
b2_rather|I'd rather you ___ the window seat.|took|will take|to take
b2_rather|We'd rather the hotel ___ us by email.|contacted|will contact|to contact
b2_rather|My wife would rather we ___ by train.|travelled|will travel|to travel
b2_rather|I'd rather you ___ the car; I'm too tired.|drove|will drive|to drive
b2_rather|She'd rather we ___ somewhere warm this year.|went|will go|to go
b2_rather|I'd rather you ___ the photos online yet.|didn't post|won't post|not to post
b2_rather|They'd rather we ___ them at the hotel.|met|will meet|to meet
b2_rather|I'd rather the kids ___ in the pool alone.|didn't swim|won't swim|not to swim
b2_contrast|___ the rain, we enjoyed the tour.|Despite|Although|However
b2_contrast|___ the hotel was old, it was very clean.|Although|Despite|In spite
b2_contrast|The flight was cheap. ___, the seats were very uncomfortable.|However|Although|Despite
b2_contrast|We went to the beach ___ the cold weather.|in spite of|although|however
b2_contrast|___ she was tired, she went out to explore.|Even though|Despite|However
b2_contrast|They booked the trip ___ having very little money.|despite|although|however
b2_contrast|___ the long queue, we got into the museum quickly.|In spite of|Although|However
b2_contrast|He stayed calm ___ his bag was missing.|even though|despite|however
b2_passive_cont|The pool ___, so it's closed this week.|is being cleaned|is cleaning|has cleaned
b2_passive_cont|Our rooms ___ when we arrived, so we waited in the lobby.|were being prepared|were preparing|had prepared
b2_passive_cont|The old bridge ___ since last year.|has been repaired|has repaired|is repairing
b2_passive_cont|New hotels ___ all along the coast right now.|are being built|are building|have built
b2_passive_cont|Your luggage ___ to your room at the moment.|is being taken|is taking|has taken
b2_passive_cont|The airport ___ twice in the last ten years.|has been expanded|has expanded|is expanding
b2_passive_cont|The road ___, so we had to take a long detour.|was being repaired|was repairing|had repaired
b2_passive_cont|Thousands of tickets ___ since the festival was announced.|have been sold|have sold|are selling
# ── C1 ──
c1_inv_adv|Rarely ___ such a beautiful sunset.|have I seen|I have seen|I did see
c1_inv_adv|Never ___ such friendly people.|had we met|we had met|we did meet
c1_inv_adv|Seldom ___ tourists in this part of the city.|do you see|you see|you do see
c1_inv_adv|Under no circumstances ___ your passport unattended.|should you leave|you should leave|you leave
c1_inv_adv|At no time ___ that the tour would be cancelled.|did the agency tell us|the agency told us|the agency did tell us
c1_inv_adv|Little ___ that the hotel had no hot water.|did we know|we knew|we did know
c1_inv_adv|Hardly ever ___ in this desert.|does it rain|it rains|it does rain
c1_inv_adv|On no account ___ the marked trails.|should hikers leave|hikers should leave|hikers leave
c1_inv_adv|Not once ___ on time during our trip.|did the bus arrive|the bus arrived|the bus did arrive
c1_inv_adv|Never before ___ so far from home.|had she travelled|she had travelled|she travelled
c1_inv_only|Not until we landed ___ how tired we were.|did we realise|we realised|had we realise
c1_inv_only|Only after the storm passed ___ the ferry.|did they run|they ran|had they run
c1_inv_only|Only when we reached the top ___ the whole valley.|could we see|we could see|did we saw
c1_inv_only|Only then ___ that his wallet was missing.|did he notice|he noticed|had he notice
c1_inv_only|Not until the next morning ___ our luggage.|did we get|we got|had we get
c1_inv_only|Only by booking months in advance ___ a room.|can you get|you can get|did you got
c1_inv_only|Only after showing our tickets ___ into the stadium.|were we allowed|we were allowed|did we allowed
c1_inv_only|Not until you visit Iceland ___ how beautiful it is.|will you understand|you will understand|did you understood
c1_inv_only|Only if the weather improves ___ the boat trip.|will they offer|they will offer|did they offered
c1_inv_only|Only later ___ that the museum had been free that day.|did we learn|we learned|had we learn
c1_mixed|If we had booked that hotel, we ___ by the sea now.|would be staying|will stay|had stayed
c1_mixed|If I hadn't lost my passport, I ___ in Paris today.|would be|will be|had been
c1_mixed|If she had learned Spanish as a child, she ___ fluent now.|would be|will be|had been
c1_mixed|If they had taken the earlier flight, they ___ at the beach right now.|would be lying|will lie|had lain
c1_mixed|If we had packed warmer clothes, we ___ so cold now.|wouldn't feel|won't feel|hadn't felt
c1_mixed|If he had saved more money, he ___ around Asia this year.|would be travelling|will travel|had travelled
c1_mixed|If you had checked the map, we ___ lost now.|wouldn't be|won't be|hadn't been
c1_mixed|If I had moved to Portugal, I ___ near the sea today.|would live|will live|had lived
c1_mixed|If they hadn't sold their boat, they ___ sailing this summer.|would be going|will go|had gone
c1_mixed|If we had bought travel insurance, we ___ about these costs now.|wouldn't be worrying|won't worry|hadn't worried
c1_subjunctive|It is essential that every passenger ___ a valid passport.|carry|to carry|carrying
c1_subjunctive|The guide insisted that we ___ together.|stay|to stay|staying
c1_subjunctive|I recommend that he ___ the museum early.|visit|to visit|visiting
c1_subjunctive|It is vital that the driver ___ his licence with him.|have|to have|having
c1_subjunctive|The airline requires that each passenger ___ in two hours before the flight.|check|to check|checking
c1_subjunctive|It is important that she ___ travel insurance.|buy|to buy|buying
c1_subjunctive|The hotel requested that guests ___ quiet after 10 p.m.|be|to be|being
c1_subjunctive|We suggest that the group ___ at the main entrance.|meet|to meet|meeting
c1_subjunctive|The doctor advised that he ___ high altitudes.|avoid|to avoid|avoiding
c1_subjunctive|It is crucial that the tour ___ on time.|start|to start|starting
c1_subj_passive|The airline insisted that the luggage ___ again.|be checked|to check|being checked
c1_subj_passive|It is essential that all visitors ___ at the entrance.|be registered|to register|being registered
c1_subj_passive|The tourists demanded that their money ___.|be refunded|to refund|being refunded
c1_subj_passive|It is vital that the passports ___ before departure.|be collected|to collect|being collected
c1_subj_passive|The council recommended that the old bridge ___.|be closed|to close|being closed
c1_subj_passive|We request that all bags ___ in the lockers.|be left|to leave|being left
c1_subj_passive|It is important that children ___ at all times.|be supervised|to supervise|being supervised
c1_subj_passive|The guide asked that the rules ___.|be respected|to respect|being respected
c1_subj_passive|The hotel insisted that the bill ___ in cash.|be paid|to pay|being paid
c1_subj_passive|It is recommended that tickets ___ in advance.|be bought|to buy|being bought
c1_perf_part|___ the whole day walking, we were exhausted.|Having spent|Having spend|To having spent
c1_perf_part|___ at the hotel, we went straight to the beach.|Having checked in|Having check in|To having checked in
c1_perf_part|___ the city before, she offered to be our guide.|Having visited|Having visit|To having visited
c1_perf_part|___ our flight, we had to stay another night.|Having missed|Having miss|To having missed
c1_perf_part|___ the reviews, we decided to book a different hotel.|Having read|Having readed|To having read
c1_perf_part|___ our bags, we left for the airport.|Having packed|Having pack|To having packed
c1_perf_part|___ the summit, the climbers rested for an hour.|Having reached|Having reach|To having reached
c1_perf_part|___ his wallet, he had to call his bank.|Having lost|Having lose|To having lost
c1_perf_part|___ dinner, we walked along the river.|Having finished|Having finish|To having finished
c1_perf_part|___ in Japan for two years, she spoke Japanese well.|Having lived|Having live|To having lived
c1_inv_cond|___ about the strike, we would have changed our plans.|Had we known|Did we know|Have we known
c1_inv_cond|___ your flight be cancelled, the airline will contact you.|Should|Does|Had
c1_inv_cond|___ more time, we would have visited the islands.|Had we had|Did we have|Have we had
c1_inv_cond|___ the map, they wouldn't have got lost.|Had they taken|Did they take|Have they taken
c1_inv_cond|___, the trip would be cancelled.|Were the volcano to erupt|Did the volcano erupt|Has the volcano erupted
c1_inv_cond|___ any problems, please call reception.|Should you have|Do you have|Had you have
c1_inv_cond|___ the earlier train, we would have arrived before dark.|Had we caught|Did we catch|Have we caught
c1_inv_cond|___ in advance, they would have got a discount.|Had they booked|Did they book|Have they booked
c1_inv_cond|___ you need a taxi, just ask at the front desk.|Should|Do|Had
c1_inv_cond|___ the guide's advice, she would have stayed safe.|Had she followed|Did she follow|Has she followed
c1_passive_inf|The new airport is expected ___ next year.|to be opened|to opening|being opened
c1_passive_inf|The flight is likely ___ because of the fog.|to be delayed|to delaying|being delayed
c1_passive_inf|Visas need ___ before you travel.|to be approved|to approving|being approved
c1_passive_inf|All bags have ___ before boarding.|to be scanned|to scanning|being scanned
c1_passive_inf|The beach is due ___ next month.|to be reopened|to reopening|being reopened
c1_passive_inf|Our room is supposed ___ by 2 p.m.|to be cleaned|to cleaning|being cleaned
c1_passive_inf|The tour is unlikely ___ in winter.|to be offered|to offering|being offered
c1_passive_inf|The new rules are due ___ in May.|to be announced|to announcing|being announced
c1_passive_inf|The old town wants ___ as a World Heritage Site.|to be recognised|to recognising|being recognised
c1_passive_inf|Tickets are expected ___ out within hours.|to be sold|to selling|being sold
c1_regret|I ___ more sunscreen. Now I'm completely burnt.|should have used|should use|must have used
c1_regret|You ___ your passport in the car! Now it's gone.|shouldn't have left|shouldn't leave|must have left
c1_regret|We ___ the hotel more carefully; the photos were nothing like the real thing.|should have checked|should check|must have checked
c1_regret|I really regret it: I ___ that trip to Japan in 2019.|should have taken|should take|must have taken
c1_regret|They ___ so much luggage last summer. They paid a fortune in fees.|shouldn't have taken|shouldn't take|must have taken
c1_regret|You ___ me the flight was at 6 a.m.! I would have set an alarm.|should have told|should tell|must have told
c1_regret|I ___ the street food on my last trip. I was ill for days.|shouldn't have eaten|shouldn't eat|must have eaten
c1_regret|We ___ travel insurance before last year's trip. It cost us a lot.|should have bought|should buy|must have bought
c1_regret|You ___ the taxi driver so much yesterday! It was double the normal price.|shouldn't have paid|shouldn't pay|must have paid
c1_regret|I ___ my camera. I missed some amazing photos this morning.|should have brought|should bring|must have brought
c1_part_clause|Passengers ___ to Lima should go to Gate 12.|travelling|travel|travelled
c1_part_clause|The castle ___ on the hill is 800 years old.|built|builds|building
c1_part_clause|Tourists ___ the city in summer should book early.|visiting|visit|visited
c1_part_clause|The photos ___ during the trip are on my laptop.|taken|take|taking
c1_part_clause|The woman ___ at the bus stop is our guide.|waiting|waits|waited
c1_part_clause|Luggage ___ unattended will be removed.|left|leave|leaving
c1_part_clause|The temples ___ in the jungle were discovered in 1911.|hidden|hide|hiding
c1_part_clause|Anyone ___ to join the tour should meet at nine.|wanting|wants|wanted
c1_part_clause|Rooms ___ before May are 20% cheaper.|booked|book|booking
c1_part_clause|Our guide, ___ the area very well, took us off the tourist routes.|knowing|knew|known
# ── C2 ──
c2_were_to|Were the volcano to erupt, all flights ___ cancelled.|would be|will have been|had been
c2_were_to|Were you to visit in winter, you ___ the northern lights.|might see|will have seen|had seen
c2_were_to|Were the hotel to close, the village ___ its main source of income.|would lose|will have lost|had lost
c2_were_to|Were the border to reopen, tourism ___ quickly.|would recover|will have recovered|had recovered
c2_were_to|Were we to miss the ferry, we ___ the night on the island.|would spend|will have spent|had spent
c2_were_to|Were the airline to go bankrupt, thousands of passengers ___ stranded.|would be|will have been|had been
c2_were_to|Were prices to rise further, fewer people ___ abroad.|would travel|will have travelled|had travelled
c2_were_to|Were the storm to reach the coast, the beaches ___ closed.|would be|will have been|had been
c2_were_to|Were you to need help, the embassy ___ able to assist you.|would be|will have been|had been
c2_no_sooner|No sooner had we arrived at the beach ___ it started to rain.|than|when|then
c2_no_sooner|Hardly had the plane taken off ___ the baby started crying.|when|than|then
c2_no_sooner|Scarcely had we checked in ___ the fire alarm went off.|when|than|then
c2_no_sooner|No sooner had I bought the ticket ___ the price dropped.|than|when|then
c2_no_sooner|Barely had we left the hotel ___ we realised we had forgotten the map.|when|than|then
c2_no_sooner|No sooner had the museum opened ___ a long queue formed.|than|when|then
c2_no_sooner|Hardly had she landed in Rome ___ her phone was stolen.|when|than|then
c2_no_sooner|No sooner had they reached the summit ___ the clouds came in.|than|when|then
c2_however|___ tired you are, don't miss the night market.|However|Although|Whatever
c2_however|___ the weather, the tour will go ahead.|Whatever|However|Although
c2_however|___ far you travel, you'll always miss home a little.|However|Whatever|Although
c2_however|___ hotel you choose, book it early.|Whatever|However|Although
c2_however|___ arrives first should collect the keys.|Whoever|However|Whatever
c2_however|___ crowded it gets, the view is worth it.|However|Although|Whatever
c2_however|The hotel, ___ luxurious it may look, has terrible service.|however|although|whatever
c2_however|___ early we leave, the traffic is always bad.|However|Whatever|Although
c2_however|___ small the village, it has a great restaurant.|However|Whatever|Although
c2_so_inv|So beautiful ___ that we decided to stay another week.|was the island|the island was|the island had
c2_so_inv|So crowded ___ that we couldn't move.|was the market|the market was|the market had
c2_so_inv|Such ___ that we waited three hours for a table.|was the queue|the queue was|the queue had
c2_so_inv|So quickly ___ that we hardly saw the landscape.|did the train travel|the train travelled|the train did travel
c2_so_inv|So cold ___ that the lake had frozen.|was the night|the night was|the night had
c2_so_inv|Such ___ that the airport closed for two days.|was the storm|the storm was|the storm had
c2_so_inv|So little ___ about the area that we got lost twice.|did we know|we knew|we did know
c2_so_inv|So friendly ___ that we felt at home immediately.|were the locals|the locals were|the locals had
c2_so_inv|So expensive ___ that we only stayed one night.|was the hotel|the hotel was|the hotel had
c2_as_though|He talked about Paris as though he ___ there for years, but he had only visited once.|had lived|has lived|would live
c2_as_though|She described the island as if she ___ it herself, but she had only seen photos.|had visited|has visited|would visit
c2_as_though|They acted as though they ___ the way, but they were completely lost.|knew|know|would know|For an unreal PRESENT situation, "as though" takes the past simple.
c2_as_though|The guide spoke as if he ___ every street, although he had never worked in that city.|had walked|has walked|would walk
c2_as_though|He looked at the map as if he ___ one before, which was not true.|had never seen|has never seen|would never see
c2_as_though|She behaved as if nothing ___, though her passport had been stolen.|had happened|has happened|would happen
c2_as_though|The tourists treated the temple as though it ___ an amusement park.|were|is|would be|For an unreal PRESENT comparison, "as though" takes "were".
c2_as_though|He describes the trip as if he ___ it alone, but his whole family went.|had done|has done|would do
c2_fused|___ I love most about travelling is the food.|What|Which|That
c2_fused|This is exactly ___ we were looking for.|what|which|that
c2_fused|The hotel was nothing like ___ the website had promised.|what|which it|that
c2_fused|___ surprised us was how cheap everything was.|What|Which|That
c2_fused|I can't remember ___ the guide told us about the castle.|what|which|that
c2_fused|___ the town needs is more public transport.|What|Which|That
c2_fused|The trip was not ___ we had expected.|what|which|that
c2_fused|She showed us ___ she had bought at the market.|what|which|that
c2_fused|We did ___ the locals recommended and it was perfect.|what|which|that
c2_correl|It was not so much the heat ___ the humidity that bothered us.|as|than|but
c2_correl|Not only did we see the whales, ___ we also swam with dolphins.|but|as|than
c2_correl|Neither the train ___ the bus goes to the village.|nor|or|as
c2_correl|We decided to walk rather ___ take a taxi.|than|as|but
c2_correl|Whether it rains ___ not, we're going to the beach.|or|nor|as
c2_correl|The problem was not so much the price ___ the location.|as|than|but
c2_correl|Both the hotel ___ the restaurant were excellent.|and|nor|or
c2_correl|She is not so much a tourist ___ a traveller.|as|than|but
c2_correl|Not so much the scenery ___ the people made the trip unforgettable.|as|than|but rather than
c2_but_for|___ for the kind stranger, we would have been lost all night.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for the tourists, this village would be empty.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the storm, our flight would have left on time.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for the cheap flights, we couldn't afford to travel so much.|Were it not|If it would not be|Had it not be
c2_but_for|___ for our guide, we would never have found the waterfall.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for the beach, the town would have little to offer.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the travel insurance, we would have lost thousands.|Had it not been|If it would not have been|Were it not have been
c2_but_for|___ for the language barrier, I would live here.|Were it not|If it would not be|Had it not be
c2_the_more|The more you travel, ___.|the more you learn|the more learn you|more you learn
c2_the_more|The earlier you book, ___.|the cheaper the flight is|the cheaper is flight|cheaper the flight is
c2_the_more|The higher we climbed, ___.|the colder it got|the colder got it|colder it got
c2_the_more|The longer we stayed, ___.|the more we liked the place|the more liked we the place|more we liked the place
c2_the_more|The more tourists come, ___.|the more crowded the beaches get|the more crowded get the beaches|more crowded the beaches get
c2_the_more|The further we drove, ___.|the fewer people we saw|the fewer saw we people|fewer people we saw
c2_the_more|The sooner we leave, ___.|the sooner we will arrive|the sooner will we arrive|sooner we will arrive
c2_the_more|The more popular a place becomes, ___.|the more expensive it gets|the more expensive gets it|more expensive it gets
c2_the_more|The less luggage you take, ___.|the easier you can move around|the easier can you move around|easier you can move around
c2_agree|She is one of those travellers who ___ planning every detail.|love|loves|is loving|"Who" refers to "travellers" (plural), not to "one", so the verb is plural.
c2_agree|The luggage ___ been sent to the wrong airport.|has|have|are|"Luggage" is uncountable, so the verb is singular.
c2_agree|The number of tourists ___ grown every year.|has|have|are having|The subject is "the number", which is singular.
c2_agree|A number of flights ___ been cancelled.|have|has|is|"A number of" means "several", so the verb is plural.
c2_agree|Neither the guide nor the tourists ___ the way.|know|knows|is knowing|With "neither ... nor", the verb agrees with the nearer subject ("the tourists", plural).
c2_agree|Each of the rooms ___ a balcony.|has|have|are having|"Each" is singular, so the verb is singular.
c2_agree|The information about the tours ___ on the website.|is|are|have been|"Information" is uncountable and takes a singular verb.
c2_agree|Three weeks ___ not enough to see all of Brazil.|is|are|have been|A period of time seen as one amount takes a singular verb.
c2_agree|The Netherlands ___ a popular destination for cyclists.|is|are|have been|"The Netherlands" is the name of one country, so the verb is singular.
c2_agree|Not only the driver but also the passengers ___ injured.|were|was|is|With "not only ... but also", the verb agrees with the nearer subject ("the passengers", plural).
c2_high_time|It's high time we ___ a holiday.|took|take|will take
c2_high_time|It's time you ___ your passport.|renewed|renew|will renew
c2_high_time|It's about time the city ___ the old airport.|modernised|modernises|will modernise
c2_high_time|It's high time they ___ the hotel's website.|updated|update|will update
c2_high_time|It's time we ___ for the airport.|left|leave|will leave
c2_high_time|It's about time she ___ a proper suitcase.|bought|buys|will buy
c2_high_time|It's high time the government ___ the beaches.|protected|protects|will protect
c2_high_time|It's time the kids ___ to bed; we have an early flight.|went|go|will go
c2_absolute|The tour ___ over, we went back to the hotel.|being|was|been
c2_absolute|Weather ___, we will go whale watching tomorrow.|permitting|permits|permitted
c2_absolute|Our bags ___, we headed to the beach.|unpacked|were unpacked|unpacking
c2_absolute|The last bus ___ left, we had to walk.|having|had|have
c2_absolute|All things ___, it was a fantastic trip.|considered|consider|considering
c2_absolute|Time ___, we'll also visit the old fort.|permitting|permits|permitted
c2_absolute|The hotel ___ full, we stayed with friends.|being|was|been
c2_absolute|The sun ___ set, the temperature dropped quickly.|having|had|have
c2_absolute|The tickets ___, there was nothing to do but wait.|bought|were bought|buying
# ── extras ──
a1_wh|___ old is this church? — About 500 years.|How|What|Who|Here "How" is followed by "old": How old asks about age.
b2_wish|I wish I ___ swim; the sea looks amazing.|could|will|can
b2_gerund|We can't risk ___ the last ferry.|missing|to miss|miss
b2_past_perf|The tour guide asked if we ___ the city before.|had visited|have visited|visit
`;

const reading = `
R1|Sign at a museum: "Free entry on Sundays. Closed on Mondays." When can you visit for free?|On Sundays|On Mondays|Every day|The sign says "Free entry on Sundays".|The museum is closed on Mondays.|Entry is free only on Sundays, not every day.
R1|Notice at a hotel: "Breakfast: 7–10 a.m. in the garden restaurant." Can you have breakfast at 10:30?|No, it ends at 10 a.m.|Yes, in the garden restaurant|Yes, but only in your room|Breakfast is served from 7 to 10 a.m., so 10:30 is too late.|The place is right, but the time is wrong.|Room service is not mentioned.
R1|Sign at a beach: "No swimming when the red flag is flying." What should you do when there is a red flag?|Stay out of the water.|Swim near the flag.|Swim only in the morning.|"No swimming" means it is not allowed to swim.|Swimming is not allowed at all when the red flag is up.|The sign says nothing about the time of day.
R1|Bus timetable: "Airport bus every 30 minutes, 5 a.m. to midnight." You arrive at the stop at 1 a.m. What happens?|There is no airport bus at that time.|You wait 30 minutes.|The bus comes at 5:30 a.m. only on Sundays.|The buses run only until midnight.|Buses run every 30 minutes, but only until midnight.|The timetable does not mention Sundays.
R1|Notice: "Check-out time is 11 a.m. Late check-out until 1 p.m. costs $20." What happens if you leave at 12:30?|You pay $20.|You pay nothing.|You must leave at 1 p.m.|Leaving after 11 a.m. and before 1 p.m. is "late check-out", which costs $20.|Leaving after 11 a.m. has a cost.|1 p.m. is the latest time, not an obligation to stay until then.
R1|Train sign: "Coach A: first class. Coaches B–F: standard class." You have a standard ticket. Where can you sit?|In coaches B to F|Only in coach A|In any coach|Standard class is in coaches B–F.|Coach A is first class.|Coach A is only for first-class passengers.
R1|Sign in a park: "Dogs must be kept on a lead." What does this mean?|Dogs are allowed, but they must be on a lead.|Dogs are not allowed in the park.|Dogs can run free.|"Must be kept on a lead" means dogs can enter if they are on a lead.|The sign does not forbid dogs.|A lead stops dogs from running free.
R1|Ticket: "Valid for one journey. Valid until 31 December." Which is true?|You can use it once before the end of December.|You can use it many times.|You can use it next year.|"One journey" means one trip, and it is valid until 31 December.|It is valid for only one journey.|It is valid only until 31 December.
R1|Sign at a shop: "Tax-free shopping for tourists. Show your passport at the till." What do tourists need?|Their passport|A credit card|A hotel key|Tourists must "show your passport at the till" for tax-free shopping.|The sign does not mention a credit card.|The sign does not mention a hotel key.
R1|Notice at a pool: "Children under 12 must be with an adult." Can a 10-year-old swim alone?|No, an adult must be with them.|Yes, if they can swim well.|Yes, in the morning.|A 10-year-old is under 12, so an adult must be present.|The rule does not depend on swimming ability.|The notice does not mention a time of day.
R2|Email from a hotel: "Your room will be ready from 3 p.m. You can leave your luggage at reception if you arrive earlier." What can you do if you arrive at noon?|Leave your bags at reception.|Go to your room immediately.|Check in at another hotel.|The email says you can leave your luggage at reception if you arrive before 3 p.m.|The room is only ready from 3 p.m.|Nothing suggests another hotel.
R2|Message from a tour company: "Tomorrow's boat trip is cancelled due to strong winds. You can join Thursday's trip or get a full refund." What are the options?|Go on Thursday or get your money back.|Go tomorrow by bus.|Get half of the money back.|The message offers Thursday's trip or "a full refund".|A bus trip is not mentioned.|The refund is "full", not half.
R2|Email: "Hi Lara, please remember that the museum tour starts at 9 sharp. Latecomers cannot join the group." What does the writer want Lara to do?|Arrive before 9.|Arrive at about 9:15.|Join a later group.|"9 sharp" means exactly 9, and latecomers cannot join.|Latecomers cannot join the tour.|No later group is mentioned.
R2|Airline email: "Online check-in opens 24 hours before departure and closes 2 hours before." Your flight is at 8 p.m. on Friday. When can you check in online?|From 8 p.m. Thursday to 6 p.m. Friday|Only on Friday morning|Until 8 p.m. on Friday|Check-in opens 24 hours before (8 p.m. Thursday) and closes 2 hours before (6 p.m. Friday).|Check-in is open longer than just Friday morning.|Check-in closes 2 hours before departure.
R2|Message from a friend: "I'll meet you at the station. If my train is late, wait for me at the café opposite." Where should you wait if the train is late?|At the café opposite the station|On the platform|At the hotel|The friend says to wait "at the café opposite".|The platform is not mentioned.|The hotel is not mentioned.
R2|Email: "Dear guest, the pool will be closed for cleaning on Tuesday. The gym and spa will be open as usual." What will be closed on Tuesday?|Only the pool|The gym and spa|The whole hotel|Only the pool is closed "for cleaning".|The gym and spa will be open "as usual".|Only one facility is closed.
R2|Car rental email: "Please return the car with a full tank. Otherwise, we will charge you for the fuel plus a service fee." What happens if you return the car with half a tank?|You pay for fuel and an extra fee.|Nothing happens.|You must keep the car another day.|"Otherwise" means if the tank is not full, you pay for fuel plus a fee.|There is a charge if the tank is not full.|Keeping the car is not mentioned.
R2|Email: "Your train tickets are attached. Please print them or show them on your phone. Paper tickets are not required." Which statement is true?|You can show the tickets on your phone.|You must print the tickets.|You must collect the tickets at the station.|"Print them or show them on your phone" means either option works.|"Paper tickets are not required."|The tickets are attached to the email.
R2|Message from a guide: "Wear comfortable shoes and bring water. The walk takes about three hours and there are no shops on the way." Why should you bring water?|There are no shops during the walk.|The guide sells water.|The walk is very short.|You cannot buy water because "there are no shops on the way".|The guide does not sell anything.|The walk takes about three hours.
R2|Email from a hostel: "Towels are not included, but you can rent one at reception for $2." What can guests do?|Rent a towel at reception.|Get a free towel in the room.|Buy towels in the shop next door.|The email says you can rent a towel at reception for $2.|Towels are "not included".|A shop next door is not mentioned.
R3|"We had planned to visit the castle, but the road was blocked by snow, so we spent the day in the village." Why didn't they visit the castle?|Snow blocked the road.|The castle was closed.|They preferred the village.|"The road was blocked by snow, so..." shows the cause.|The castle being closed is not mentioned.|They stayed in the village because of the snow, not because they preferred it.
R3|"The flight was cheap, but by the time we paid for luggage, seats and meals, it cost more than the other airline." Why was the flight not really cheap?|There were many extra costs.|The ticket price went up.|The other airline was having a sale.|Luggage, seats and meals added to the price.|The ticket itself was cheap.|Nothing is said about a sale.
R3|"Many tourists now avoid the old town in August. It isn't the heat; it's the cruise ships, which bring thousands of visitors at once." Why do tourists avoid the old town in August?|It is too crowded because of cruise ships.|It is too hot.|The shops are closed.|The writer says "it's the cruise ships, which bring thousands of visitors".|The writer says "it isn't the heat".|Shops are not mentioned.
R3|"Our hotel was far from the centre. We chose it because it was the only one that allowed dogs." Why did they choose that hotel?|It accepted dogs.|It was in the centre.|It was the cheapest.|"Because it was the only one that allowed dogs" gives the reason.|The hotel was "far from the centre".|Price is not mentioned.
R3|"The museum was nearly empty, not because it was boring, but because most tourists didn't know it existed." Why was the museum empty?|Few tourists knew about it.|It was boring.|It was too expensive.|"But because most tourists didn't know it existed" gives the real reason.|The writer says it was "not because it was boring".|Price is not mentioned.
R3|"We missed our connection in Madrid. Our first flight left on time, but it had to circle the airport for an hour because of fog." Why did they miss the connection?|Fog delayed their landing.|Their first flight left late.|They were at the wrong gate.|The plane had to circle for an hour "because of fog".|The first flight "left on time".|The gate is not mentioned.
R3|"Prices at the market are higher in the morning. Sellers lower them in the afternoon because they don't want to carry everything home." Why are prices lower in the afternoon?|Sellers want to sell everything before going home.|The products are worse.|There are more tourists.|Sellers "don't want to carry everything home".|The quality of the products is not mentioned.|More tourists would not explain lower prices.
R3|"I took the night train instead of flying. It was slower, but I saved the cost of a hotel." Why did the writer take the night train?|To avoid paying for a hotel|Because it was faster|Because flights were full|Sleeping on the train meant no hotel cost.|The writer says it was "slower".|Full flights are not mentioned.
R3|"The beach was closed on Saturday. The weather was perfect, but jellyfish had been seen near the shore." Why was the beach closed?|Jellyfish had been seen.|The weather was bad.|It was too crowded.|"But jellyfish had been seen" gives the reason.|The weather "was perfect".|Crowds are not mentioned.
R3|"Ticket sales for the festival dropped this year. The line-up was strong, but the event moved to a town with no train station." Why did sales drop?|The new location was hard to reach.|The bands were not good.|Tickets were too expensive.|Moving to a town "with no train station" made it hard to get there.|The line-up "was strong".|Price is not mentioned.
R4|The receptionist said, "I'm afraid we're fully booked tonight." What does she mean?|There are no free rooms.|She is scared of something.|The hotel is closed.|"I'm afraid" is a polite way to give bad news; "fully booked" means no rooms are available.|"I'm afraid" here does not mean fear.|The hotel is open; it just has no free rooms.
R4|A traveller said, "The hotel was a stone's throw from the beach." What does this mean?|The hotel was very close to the beach.|The hotel was made of stone.|The hotel was far from the beach.|"A stone's throw" means a very short distance.|The idiom is not about building material.|It means the opposite: very near.
R4|The guide said, "Make sure you're back on the bus by five, or you'll be left behind." What does the guide mean?|The bus will leave without anyone who is late.|The bus will wait for everyone.|Passengers can arrive at any time.|"You'll be left behind" means the bus will go without you.|The warning shows the bus will not wait.|There is a clear time limit: five o'clock.
R4|A friend said, "That restaurant is a tourist trap." What does she mean?|It is overpriced and not very good.|It is very popular with locals.|It is a hidden gem.|A "tourist trap" is a place that charges too much and targets tourists.|The expression suggests the opposite of a local favourite.|A "hidden gem" is a good, little-known place; the meaning is the opposite.
R4|A colleague said, "I'm going to play it by ear when I get to Rome." What does he mean?|He will decide what to do when he is there.|He will go to many concerts.|He has a very detailed plan.|"Play it by ear" means to decide as you go, without a fixed plan.|The idiom is not about music.|It means he has no fixed plan.
R4|The flight attendant said, "We're experiencing some turbulence; please return to your seats." What should passengers do?|Sit down.|Go to the back of the plane.|Stand near the exits.|"Return to your seats" means sit down.|Passengers are asked to go to their seats, not to the back.|Passengers should not stand.
R4|A traveller wrote, "The view alone was worth the climb." What does she mean?|The climb was hard, but the view made it worthwhile.|The climb was easy.|The view was disappointing.|"Worth the climb" means the effort was justified by the view.|The sentence suggests the climb required effort.|"Worth" shows the view was very good.
R4|The hotel manager said, "We can't guarantee a sea view, but we'll do our best." What does he mean?|He will try, but a sea view is not certain.|The room definitely has a sea view.|There are no rooms with a sea view.|"Can't guarantee" means it is not certain, and "we'll do our best" means he will try.|He says he can't guarantee it.|He will "do his best", so sea-view rooms exist.
R4|A local said, "Don't judge the city by its airport." What does she mean?|The city is better than its airport suggests.|The airport is the best part of the city.|You should leave the city quickly.|She means the airport gives a worse impression than the city deserves.|She suggests the opposite.|Nothing suggests leaving the city.
R4|A friend said, "I'd take the train if I were you; the roads are a nightmare at this time of year." What is he suggesting?|Taking the train is better because of the traffic.|Driving is the best option.|Staying at home is better.|"If I were you" gives advice, and "the roads are a nightmare" explains why.|He says the roads are terrible.|He suggests a way to travel, not staying home.
R5|"Although the island markets itself as an unspoilt paradise, new hotels now line almost every beach." What does the writer suggest?|The island's image no longer matches reality.|The island is still completely natural.|The beaches have no hotels.|"Although" contrasts the marketing ("unspoilt paradise") with reality (hotels everywhere).|New hotels show it is no longer unspoilt.|The text says hotels "line almost every beach".
R5|"The airline insists that its prices are the lowest on the market, yet few of its competitors charge for carry-on bags." What does the writer imply?|The total cost may not be the lowest.|The airline is truly the cheapest.|Competitors charge more for bags.|"Yet" suggests extra fees may make the airline more expensive overall.|The writer doubts the airline's claim.|The text says few competitors charge for carry-on bags.
R5|"Since the town banned cars from its centre, shop owners who had predicted disaster have quietly stopped complaining." What can be inferred?|The ban has not hurt local businesses as expected.|Shops have closed because of the ban.|Shop owners still oppose the ban strongly.|If they "stopped complaining", the predicted disaster did not happen.|Nothing suggests shops closed.|They have "stopped complaining".
R5|"Few visitors leave the capital, which is a pity, since the countryside offers far more authentic experiences at half the price." What is the writer's opinion?|Visitors should explore outside the capital.|The capital is the best place to visit.|The countryside is too expensive.|"Which is a pity" shows the writer thinks visitors miss out on the countryside.|The writer prefers the countryside.|The countryside costs "half the price".
R5|"The guidebook, published a decade ago, still describes the old harbour as quiet and undiscovered." What does the writer imply?|The guidebook's description may be out of date.|The harbour is still undiscovered.|The guidebook was published recently.|"A decade ago" and "still describes" suggest the information is old.|The writer suggests things may have changed.|It was published "a decade ago".
R5|"Tourism has brought money to the region, but most of the hotels are foreign-owned, so profits rarely stay local." What can be inferred?|Local people benefit less than expected from tourism.|Tourism has made all locals rich.|Hotels are owned by local families.|If profits "rarely stay local", locals gain less.|The text suggests the opposite.|Hotels are "foreign-owned".
R5|"Visitors are asked not to feed the monkeys, a request that, judging by the monkeys' size, is widely ignored." What does the writer suggest?|Many visitors feed the monkeys.|The monkeys are very small.|Visitors respect the rule.|The monkeys' size (they are well fed) shows the rule is "widely ignored".|The writer implies the monkeys are big.|"Widely ignored" means most visitors do not respect it.
R5|"Had the bridge been finished on schedule, the village would have avoided another winter of isolation." What can be inferred?|The bridge was not finished on time, and the village was isolated.|The bridge was finished early.|The village was never isolated.|The third conditional describes an unreal past: the bridge was NOT finished on time.|The conditional shows it was late, not early.|"Another winter of isolation" shows the village was isolated.
R5|"Officially, the beach is open to everyone; in practice, the only access path runs through a private resort." What does the writer suggest?|In reality, it is difficult for the public to reach the beach.|Everyone can easily reach the beach.|The resort has closed the beach.|"In practice" contrasts with "officially": the only path is private.|The private path makes access difficult.|The beach is officially open; the problem is access.
R5|"The festival attracted record crowds, though local residents, many of whom left town for the week, might describe its success differently." What is implied?|Many residents did not enjoy the festival.|Residents organised the festival.|The festival had few visitors.|Residents who "left town" and "might describe its success differently" suggest they were unhappy.|Nothing says residents organised it.|It attracted "record crowds".
`;

export const VIAGENS: ThemeBank = {
  id: 'viagens',
  title: 'Viagens e turismo',
  subtitle: 'Aeroporto, hotel, passeios e imprevistos',
  icon: 'airplane-outline',
  grammar,
  reading,
};
