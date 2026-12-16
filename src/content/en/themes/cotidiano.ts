/**
 * Tema: Vida cotidiana. Formato das linhas: ver themes/trabalho.ts.
 */
import type { ThemeBank } from '../../types';

const grammar = `
# ── A1 ──
a1_be|I ___ at home now.|am|is|are
a1_be|My apartment ___ small but nice.|is|am|are
a1_be|The keys ___ on the table.|are|is|am
a1_be|We ___ neighbours.|are|is|am
a1_be|The supermarket ___ open until midnight.|is|are|am
a1_be|You ___ always so busy!|are|is|am
a1_be|My parents ___ retired.|are|is|am
a1_be|It ___ cold today.|is|am|are
a1_be|I ___ not ready yet.|am|is|are
a1_ps3|My brother ___ the dishes after dinner.|washes|wash|washing
a1_ps3|She ___ up at six every day.|gets|get|getting
a1_ps3|The bus ___ at the corner.|stops|stop|stopping
a1_ps3|My cat ___ all day.|sleeps|sleep|sleeping
a1_ps3|Dad ___ the newspaper every morning.|reads|read|reading
a1_ps3|My neighbour ___ the piano.|plays|play|playing
a1_ps3|Laura ___ two children.|has|have|having|"Have" is irregular: with he/she/it it becomes "has".
a1_ps3|The bakery ___ at 7 a.m.|opens|open|opening
a1_ps3|My son ___ to school by bike.|goes|go|going
a1_neg|My husband ___ cook.|doesn't|don't|isn't
a1_neg|We ___ have a car.|don't|doesn't|aren't
a1_neg|The TV ___ on.|isn't|doesn't|don't
a1_neg|I ___ like Mondays.|don't|doesn't|not
a1_neg|The washing machine ___ work.|doesn't|don't|isn't
a1_neg|My children ___ at home today.|aren't|don't|doesn't
a1_neg|They ___ watch TV in the morning.|don't|doesn't|aren't
a1_neg|She ___ live here anymore.|doesn't|don't|isn't
a1_do|___ you live near here?|Do|Does|Are
a1_do|___ your sister have a dog?|Does|Do|Is
a1_do|___ the shop open today?|Is|Does|Do
a1_do|___ you tired?|Are|Do|Does
a1_do|___ he walk to work?|Does|Do|Is
a1_do|___ we need milk?|Do|Does|Are
a1_do|___ this your umbrella?|Is|Does|Do
a1_do|___ your kids like school?|Do|Does|Are
a1_article|I live in ___ apartment.|an|a|many
a1_article|We have ___ garden.|a|an|some
a1_article|She has ___ old car.|an|a|many
a1_article|I need ___ new phone.|a|an|some
a1_article|He is ___ honest man.|an|a|many|"Honest" starts with a vowel SOUND (the "h" is silent), so we use "an".
a1_article|There's ___ bank near my house.|a|an|some
a1_article|Can I have ___ umbrella?|an|a|many
a1_article|My mother is ___ teacher.|a|an|some
a1_prep_time|I get up ___ 7 o'clock.|at|on|in
a1_prep_time|We clean the house ___ Saturdays.|on|at|in
a1_prep_time|It's very hot here ___ January.|in|on|at
a1_prep_time|I read ___ night.|at|in|on
a1_prep_time|My birthday is ___ 2 April.|on|in|at
a1_prep_time|They moved here ___ 2019.|in|on|at
a1_prep_time|I go shopping ___ the afternoon.|in|at|on
a1_prep_time|The party is ___ Friday night.|on|at|in
a1_possessive|This is ___ house.|my|mine|me
a1_possessive|Is this umbrella ___?|yours|your|you
a1_possessive|The bike is ___. She rides it every day.|hers|her|she
a1_possessive|We love ___ neighbourhood.|our|ours|us
a1_possessive|The kids are in ___ bedroom.|their|theirs|them
a1_possessive|Call ___ when you get home.|me|my|mine
a1_possessive|João washes ___ car every Sunday.|his|him|he
a1_possessive|The dog is in ___ bed.|its|it's|them
a1_there|There ___ a park near my house.|is|are|am
a1_there|There ___ three bedrooms in our house.|are|is|am
a1_there|There ___ some bread on the table.|is|are|be
a1_there|There ___ two cats in the garden.|are|is|am
a1_there|___ there a supermarket near here?|Is|Are|Am
a1_there|There ___ many people in the street.|are|is|be
a1_there|___ there any eggs in the fridge?|Are|Is|Am
a1_there|There ___ a lot of noise outside.|is|are|am
a1_this|___ are my keys.|These|This|That
a1_this|Is ___ your house over there?|that|these|those
a1_this|___ is my sister, Ana.|This|These|Those
a1_this|Look at ___ birds over there!|those|that|this
a1_this|___ shoes here are new.|These|That|This
a1_this|I love ___ sofa. It's so comfortable.|this|these|those
a1_this|___ car over there is my neighbour's.|That|Those|These
a1_this|Who are ___ children over there?|those|that|this
a1_can|I ___ the guitar.|can play|can plays|can to play
a1_can|She ___ three languages.|can speak|can speaks|can to speak
a1_can|You ___ the bus here.|can take|can takes|can to take
a1_can|He ___ very well.|can dance|can dances|can dancing
a1_can|We ___ the sea from our window.|can see|can sees|can to see
a1_can|You ___ the washing machine now.|can use|can uses|can to use
a1_can|My daughter ___ a bike.|can ride|can rides|can to ride
a1_can|They ___ us on Sunday.|can visit|can visits|can visiting
a1_plural|I have two ___.|brothers|brother|brotheres
a1_plural|We have three ___ in the living room.|chairs|chair|chaires
a1_plural|There are many ___ in my street.|houses|house|housees
a1_plural|I bought two ___ of milk.|bottles|bottle|bottls
a1_plural|My neighbour has four ___.|dogs|dog|doges
a1_plural|We need new ___ for the kitchen.|shelves|shelf|shelfs
a1_plural|There are ten ___ in the building.|families|family|familys
a1_plural|The ___ are playing in the park.|children|child|childs
a1_wh|___ do you live? — In São Paulo.|Where|When|Who
a1_wh|___ is that man? — He's my neighbour.|Who|What|Where
a1_wh|___ is it? — It's half past three.|What time|Where|Who
a1_wh|___ brothers do you have? — Two.|How many|How much|How old
a1_wh|___ is the rent? — $800 a month.|How much|How many|Who
a1_wh|___ do you go to work? — By metro.|How|Where|Who
a1_wh|___ are you sad? — Because my cat is ill.|Why|When|Where
a1_wh|___ is the party? — On Saturday.|When|Where|Who
a1_wh|___ is your name? — Marta.|What|Where|Who
# ── A2 ──
a2_pc|Look! It ___.|is snowing|snows|snowing
a2_pc|Shh! The baby ___.|is sleeping|sleeps|sleeping
a2_pc|I can't talk now; I ___ dinner.|am cooking|cook|cooking
a2_pc|Listen! The neighbours ___ again.|are shouting|shout|shouting
a2_pc|At the moment, my parents ___ TV.|are watching|watch|watching
a2_pc|Right now, she ___ a shower.|is having|has|having
a2_pc|Look! The kids ___ in the garden.|are playing|play|playing
a2_pc|Please wait. I ___ for my keys.|am looking|look|looking
a2_past|We ___ to a new apartment last year.|moved|move|have moved
a2_past|I ___ my keys yesterday.|lost|lose|have lost
a2_past|She ___ a new sofa last week.|bought|buys|has bought
a2_past|They ___ married in 2015.|got|get|have got
a2_past|He ___ the house two days ago.|cleaned|cleans|has cleaned
a2_past|We ___ pizza last night.|ordered|order|have ordered
a2_past|I ___ my grandmother on Sunday.|visited|visit|have visited
a2_past|The children ___ to bed at nine yesterday.|went|go|have gone
a2_did|Did you ___ the door?|lock|locked|locking
a2_did|I didn't ___ the bills.|pay|paid|paying
a2_did|Did she ___ the plants?|water|watered|watering
a2_did|We didn't ___ out last night.|go|went|going
a2_did|Did they ___ the new neighbours?|meet|met|meeting
a2_did|He didn't ___ his room.|tidy|tidied|tidying
a2_did|What did you ___ at the weekend?|do|did|doing
a2_did|Did the kids ___ their homework?|finish|finished|finishing
a2_comp|My new apartment is ___ than the old one.|bigger|biggest|more bigger
a2_comp|The metro is ___ than the bus.|faster|fastest|more faster
a2_comp|Today is ___ than yesterday.|colder|coldest|more colder
a2_comp|This neighbourhood is ___ than mine.|quieter|quietest|more quieter
a2_comp|My sister is ___ than me.|older|oldest|more older
a2_comp|Living in the city is ___ than living in the country.|more expensive|most expensive|expensiver
a2_comp|This sofa is ___ than the old one.|more comfortable|most comfortable|comfortabler
a2_comp|My cooking is ___ than my husband's.|better|best|gooder
a2_comp|The traffic is ___ today than usual.|worse|worst|badder
a2_super|This is the ___ room in the house.|biggest|bigger|most big
a2_super|She's the ___ person in our family.|funniest|funnier|most funny
a2_super|It was the ___ day of my life.|best|better|goodest
a2_super|Monday is the ___ day of the week.|worst|worse|baddest
a2_super|This is the ___ street in the city.|busiest|busier|most busy
a2_super|My grandfather is the ___ person in the family.|oldest|older|most old
a2_super|This is the ___ restaurant in our neighbourhood.|most popular|more popular|popularest
a2_super|It's the ___ apartment we've seen.|nicest|nicer|most nice
a2_modal|You ___ wear a seatbelt. It's the law.|must|might|would
a2_modal|You ___ park here. It's for ambulances.|mustn't|don't have to|might
a2_modal|You look tired. You ___ go to bed early.|should|mustn't|can't
a2_modal|I'm not sure, but my sister ___ visit us this weekend.|might|must|mustn't
a2_modal|___ you open the window, please?|Could|Must|Mustn't
a2_modal|My son is only three, but he ___ count to twenty.|can|must|should
a2_modal|Residents ___ put the rubbish out on Tuesdays. It's the rule.|must|might|would
a2_modal|It ___ rain later. Take an umbrella just in case.|might|must|mustn't
a2_going_to|We ___ the kitchen next month.|are going to paint|are going paint|going to paint
a2_going_to|I ___ my parents this weekend.|am going to visit|am going visit|going to visit
a2_going_to|She ___ a dog.|is going to adopt|is going adopt|going to adopt
a2_going_to|They ___ to a bigger house.|are going to move|are going move|going to move
a2_going_to|He ___ his car.|is going to sell|is going sell|going to sell
a2_going_to|I ___ the laundry tonight.|am going to do|am going do|going to do
a2_going_to|We ___ a party for Lucas.|are going to have|are going have|going to have
a2_going_to|My brother ___ married next year.|is going to get|is going get|going to get
a2_pastcont|I ___ a shower when the doorbell rang.|was having|am having|were having
a2_pastcont|We ___ dinner when the lights went out.|were eating|are eating|was eating
a2_pastcont|She ___ to work when she saw the accident.|was walking|is walking|were walking
a2_pastcont|They ___ TV when I arrived.|were watching|are watching|was watching
a2_pastcont|At 8 p.m. yesterday, I ___ the dishes.|was washing|am washing|were washing
a2_pastcont|The kids ___ when their dad came home.|were sleeping|are sleeping|was sleeping
a2_pastcont|He ___ the car when it started to rain.|was washing|is washing|were washing
a2_pastcont|We ___ for the bus when we met Carla.|were waiting|are waiting|was waiting
a2_interrupt|While I was cooking, the phone ___.|rang|rings|has rung
a2_interrupt|She was reading when the cat ___ on the table.|jumped|jumps|has jumped
a2_interrupt|While we were shopping, I ___ my wallet.|lost|lose|have lost
a2_interrupt|He was cleaning the window when he ___.|fell|falls|has fallen
a2_interrupt|I was sleeping when the alarm ___ off.|went|goes|has gone
a2_interrupt|While they were watching TV, the power ___.|went off|goes off|has gone off
a2_interrupt|We were having breakfast when the postman ___.|arrived|arrives|has arrived
a2_interrupt|While she was walking the dog, it ___ to rain.|started|starts|has started
a2_quant|How ___ money do you spend on food?|much|many|a few
a2_quant|How ___ rooms does your house have?|many|much|a little
a2_quant|There isn't ___ milk in the fridge.|any|many|a few
a2_quant|I need ___ help with the shopping.|some|any|many
a2_quant|We have ___ friends in this city.|a few|a little|much
a2_quant|Put ___ salt in the water.|a little|a few|many
a2_quant|Are there ___ shops near your house?|any|much|a little
a2_quant|I don't have ___ free time.|much|many|a few
a2_quant|There are ___ parking spaces here; it's hard to park.|few|little|much
a2_quant|Can I have ___ coffee?|some|many|a few
a2_adv|Please drive ___.|carefully|careful|care
a2_adv|She sings ___.|beautifully|beautiful|beauty
a2_adv|He talks very ___.|loudly|loud|loudness
a2_adv|The kids played ___ in the garden.|happily|happy|happiness
a2_adv|My grandmother speaks English very ___.|well|good|goodness
a2_adv|Close the door ___; the baby is asleep.|quietly|quiet|quietness
a2_adv|He finished his homework ___.|quickly|quick|quickness
a2_adv|She explained the problem ___.|clearly|clear|clarity
a2_to_inf|I want ___ a new apartment.|to rent|rent|renting
a2_to_inf|We decided ___ at home tonight.|to stay|stay|staying
a2_to_inf|She hopes ___ her own house.|to buy|buy|buying
a2_to_inf|Would you like ___ for dinner?|to stay|stay|staying
a2_to_inf|I need ___ the rent today.|to pay|pay|paying
a2_to_inf|He promised ___ the dishes.|to do|do|doing
a2_to_inf|They plan ___ a barbecue.|to have|have|having
a2_to_inf|She learned ___ when she was five.|to swim|swim|swimming
# ── B1 ──
b1_since_for|I've lived here ___ 2015.|since|for|during
b1_since_for|We've known each other ___ ten years.|for|since|during
b1_since_for|She hasn't called me ___ her birthday.|since|for|during
b1_since_for|I've been waiting for the bus ___ twenty minutes.|for|since|ago
b1_since_for|They haven't visited us ___ last summer.|since|for|ago
b1_since_for|He's had that car ___ years.|for|since|ago
b1_since_for|The lift has been broken ___ Monday.|since|for|during
b1_since_for|We've been married ___ a long time.|for|since|ago
b1_pp|I ___ the dishes yet.|haven't done|don't do|didn't did
b1_pp|She ___ the shopping already, so we don't need to go.|has done|does|did done
b1_pp|We ___ three times so far this year.|have moved|move|did moved
b1_pp|They ___ the new neighbours yet.|haven't met|don't meet|didn't met
b1_pp|He ___ his room already.|has cleaned|cleans|did cleaned
b1_pp|I ___ this film before.|have seen|see|did saw
b1_pp|The plumber ___ yet.|hasn't come|doesn't come|didn't came
b1_pp|We ___ all the cake already!|have eaten|eat|did ate
b1_pp|She ___ two books so far this month.|has read|reads|did readed
b1_first_cond|If it rains, we ___ at home.|will stay|would stayed|had stayed
b1_first_cond|If you leave now, you ___ the bus.|will catch|would caught|had caught
b1_first_cond|If we don't hurry, we ___ late.|will be|would been|had been
b1_first_cond|If she calls, I ___ you.|will tell|would told|had told
b1_first_cond|If the shop is open, I ___ some bread.|will buy|would bought|had bought
b1_first_cond|If you water the plants, they ___.|will grow|would grew|had grown
b1_first_cond|If he cleans his room, he ___ play outside.|will be able to|would able to|had been able to
b1_first_cond|If they invite us, we ___.|will go|would went|had gone
b1_first_if|If the weather ___ nice, we'll have a picnic.|is|will be|was
b1_first_if|We will be late if the traffic ___ bad.|is|will be|was
b1_first_if|If you ___ the milk out, it will go off.|leave|will leave|left
b1_first_if|I'll help you if I ___ time.|have|will have|had
b1_first_if|If the baby ___ up, I'll feed her.|wakes|will wake|woke
b1_first_if|If they ___ the rent, they'll have to move.|raise|will raise|raised
b1_first_if|If you ___ early, we'll have breakfast together.|get up|will get up|got up
b1_first_if|You won't find your keys unless you ___ for them.|look|will look|looked
b1_passive_pres|The rubbish ___ on Tuesdays.|is collected|collects|is collecting
b1_passive_pres|The post ___ every morning.|is delivered|delivers|is delivering
b1_passive_pres|The stairs ___ once a week.|are cleaned|clean|are cleaning
b1_passive_pres|Dogs ___ in the park.|are not allowed|don't allow|are not allowing
b1_passive_pres|The rent ___ at the start of every month.|is paid|pays|is paying
b1_passive_pres|The building ___ by a security guard at night.|is watched|watches|is watching
b1_passive_pres|The streets ___ every day.|are cleaned|clean|are cleaning
b1_passive_pres|Most bills ___ online now.|are paid|pay|are paying
b1_passive_past|Our house ___ in 1960.|was built|built|was building
b1_passive_past|My bike ___ last night.|was stolen|stole|was stealing
b1_passive_past|The windows ___ yesterday.|were cleaned|cleaned|were cleaning
b1_passive_past|The party ___ because of the rain.|was cancelled|cancelled|was cancelling
b1_passive_past|The children ___ to the zoo by their uncle.|were taken|took|were taking
b1_passive_past|The letter ___ to the wrong address.|was sent|sent|was sending
b1_passive_past|The old tree ___ down last week.|was cut|cut|was cutting
b1_passive_past|We ___ to the wedding by her cousin.|were invited|invited|were inviting
b1_relative|The woman ___ lives next door is a doctor.|who|which|whose
b1_relative|This is the park ___ I walk my dog.|where|which|who
b1_relative|The sofa ___ we bought is very comfortable.|which|who|whose
b1_relative|I have a friend ___ brother is famous.|whose|who|which
b1_relative|I remember the day ___ we moved in.|when|which|who
b1_relative|The man ___ fixed our sink was very fast.|who|which|whose
b1_relative|The bus ___ I take to work is always late.|which|who|where
b1_relative|That's the café ___ we met.|where|which|who
b1_relative|She's the neighbour ___ dog barks all night.|whose|who|which
b1_second_cond|If I had more space, I ___ a dog.|would get|will get|got
b1_second_cond|If we lived closer, we ___ each other more.|would see|will see|saw
b1_second_cond|If I won the lottery, I ___ a big house.|would buy|will buy|bought
b1_second_cond|If I were you, I ___ to the landlord.|would talk|will talk|talked
b1_second_cond|If she had a car, she ___ to work.|would drive|will drive|drove
b1_second_cond|If the rent were lower, we ___ here.|would stay|will stay|stayed
b1_second_cond|If he didn't work so much, he ___ more time with his kids.|would spend|will spend|spent
b1_second_cond|If we had a garden, we ___ vegetables.|would grow|will grow|grew
b1_indirect|Can you tell me where ___?|the post office is|is the post office|does the post office be
b1_indirect|Do you know what time ___?|the shop closes|does the shop close|closes the shop
b1_indirect|I don't know where ___ my keys.|I put|did I put|put I
b1_indirect|She asked me how old ___.|my children were|were my children|did my children be
b1_indirect|Could you tell me how much ___?|the rent is|is the rent|does the rent be
b1_indirect|I wonder why ___ so late.|the bus is|is the bus|does the bus be
b1_indirect|He asked if ___ a car.|we had|did we have|had we
b1_indirect|Do you know when ___?|the party starts|does the party start|starts the party
b1_prep_ing|I'm interested in ___ a new flat.|renting|rent|to rent
b1_prep_ing|She is good at ___ things.|fixing|fix|to fix
b1_prep_ing|Thanks for ___ my plants.|watering|water|to water
b1_prep_ing|He left without ___ the door.|locking|lock|to lock
b1_prep_ing|I'm thinking about ___ to the countryside.|moving|move|to move
b1_prep_ing|Before ___ out, turn off the lights.|going|go|to go
b1_prep_ing|After ___ dinner, we watched a film.|having|have|to have
b1_prep_ing|We're tired of ___ the same thing every day.|doing|do|to do
b1_used_to|I used to ___ in a small town.|live|living|lived
b1_used_to|We used to ___ to the beach every summer.|go|going|went
b1_used_to|There used to ___ a cinema here.|be|being|was
b1_used_to|Did you use to ___ a pet?|have|having|had
b1_used_to|She didn't use to ___ coffee.|like|liking|liked
b1_used_to|My grandparents used to ___ letters.|write|writing|wrote
b1_used_to|This house used to ___ my grandmother's.|be|being|was
b1_used_to|I used to ___ my bike to school.|ride|riding|rode
b1_linkers|I stayed home ___ it was raining.|because|although|despite
b1_linkers|The shop was closed, ___ I went to another one.|so|because|although
b1_linkers|She went out ___ she was tired.|although|because|despite
b1_linkers|You can't come in ___ you have a key.|unless|because|so
b1_linkers|We were late ___ the traffic.|because of|because|although
b1_linkers|___ the noise, I slept well.|Despite|Although|Because
b1_linkers|I like my flat, ___ it's very small.|but|so|because
b1_linkers|The house is beautiful. ___, it's very far from the centre.|However|Although|Because
b1_necessity|You ___ bring anything; we have everything.|don't have to|mustn't|couldn't
b1_necessity|You ___ park in front of the garage. It's not allowed.|mustn't|don't have to|couldn't
b1_necessity|She ___ work on Saturdays; she has the day off.|doesn't have to|mustn't|couldn't
b1_necessity|Residents ___ make noise after 10 p.m. It's a building rule.|mustn't|don't have to|didn't have to
b1_necessity|We ___ cook tonight; we're going out.|don't have to|mustn't|must
b1_necessity|I ___ get up early yesterday because it was a holiday.|didn't have to|mustn't|don't have to
b1_necessity|Children ___ play with matches. It's dangerous.|mustn't|don't have to|didn't have to
b1_necessity|He ___ take the bus; his wife can drive him.|doesn't have to|mustn't|must
# ── B2 ──
b2_past_perf|By the time we got to the cinema, the film ___.|had started|has started|starts
b2_past_perf|I ___ never lived alone before I went to university.|had|have|do
b2_past_perf|When I got home, the kids ___ to bed.|had already gone|have already gone|already go
b2_past_perf|She realised she ___ her keys inside.|had locked|has locked|locks
b2_past_perf|We were hungry because we ___ all day.|hadn't eaten|haven't eaten|don't eat
b2_past_perf|He told me he ___ in that house for twenty years.|had lived|has lived|lives
b2_past_perf|When we arrived, someone ___ our parking space.|had taken|has taken|takes
b2_past_perf|They ___ the house before the prices went up.|had bought|have bought|buy
b2_third_cond|If you had locked the door, the burglars ___ in.|wouldn't have got|won't have got|wouldn't get
b2_third_cond|If we had left earlier, we ___ the bus.|wouldn't have missed|won't have missed|wouldn't miss
b2_third_cond|She ___ the party if she had known.|would have come to|will have come to|would come to
b2_third_cond|If I had seen your message, I ___ you.|would have called|will have called|would call
b2_third_cond|If it hadn't rained, we ___ a picnic.|would have had|will have had|would have
b2_third_cond|They ___ the house if it had been cheaper.|would have bought|will have bought|would buy
b2_third_cond|If he had set an alarm, he ___ late.|wouldn't have been|won't have been|wouldn't be
b2_third_cond|If we had asked for directions, we ___ lost.|wouldn't have got|won't have got|wouldn't get
b2_deduction|The lights are off. They ___ to bed.|must have gone|must go|must going
b2_deduction|She ___ the cake herself; she can't cook at all.|can't have made|can't make|can't making
b2_deduction|The floor is wet. Someone ___ it.|must have cleaned|must clean|must cleaning
b2_deduction|I can't find my glasses. I ___ them at work.|might have left|might leave|might leaving
b2_deduction|The kids are very quiet. They ___ asleep.|must have fallen|must fall|must falling
b2_deduction|The parcel isn't here. The postman ___ it next door.|may have left|may leave|may leaving
b2_deduction|He ___ my message; his phone was off all day.|can't have read|can't read|can't reading
b2_deduction|She didn't come to the party yesterday. She ___ about it.|might not have known|might not know|might not knowing
b2_future_perf|By the time you get here, I ___ dinner.|will have made|would making|have making
b2_future_perf|By next year, we ___ here for ten years.|will have lived|would living|have living
b2_future_perf|By Sunday, they ___ the whole house.|will have painted|would painting|have painting
b2_future_perf|By 10 p.m., the kids ___ asleep.|will have fallen|would falling|have falling
b2_future_perf|By the end of the month, I ___ all my savings.|will have spent|would spending|have spending
b2_future_perf|By the time you wake up, I ___ to work.|will have gone|would going|have going
b2_future_perf|By Christmas, we ___ into our new flat.|will have moved|would moving|have moving
b2_future_perf|By tomorrow, the snow ___.|will have melted|would melting|have melting
b2_wish|I wish I ___ a bigger flat.|had|will have|have
b2_wish|I wish my neighbours ___ so noisy.|weren't|won't be|aren't
b2_wish|She wishes she ___ drive.|could|will|can
b2_wish|We wish we ___ closer to the beach.|lived|will live|live
b2_wish|I wish I ___ where my keys are.|knew|will know|know
b2_wish|He wishes he ___ more free time.|had|will have|has
b2_wish|They wish the weekend ___ longer.|were|will be|is
b2_wish|I wish my kids ___ their rooms.|tidied|will tidy|tidy
b2_causative|We had the house ___ last year.|painted|paint|painting
b2_causative|I need to get my car ___.|washed|wash|washing
b2_causative|She had her hair ___ yesterday.|dyed|dye|dyeing
b2_causative|They had a new kitchen ___.|installed|install|installing
b2_causative|He got his watch ___.|repaired|repair|repairing
b2_causative|We're having the windows ___ next week.|replaced|replace|replacing
b2_causative|I had my groceries ___ to my door.|delivered|deliver|delivering
b2_causative|She got her jacket ___ at the dry cleaner's.|cleaned|clean|cleaning
b2_despite|Despite ___ tired, she went to the party.|being|she was|to be
b2_despite|Despite ___ two alarms, he overslept.|setting|he set|to set
b2_despite|In spite of ___ cold, we went for a walk.|feeling|we felt|to feel
b2_despite|Despite ___ next door, we rarely see them.|living|we live|to live
b2_despite|In spite of ___ a lot of money, they live simply.|having|they have|to have
b2_despite|Despite ___ the instructions, I couldn't build the shelf.|reading|I read|to read
b2_despite|In spite of ___ sick, she cooked for everyone.|feeling|she felt|to feel
b2_despite|Despite ___ the house for weeks, they didn't find a buyer.|advertising|they advertised|to advertise
b2_gerund|I suggest ___ a taxi.|taking|to take|take
b2_gerund|Do you mind ___ the TV down?|turning|to turn|turn
b2_gerund|You should avoid ___ during rush hour.|driving|to drive|drive
b2_gerund|Have you considered ___ to a smaller flat?|moving|to move|move
b2_gerund|He denied ___ the window.|breaking|to break|break
b2_gerund|I recommend ___ the furniture before you paint.|covering|to cover|cover
b2_gerund|She admitted ___ the last biscuit.|eating|to eat|eat
b2_gerund|They kept ___ about the noise.|complaining|to complain|complain
b2_gerund|Have you finished ___ the living room?|cleaning|to clean|clean
b2_nondefining|My flat, ___ is on the top floor, has a great view.|which|that|what
b2_nondefining|My neighbour, ___ is 90, still does her own shopping.|who|that|which
b2_nondefining|The park, ___ we go every Sunday, is very big.|where|which|that
b2_nondefining|My friend Ana, ___ sister lives in Paris, is visiting us.|whose|who|which
b2_nondefining|The house, ___ was built in 1920, needs a lot of work.|which|that|what
b2_nondefining|Our landlord, ___ lives abroad, never answers emails.|who|that|which
b2_nondefining|Our street, ___ trees are very old, is lovely in spring.|whose|which|that
b2_nondefining|Mrs. Reis, ___ we all love, makes cakes for the building.|whom|that|what
b2_nondefining|The bakery, ___ opened last month, is always busy.|which|that|what
b2_rather|I'd rather you ___ your shoes off inside.|took|will take|to take
b2_rather|We'd rather the kids ___ outside.|played|will play|to play
b2_rather|My mother would rather I ___ closer to her.|lived|will live|to live
b2_rather|I'd rather you ___ my things without asking.|didn't touch|won't touch|not to touch
b2_rather|She'd rather we ___ at home tonight.|stayed|will stay|to stay
b2_rather|I'd rather you ___ me before you come over.|called|will call|to call
b2_rather|They'd rather we ___ the party on Saturday.|had|will have|to have
b2_rather|He'd rather his son ___ the bus to school.|took|will take|to take
b2_contrast|___ the noise, I managed to sleep.|Despite|Although|However
b2_contrast|___ the flat is small, it's very bright.|Although|Despite|In spite
b2_contrast|The house is lovely. ___, it's very expensive.|However|Although|Despite
b2_contrast|We went out ___ the storm.|in spite of|although|however
b2_contrast|___ she lives alone, she never feels lonely.|Even though|Despite|However
b2_contrast|He finished the job ___ having very little time.|despite|although|however
b2_contrast|___ the long queue, we got our tickets.|In spite of|Although|However
b2_contrast|She kept smiling ___ she was very nervous.|even though|despite|however
b2_passive_cont|The road ___, so we have to take another way.|is being repaired|is repairing|has repaired
b2_passive_cont|Our kitchen ___ right now.|is being painted|is painting|has painted
b2_passive_cont|Many new flats ___ in this area this year.|have been built|have built|are building
b2_passive_cont|The house ___ when we visited.|was being cleaned|was cleaning|had cleaned
b2_passive_cont|More bikes ___ in the city every year.|are being used|are using|have used
b2_passive_cont|My car ___ twice this month.|has been broken into|has broken into|is breaking into
b2_passive_cont|The lift ___ when we moved in.|was being fixed|was fixing|had fixed
b2_passive_cont|Our bins ___ twice this week already.|have been emptied|have emptied|are emptying
# ── C1 ──
c1_inv_adv|Rarely ___ such a quiet neighbourhood.|have I seen|I have seen|I did see
c1_inv_adv|Never ___ so much rain in one day.|had we seen|we had seen|we did see
c1_inv_adv|Seldom ___ before midnight.|does she go to bed|she goes to bed|she does go to bed
c1_inv_adv|Under no circumstances ___ the door to strangers.|should you open|you should open|you open
c1_inv_adv|At no time ___ that the rent would go up.|did the landlord say|the landlord said|the landlord did say
c1_inv_adv|Little ___ that their lives were about to change.|did they know|they knew|they did know
c1_inv_adv|Hardly ever ___ his room.|does he tidy|he tidies|he does tidy
c1_inv_adv|On no account ___ the children alone.|should you leave|you should leave|you leave
c1_inv_adv|Not once ___ on time.|has he arrived|he has arrived|he did arrive
c1_inv_adv|Never before ___ so many people in our street.|had I seen|I had seen|I saw
c1_inv_only|Not until we moved in ___ how noisy the street was.|did we realise|we realised|had we realise
c1_inv_only|Only after dinner ___ TV.|can the kids watch|the kids can watch|did the kids watched
c1_inv_only|Only when the baby was asleep ___ relax.|could I|I could|did I relaxed
c1_inv_only|Only then ___ that she had lost her wallet.|did she notice|she noticed|had she notice
c1_inv_only|Not until midnight ___ home.|did they come|they came|had they come
c1_inv_only|Only by saving every month ___ the house.|were we able to buy|we were able to buy|did we bought
c1_inv_only|Only after the storm ___ the damage.|did we see|we saw|had we see
c1_inv_only|Not until next week ___ the new furniture.|will they deliver|they will deliver|did they delivered
c1_inv_only|Only if you finish your homework ___ out.|can you go|you can go|did you went
c1_inv_only|Only later ___ that the neighbours had moved.|did we find out|we found out|had we find out
c1_mixed|If we had bought that house, we ___ by the sea now.|would be living|will live|had lived
c1_mixed|If I hadn't missed the bus, I ___ at home now.|would be|will be|had been
c1_mixed|If she had learned to drive, she ___ the bus every day now.|wouldn't take|won't take|hadn't taken
c1_mixed|If they had saved more, they ___ a house now.|would own|will own|had owned
c1_mixed|If I had gone to bed earlier, I ___ so tired now.|wouldn't be|won't be|hadn't been
c1_mixed|If we hadn't moved, we ___ near my parents now.|would live|will live|had lived
c1_mixed|If you had fixed the roof, we ___ water in the kitchen now.|wouldn't have|won't have|hadn't had
c1_mixed|If he had married Ana, he ___ in Lisbon today.|would be living|will live|had lived
c1_mixed|If I had listened to my mother, I ___ in this mess now.|wouldn't be|won't be|hadn't been
c1_mixed|If they had adopted that dog, they ___ a pet now.|would have|will have|had had
c1_subjunctive|It is essential that everyone ___ the rules of the building.|respect|to respect|respecting
c1_subjunctive|My mother insisted that I ___ for dinner.|stay|to stay|staying
c1_subjunctive|I recommend that he ___ the contract carefully.|read|to read|reading|"Read" looks the same in several forms; here it is the subjunctive (base form).
c1_subjunctive|It is vital that the door ___ locked at night.|remain|to remain|remaining
c1_subjunctive|The landlord demanded that we ___ the rent on time.|pay|to pay|paying
c1_subjunctive|It is important that the children ___ enough sleep.|get|to get|getting
c1_subjunctive|The council requested that residents ___ their rubbish.|recycle|to recycle|recycling
c1_subjunctive|We suggest that she ___ to the neighbours.|talk|to talk|talking
c1_subjunctive|The doctor advised that he ___ a holiday.|take|to take|taking
c1_subjunctive|It is crucial that nobody ___ the gas on.|leave|to leave|leaving
c1_subj_passive|The neighbours insisted that the tree ___ down.|be cut|to cut|being cut
c1_subj_passive|It is essential that all windows ___ before you leave.|be closed|to close|being closed
c1_subj_passive|The residents demanded that the lift ___.|be repaired|to repair|being repaired
c1_subj_passive|It is vital that the gas ___ every year.|be checked|to check|being checked
c1_subj_passive|The council recommended that the old building ___.|be demolished|to demolish|being demolished
c1_subj_passive|We request that all bikes ___ in the garage.|be kept|to keep|being kept
c1_subj_passive|It is important that dogs ___ on a lead in the park.|be kept|to keep|being kept
c1_subj_passive|My father asked that the car ___ by Friday.|be returned|to return|being returned
c1_subj_passive|The law requires that smoke alarms ___ in every home.|be installed|to install|being installed
c1_subj_passive|It is recommended that the rent ___ by bank transfer.|be paid|to pay|being paid
c1_perf_part|___ the house, they moved in the next day.|Having bought|Having buy|To having bought
c1_perf_part|___ the dishes, I sat down to watch TV.|Having washed|Having wash|To having washed
c1_perf_part|___ in the city for years, she knew every street.|Having lived|Having live|To having lived
c1_perf_part|___ my keys, I had to call a locksmith.|Having lost|Having lose|To having lost
c1_perf_part|___ the kids to school, she went to work.|Having taken|Having take|To having taken
c1_perf_part|___ the furniture, we painted the walls.|Having moved|Having move|To having moved
c1_perf_part|___ dinner, we went for a walk.|Having eaten|Having eat|To having eaten
c1_perf_part|___ the letter, he called his sister.|Having read|Having readed|To having read
c1_perf_part|___ all morning, I took a nap.|Having worked|Having work|To having worked
c1_perf_part|___ the news, she burst into tears.|Having heard|Having hear|To having heard
c1_inv_cond|___ about the party, I would have come.|Had I known|Did I know|Have I known
c1_inv_cond|___ any problems, please call me.|Should you have|Do you have|Had you have
c1_inv_cond|___ a car, we would have gone to the beach.|Had we had|Did we have|Have we had
c1_inv_cond|___ earlier, she wouldn't have missed the bus.|Had she left|Did she leave|Has she left
c1_inv_cond|___, we would have to move.|Were the rent to rise|Did the rent rise|Has the rent risen
c1_inv_cond|___ the baby wake up, give her some milk.|Should|Does|Had
c1_inv_cond|___ the door, the cat wouldn't have escaped.|Had he closed|Did he close|Has he closed
c1_inv_cond|___ the instructions, we would have built the table correctly.|Had we followed|Did we follow|Have we followed
c1_inv_cond|___ you need anything, just ask.|Should|Do|Had
c1_inv_cond|___ the alarm, I would have woken up on time.|Had I heard|Did I hear|Have I heard
c1_passive_inf|The new park is expected ___ in June.|to be opened|to opening|being opened
c1_passive_inf|The rent is likely ___ next year.|to be increased|to increasing|being increased
c1_passive_inf|The plants need ___ every day.|to be watered|to watering|being watered
c1_passive_inf|This form has ___ by both tenants.|to be signed|to signing|being signed
c1_passive_inf|The furniture is due ___ on Friday.|to be delivered|to delivering|being delivered
c1_passive_inf|The bins are supposed ___ on Tuesdays.|to be emptied|to emptying|being emptied
c1_passive_inf|The old house is unlikely ___ this year.|to be sold|to selling|being sold
c1_passive_inf|The kitchen is due ___ next month.|to be renovated|to renovating|being renovated
c1_passive_inf|These boxes are not ___ until we move.|to be opened|to opening|being opened
c1_passive_inf|The street is expected ___ for the festival.|to be closed|to closing|being closed
c1_regret|I ___ so late last night. I'm exhausted today.|shouldn't have stayed up|shouldn't stay up|must have stayed up
c1_regret|You ___ the door last night! Someone could have come in.|should have locked|should lock|must have locked
c1_regret|We ___ that flat last year. It was perfect and cheap.|should have rented|should rent|must have rented
c1_regret|I really regret it: I ___ to my grandmother more when she was alive.|should have listened|should listen|must have listened
c1_regret|You ___ so rude to the neighbours yesterday! Now they won't talk to us.|shouldn't have been|shouldn't be|must have been
c1_regret|She ___ all her money on clothes last month. Now she can't pay the rent.|shouldn't have spent|shouldn't spend|must have spent
c1_regret|They ___ the roof before winter. Now there's water everywhere.|should have fixed|should fix|must have fixed
c1_regret|I ___ that second piece of cake last night. I feel sick.|shouldn't have eaten|shouldn't eat|must have eaten
c1_regret|You ___ me it was your birthday yesterday! I would have bought you a present.|should have told|should tell|must have told
c1_regret|We ___ the kids a dog last year. Nobody walks it!|shouldn't have given|shouldn't give|must have given
c1_part_clause|People ___ in this building share the garden.|living|live|lived
c1_part_clause|The cake ___ by my grandmother was delicious.|made|makes|making
c1_part_clause|Anyone ___ to come is welcome.|wanting|wants|wanted
c1_part_clause|Clothes ___ on the floor will be thrown away!|left|leave|leaving
c1_part_clause|The man ___ his dog is my neighbour.|walking|walks|walked
c1_part_clause|Letters ___ to this address will be returned.|sent|send|sending
c1_part_clause|The children ___ in the park are from my school.|playing|play|played
c1_part_clause|Houses ___ near the river are more expensive.|built|build|building
c1_part_clause|The woman ___ at the window is my aunt.|standing|stands|stood
c1_part_clause|My grandmother, ___ by the noise, came downstairs.|woken|wakes|waking
# ── C2 ──
c2_were_to|Were the rent to go up again, we ___ to move.|would have|will have had|had had
c2_were_to|Were you to visit us, you ___ welcome.|would be|will have been|had been
c2_were_to|Were the factory to close, the town ___.|would suffer|will have suffered|had suffered
c2_were_to|Were she to lose her job, they ___ the mortgage.|couldn't pay|won't have paid|hadn't paid
c2_were_to|Were the bus service to stop, many people ___ stuck.|would be|will have been|had been
c2_were_to|Were we to win the lottery, we ___ a house by the sea.|would buy|will have bought|had bought
c2_were_to|Were the river to flood, our street ___ under water.|would be|will have been|had been
c2_were_to|Were the school to close, children ___ far.|would have to travel|will have had to travel|had had to travel
c2_were_to|Were he to apologise, she ___ him.|would forgive|will have forgiven|had forgiven
c2_no_sooner|No sooner had I sat down ___ the phone rang.|than|when|then
c2_no_sooner|Hardly had we moved in ___ the problems started.|when|than|then
c2_no_sooner|Scarcely had I fallen asleep ___ the baby woke up.|when|than|then
c2_no_sooner|No sooner had she cleaned the floor ___ the dog walked on it.|than|when|then
c2_no_sooner|Barely had we left the house ___ it started to pour.|when|than|then
c2_no_sooner|No sooner had he paid the rent ___ his car broke down.|than|when|then
c2_no_sooner|Hardly had the guests arrived ___ the power went out.|when|than|then
c2_no_sooner|No sooner had I painted the wall ___ my son drew on it.|than|when|then
c2_however|___ tired you are, don't forget to lock the door.|However|Although|Whatever
c2_however|___ the weather, we'll go for a walk.|Whatever|However|Although
c2_however|___ big a house is, it never seems big enough.|However|Whatever|Although
c2_however|___ day you choose, we'll be at home.|Whatever|However|Although
c2_however|___ finishes first can choose the film.|Whoever|However|Whatever
c2_however|___ busy she is, she always calls her mother.|However|Although|Whatever
c2_however|The flat, ___ charming it may look, is very damp.|however|although|whatever
c2_however|___ often I clean, the house is always messy.|However|Whatever|Although
c2_however|___ small the problem, tell me about it.|However|Whatever|Although
c2_so_inv|So noisy ___ that we couldn't sleep.|were the neighbours|the neighbours were|the neighbours had
c2_so_inv|So cold ___ that the pipes froze.|was the winter|the winter was|the winter had
c2_so_inv|Such ___ that the streets flooded.|was the rain|the rain was|the rain had
c2_so_inv|So quickly ___ that we hardly noticed.|did the years pass|the years passed|the years did pass
c2_so_inv|So tired ___ that he fell asleep on the sofa.|was he|he was|he had
c2_so_inv|Such ___ that the whole street came to the party.|was her popularity|her popularity was|her popularity had
c2_so_inv|So little ___ about cooking that he burned the water.|did he know|he knew|he did know
c2_so_inv|So beautiful ___ that we bought it on the spot.|was the house|the house was|the house had
c2_so_inv|So expensive ___ that we couldn't afford it.|was the rent|the rent was|the rent had
c2_as_though|He talks about the city as though he ___ there all his life, but he moved here last year.|had lived|has lived|would live
c2_as_though|She behaved as if nothing ___, although she had just lost her job.|had happened|has happened|would happen
c2_as_though|He acts as if he ___ the boss, but he isn't.|were|is|would be|For an unreal PRESENT situation, "as if" takes "were".
c2_as_though|The kids looked as though they ___ a ghost.|had seen|have seen|would see
c2_as_though|She spoke as if she ___ me for years, but we had just met.|had known|has known|would know
c2_as_though|He describes the house as if he ___ it himself, but he only paid for it.|had built|has built|would build
c2_as_though|The room looked as though nobody ___ there for years.|had lived|has lived|would live
c2_as_though|She ate as if she ___ for days.|hadn't eaten|hasn't eaten|wouldn't eat
c2_fused|___ I need is a holiday.|What|Which|That
c2_fused|This is exactly ___ we were looking for.|what|which|that
c2_fused|The flat was nothing like ___ the photos showed.|what|which it|that
c2_fused|___ annoys me is the noise.|What|Which|That
c2_fused|I can't remember ___ I did with my keys.|what|which|that
c2_fused|___ this house needs is a new roof.|What|Which|That
c2_fused|The party was not ___ we had planned.|what|which|that
c2_fused|She told me ___ had happened at school.|what|which|that
c2_fused|We did ___ the landlord asked.|what|which|that
c2_correl|It was not so much the size ___ the location that we liked.|as|than|but
c2_correl|Not only does she work full-time, ___ she also looks after her parents.|but|as|than
c2_correl|Neither my brother ___ my sister lives nearby.|nor|or|as
c2_correl|I'd rather stay in ___ go out tonight.|than|as|but
c2_correl|Whether it rains ___ not, we're going to the park.|or|nor|as
c2_correl|The problem is not so much the noise ___ the smell.|as|than|but
c2_correl|Both my parents ___ my grandparents live in the same town.|and|nor|or
c2_correl|He is not so much a neighbour ___ a friend.|as|than|but
c2_correl|Not so much the rent ___ the long commute made us move.|as|than|but rather than
c2_but_for|___ for my neighbour, I would have been locked out all night.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for the kids, we would move abroad.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the smoke alarm, the fire would have spread.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for the noise, this would be the perfect flat.|Were it not|If it would not be|Had it not be
c2_but_for|___ for my mother's help, I couldn't have managed.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for the commute, I would love my job.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the umbrella, we would have got soaked.|Had it not been|If it would not have been|Were it not have been
c2_but_for|___ for the price, we would buy this house.|Were it not|If it would not be|Had it not be
c2_the_more|The more you save, ___.|the sooner you can buy a house|the sooner can you buy a house|sooner you can buy a house
c2_the_more|The bigger the house, ___.|the more time it takes to clean|the more time takes it to clean|more time it takes to clean
c2_the_more|The more I sleep, ___.|the better I feel|the better feel I|better I feel
c2_the_more|The closer you live to work, ___.|the less time you waste|the less time waste you|less time you waste
c2_the_more|The older I get, ___.|the more I appreciate my family|the more appreciate I my family|more I appreciate my family
c2_the_more|The longer we wait, ___.|the harder it will be|the harder will it be|harder it will be
c2_the_more|The more friends you have, ___.|the happier you are|the happier are you|happier you are
c2_the_more|The earlier we leave, ___.|the less traffic we'll find|the less traffic will we find|less traffic we'll find
c2_the_more|The tidier the house, ___.|the calmer I feel|the calmer feel I|calmer I feel
c2_agree|She is one of those people who ___ every birthday.|remember|remembers|is remembering|"Who" refers to "people" (plural), not to "one", so the verb is plural.
c2_agree|The furniture ___ very old.|is|are|have been|"Furniture" is uncountable, so the verb is singular.
c2_agree|The number of people living alone ___ increased.|has|have|are having|The subject is "the number", which is singular.
c2_agree|A number of neighbours ___ complained.|have|has|is|"A number of" means "several", so the verb is plural.
c2_agree|Neither my sister nor my parents ___ about the party.|know|knows|is knowing|With "neither ... nor", the verb agrees with the nearer subject ("my parents", plural).
c2_agree|Each of the flats ___ a balcony.|has|have|are having|"Each" is singular, so the verb is singular.
c2_agree|The news ___ terrible this morning.|was|were|have been|"News" is uncountable and takes a singular verb.
c2_agree|Two hundred dollars a week ___ a lot for groceries.|is|are|have been|An amount of money seen as one sum takes a singular verb.
c2_agree|Your advice ___ always useful.|is|are|have been|"Advice" is uncountable, so the verb is singular.
c2_agree|Not only my brother but also my cousins ___ coming.|are|is|has|With "not only ... but also", the verb agrees with the nearer subject ("my cousins", plural).
c2_high_time|It's high time we ___ a bigger flat.|found|find|will find
c2_high_time|It's time you ___ your room.|tidied|tidy|will tidy
c2_high_time|It's about time the landlord ___ the heating.|fixed|fixes|will fix
c2_high_time|It's high time the city ___ more parks.|built|builds|will build
c2_high_time|It's time we ___ home.|went|go|will go
c2_high_time|It's about time he ___ a job.|got|gets|will get
c2_high_time|It's high time they ___ married.|got|get|will get
c2_high_time|It's time the kids ___ to bed.|went|go|will go
c2_absolute|The party ___ over, we started cleaning.|being|was|been
c2_absolute|Weather ___, we'll have lunch in the garden.|permitting|permits|permitted
c2_absolute|Dinner ___, the family sat down to watch a film.|finished|was finished|finishing
c2_absolute|The guests ___ left, we finally relaxed.|having|had|have
c2_absolute|All things ___, it was a lovely day.|considered|consider|considering
c2_absolute|Time ___, we'll visit Grandma too.|permitting|permits|permitted
c2_absolute|The shops ___ closed, we ate what we had at home.|being|were|been
c2_absolute|The house ___, they moved to Spain.|sold|was sold|selling
c2_absolute|Other things ___ equal, we'd prefer a flat near the park.|being|are|been
# ── extras ──
a1_there|There ___ a cat in the garden.|is|are|am
a1_there|There ___ two bathrooms in our flat.|are|is|be
a2_past|We ___ the whole house last weekend.|cleaned|clean|cleaning
a2_past|My parents ___ to this town in 1998.|moved|move|moving
b2_wish|I wish my flat ___ quieter.|were|will be|is
b2_wish|I wish I ___ a bigger kitchen.|had|will have|have
b2_causative|We're having our windows ___ tomorrow.|cleaned|clean|to clean
`;

const reading = `
R1|Sign in a building: "Lift out of order. Please use the stairs." How can you go upstairs?|By the stairs|By the lift|You can't go upstairs.|The sign tells you to use the stairs.|The lift is "out of order".|The stairs are available.
R1|Note on a door: "Back in 15 minutes." What does this mean?|The person will return soon.|The shop is closed all day.|The person has gone home.|"Back in 15 minutes" means they will return soon.|It is only for 15 minutes.|They will come back.
R1|Sign in a park: "Please keep off the grass." What should you do?|Not walk on the grass|Sit on the grass|Cut the grass|"Keep off the grass" means don't walk on it.|You should not sit on it.|Cutting is not mentioned.
R1|Bus sign: "Next bus: 10 minutes." When will the next bus come?|In 10 minutes|Now|Tomorrow|The sign says the next bus comes in 10 minutes.|It's not here yet.|It comes today.
R1|Supermarket sign: "Buy one, get one free." If you buy one cake, how many do you get?|Two|One|Three|You buy one and get another one free: two in total.|You get an extra one.|Only one is free.
R1|Note on the fridge: "Don't forget: Dentist, Thursday 4 p.m." What is on Thursday?|A dentist appointment|A party|Shopping|The note is about the dentist.|A party is not mentioned.|Shopping is not mentioned.
R1|Building notice: "Rubbish collection: Mondays and Thursdays." When is the rubbish collected?|Twice a week|Every day|Only on Fridays|Mondays and Thursdays are two days a week.|Only two days.|Friday is not mentioned.
R1|Sign at a launderette: "Last wash: 9 p.m." Can you start a wash at 9:30?|No|Yes|Only on weekends|The last wash is at 9 p.m.|9:30 is too late.|Weekends are not mentioned.
R1|Text message: "Running late. Start dinner without me." What does the person want?|The others to eat without waiting.|To cancel dinner.|Someone to pick them up.|"Start dinner without me" means don't wait.|Dinner is not cancelled.|A lift is not mentioned.
R1|Sign at a library: "Quiet please. Phones on silent." What should you do?|Be quiet and silence your phone.|Talk on the phone.|Play music.|The sign asks for quiet and phones on silent.|Phone calls are not appropriate.|Music would be noisy.
R2|Message from a neighbour: "I'll be away next week. Could you water my plants? The key is under the mat." What does the neighbour ask?|To water the plants|To feed the cat|To clean the flat|The neighbour asks you to water the plants.|A cat is not mentioned.|Cleaning is not mentioned.
R2|Email from the building manager: "The water will be turned off on Tuesday from 9 a.m. to 1 p.m. for repairs." When will there be no water?|Tuesday morning|All day Tuesday|Every Tuesday|Water will be off from 9 a.m. to 1 p.m.|Only in the morning.|Only this Tuesday.
R2|Message from a friend: "The film starts at 8, so let's meet at the cinema at 7:45. I'll buy the tickets." What will the friend do?|Buy the tickets|Meet at 8:15|Cook dinner|The friend says "I'll buy the tickets".|They will meet at 7:45.|Dinner is not mentioned.
R2|Note from a parent: "Lunch is in the fridge. Heat it for 2 minutes. Don't forget to feed the dog!" What must the child remember?|To feed the dog|To cook a new lunch|To walk the dog|The note says "Don't forget to feed the dog!"|Lunch is already in the fridge.|Walking is not mentioned.
R2|Email from a school: "Tomorrow the school will close at noon because of the storm. Please pick up your children at 12." What should parents do?|Collect their children at noon.|Keep their children at home all week.|Pick up their children at the usual time.|The school closes at noon, so parents must come at 12.|Only tomorrow is affected.|The time is earlier than usual.
R2|Message from a landlord: "The rent will increase by 5% from January. Please update your bank transfer." What should the tenant do?|Change the payment amount.|Move out in January.|Pay 5% less.|"Update your bank transfer" means change the amount.|Moving is not mentioned.|The rent will go up, not down.
R2|Message from a delivery company: "We tried to deliver your parcel today. You can collect it at the post office from tomorrow." Where is the parcel?|At the post office from tomorrow|With a neighbour|Still in the truck forever|You can collect it at the post office.|A neighbour is not mentioned.|It will be at the post office.
R2|Email from a gym: "Your membership expires on 31 May. Renew before then for a 10% discount." How can you get the discount?|Renew before 31 May.|Renew in June.|Cancel your membership.|The discount is for renewing before the expiry date.|June is too late.|Cancelling gives no discount.
R2|Note from a roommate: "I've taken your umbrella. Mine is broken. I'll bring it back tonight." Why did the roommate take the umbrella?|Her own umbrella is broken.|She lost hers.|She wanted to buy one.|"Mine is broken" explains it.|She didn't say she lost it.|Buying is not mentioned.
R2|Message: "The party is now at Lucas's house, not at the restaurant. Same time." What changed?|The place of the party|The time of the party|The day of the party|Only the place changed; "same time".|The time is the same.|The day is not mentioned.
R3|"We moved to the suburbs. The city was exciting, but we needed more space for the kids." Why did they move?|They needed more space.|The city was boring.|They lost their jobs.|"But we needed more space" gives the reason.|The city was "exciting".|Jobs are not mentioned.
R3|"I was late for work. My alarm went off, but I turned it off and fell asleep again." Why was the writer late?|They went back to sleep.|The alarm didn't work.|The bus was late.|The alarm worked, but the writer fell asleep again.|"My alarm went off."|The bus is not mentioned.
R3|"The shop on our corner closed. It had loyal customers, but the rent became too high." Why did the shop close?|The rent was too high.|It had no customers.|The owner retired.|"But the rent became too high" gives the reason.|It "had loyal customers".|Retirement is not mentioned.
R3|"We don't use the car much anymore. It still works, but there is a new metro station near our house." Why don't they use the car much?|A metro station opened nearby.|The car is broken.|Petrol is too expensive.|"But there is a new metro station" explains it.|"It still works."|Petrol is not mentioned.
R3|"My plants died while I was on holiday. My neighbour watered them, but she put them in the sun all day." Why did the plants die?|They got too much sun.|Nobody watered them.|It was too cold.|The neighbour watered them but left them in the sun.|The neighbour "watered them".|Cold is not mentioned.
R3|"Our electricity bill went down. Prices didn't change; we just started turning off lights we weren't using." Why did the bill go down?|They used less electricity.|Prices went down.|They moved house.|Turning off unused lights reduced consumption.|"Prices didn't change."|Moving is not mentioned.
R3|"The children were tired at school. They went to bed on time, but the neighbours had a loud party until 2 a.m." Why were the children tired?|A party kept them awake.|They went to bed late.|They were ill.|The loud party until 2 a.m. kept them awake.|They "went to bed on time".|Illness is not mentioned.
R3|"I stopped buying coffee on the way to work. It wasn't the price; the queue was always too long." Why did the writer stop?|The queue was too long.|The coffee was too expensive.|The café closed.|"The queue was always too long."|"It wasn't the price."|Closing is not mentioned.
R3|"Our street is much quieter now. There are still many cars, but they built a new road that takes the trucks away from the centre." Why is the street quieter?|Trucks use a new road.|There are fewer cars.|People moved away.|The new road "takes the trucks away".|"There are still many cars."|Moving away is not mentioned.
R3|"Ana finally got her driving licence. She had failed twice, not because of her driving, but because she was too nervous." Why did Ana fail before?|She was too nervous.|She drove badly.|She was late for the test.|"But because she was too nervous" gives the reason.|"Not because of her driving."|Being late is not mentioned.
R4|A friend said, "I'm over the moon about the new flat!" What does she mean?|She is very happy about it.|The flat is very high.|She doesn't like it.|"Over the moon" means extremely happy.|The idiom is not about height.|It means the opposite.
R4|A neighbour said, "Let's keep in touch." What does he mean?|Let's stay in contact.|Let's touch the wall.|Let's not talk again.|"Keep in touch" means stay in contact.|It's not literal.|It means the opposite.
R4|A colleague said, "I'm going to call it a day." What does he mean?|He is going to stop working for today.|He is going to phone someone.|He will work all night.|"Call it a day" means stop working.|It's not about phoning.|It means the opposite.
R4|A friend said, "It's raining cats and dogs." What does she mean?|It's raining very heavily.|Animals are falling from the sky.|It's a sunny day.|The idiom means very heavy rain.|It's not literal.|It means rain, not sun.
R4|Your mother said, "Make yourself at home." What does she mean?|Relax and feel comfortable.|Build a new house.|Go home now.|"Make yourself at home" invites someone to relax.|It's not literal.|It means stay and be comfortable.
R4|A friend said, "I'm broke until payday." What does he mean?|He has no money until he is paid.|He has broken something.|He is very rich.|"Broke" means having no money.|It's not about breaking things.|It means the opposite.
R4|A neighbour said, "The new family next door seems down-to-earth." What does she mean?|They seem practical and friendly.|They live in the basement.|They seem arrogant.|"Down-to-earth" means practical and unpretentious.|It's not literal.|It means the opposite.
R4|A friend said, "Let's play it by ear this weekend." What does he mean?|Let's decide later, without a plan.|Let's play music.|Let's make a detailed plan.|"Play it by ear" means decide as things happen.|It's not about music here.|It means the opposite.
R4|Your sister said, "It's a piece of cake." What does she mean?|It's very easy.|It's a dessert.|It's very difficult.|"A piece of cake" means very easy.|It's not literal here.|It means the opposite.
R4|A colleague said, "I'll sleep on it." What does she mean?|She will think about it before deciding.|She is tired.|She will decide immediately.|"Sleep on it" means take time to decide.|It's not about being tired.|It means the opposite.
R5|"The estate agent described the flat as 'cosy', which, as we discovered, meant we could touch both walls at once." What does the writer suggest?|The flat was very small.|The flat was very comfortable.|The flat was very large.|Touching both walls shows "cosy" was a polite word for tiny.|The writer is being ironic about the word "cosy".|The flat was the opposite of large.
R5|"Although the new shopping centre has created jobs, many small shops in the old town have since closed." What can be inferred?|The shopping centre may have hurt small businesses.|Small shops are doing better.|The shopping centre has no shops.|The contrast suggests small shops closed after the centre opened.|The text says they closed.|It "has created jobs", so it has shops.
R5|"Officially, the building is pet-free; in practice, you hear dogs barking on every floor." What does the writer suggest?|The rule is not followed.|There are no pets in the building.|The building has a pet shop.|"In practice" contrasts with the official rule: there are dogs everywhere.|Barking shows there are pets.|A pet shop is not mentioned.
R5|"Had we checked the heating before signing the contract, we wouldn't have spent the whole winter in coats." What can be inferred?|They didn't check, and the heating didn't work well.|They checked the heating carefully.|The winter was warm.|The third conditional shows they didn't check, and the heating failed.|The conditional implies they didn't check.|They needed coats indoors.
R5|"My grandmother complains that families no longer eat together, yet she watches TV during every meal." What does the writer imply?|The grandmother does the thing she criticises.|The grandmother always eats with the family.|Families eat together more now.|"Yet" shows the grandmother is inconsistent.|Watching TV during meals is not eating together.|The writer doesn't say this.
R5|"The city promised more buses, but the new timetable simply spreads the same number of buses over more routes." What does the writer suggest?|There aren't really more buses.|There are many more buses now.|The buses are faster.|Spreading the same buses over more routes means no increase.|The number is the same.|Speed is not mentioned.
R5|"Few people read the building rules, which is why the same arguments about noise happen every month." What is implied?|If people read the rules, there would be fewer arguments.|Everyone knows the rules well.|There are no rules about noise.|"Which is why" links not reading the rules to the repeated arguments.|"Few people read" them.|The arguments are about the rules on noise.
R5|"The 'quick' online form took me two hours, three phone calls and a visit to the office." What is the writer's point?|The process was not quick at all.|The form was very quick.|The writer enjoyed the process.|The long list of steps contradicts the word "quick".|The writer suggests the opposite.|The tone is critical.
R5|"Prices in the neighbourhood have doubled since the new metro line opened, much to the delight of owners and the despair of tenants." What can be inferred?|Owners benefit while renters struggle.|Everyone is happy about the prices.|Prices have fallen.|"Delight of owners" and "despair of tenants" show different effects.|Tenants are in "despair".|Prices "have doubled".
R5|"We bought a dishwasher to save time, and now we spend it arguing about who should empty it." What is the writer's point?|The dishwasher didn't really solve the problem.|The dishwasher is broken.|The family never argues.|The time saved is now used for arguments, which is ironic.|Nothing suggests it is broken.|They argue about emptying it.
`;

export const COTIDIANO: ThemeBank = {
  id: 'cotidiano',
  title: 'Vida cotidiana',
  subtitle: 'Casa, família, vizinhos e rotina',
  icon: 'home-outline',
  grammar,
  reading,
};
