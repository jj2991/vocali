/**
 * Tema: Culinária mundial. Formato das linhas: ver themes/trabalho.ts.
 */
import type { ThemeBank } from '../../types';

const grammar = `
# ── A1 ──
a1_be|I ___ a vegetarian.|am|is|are
a1_be|This soup ___ very hot.|is|am|are
a1_be|The tomatoes ___ fresh.|are|is|am
a1_be|We ___ hungry.|are|is|am
a1_be|Sushi ___ from Japan.|is|are|am
a1_be|The plates ___ in the cupboard.|are|is|am
a1_be|My grandmother ___ a great cook.|is|are|am
a1_be|You ___ the best baker in town!|are|is|am
a1_be|I ___ allergic to nuts.|am|is|are
a1_ps3|My father ___ dinner on Sundays.|cooks|cook|cooking
a1_ps3|She ___ coffee every morning.|drinks|drink|drinking
a1_ps3|The chef ___ fresh fish every day.|buys|buy|buying
a1_ps3|This restaurant ___ at 7 p.m.|opens|open|opening
a1_ps3|My brother ___ spicy food.|loves|love|loving
a1_ps3|The baker ___ bread at 4 a.m.|makes|make|making
a1_ps3|Paella ___ rice and seafood.|has|have|having|"Have" is irregular: with he/she/it it becomes "has".
a1_ps3|My son ___ vegetables.|hates|hate|hating
a1_ps3|The waiter ___ the menu to the table.|brings|bring|bringing
a1_neg|My sister ___ eat meat.|doesn't|don't|isn't
a1_neg|We ___ have any eggs.|don't|doesn't|aren't
a1_neg|This cake ___ sweet enough.|isn't|doesn't|don't
a1_neg|I ___ like olives.|don't|doesn't|not
a1_neg|The restaurant ___ open on Mondays.|isn't|doesn't|don't
a1_neg|They ___ drink alcohol.|don't|doesn't|aren't
a1_neg|He ___ cook very often.|doesn't|don't|isn't
a1_neg|These apples ___ ripe.|aren't|don't|doesn't
a1_do|___ you like Indian food?|Do|Does|Are
a1_do|___ the soup have meat in it?|Does|Do|Is
a1_do|___ the pizza ready?|Is|Does|Do
a1_do|___ they vegetarians?|Are|Do|Does
a1_do|___ your mother make her own pasta?|Does|Do|Is
a1_do|___ you want some dessert?|Do|Does|Are
a1_do|___ this dish spicy?|Is|Does|Do
a1_do|___ we need more flour?|Do|Does|Are
a1_article|I'd like ___ orange juice, please.|an|a|many
a1_article|Can I have ___ sandwich?|a|an|many
a1_article|I eat ___ egg every morning.|an|a|some
a1_article|She is ___ excellent cook.|an|a|many
a1_article|We need ___ big pot for the soup.|a|an|some
a1_article|He's ___ Italian chef.|an|a|many
a1_article|Add ___ onion and two carrots.|an|a|many
a1_article|There's ___ new bakery near my house.|a|an|some
a1_prep_time|We have lunch ___ 1 p.m.|at|on|in
a1_prep_time|The market is open ___ Saturdays.|on|at|in
a1_prep_time|Strawberries are cheap ___ summer.|in|on|at
a1_prep_time|I never drink coffee ___ night.|at|in|on
a1_prep_time|We eat turkey ___ Christmas Day.|on|at|in
a1_prep_time|The restaurant opened ___ 2015.|in|on|at
a1_prep_time|I bake bread ___ the morning.|in|at|on
a1_prep_time|Dinner is ___ eight o'clock.|at|in|on
a1_possessive|This is ___ favourite recipe.|my|mine|me
a1_possessive|Is this coffee ___ or mine?|yours|your|you
a1_possessive|The chocolate cake is ___. She made it.|hers|her|she
a1_possessive|We love ___ grandmother's cooking.|our|ours|us
a1_possessive|The chefs are in ___ kitchen.|their|theirs|them
a1_possessive|Can you pass ___ the salt, please?|me|my|mine
a1_possessive|Pedro makes ___ own bread.|his|him|he
a1_possessive|The restaurant is famous for ___ desserts.|its|it's|them
a1_there|There ___ some milk in the fridge.|is|are|am
a1_there|There ___ three eggs in the box.|are|is|am
a1_there|There ___ a good pizzeria on this street.|is|are|be
a1_there|There ___ many spices in Indian food.|are|is|am
a1_there|___ there any sugar?|Is|Are|Am
a1_there|There ___ two vegetarian dishes on the menu.|are|is|be
a1_there|___ there any tables free?|Are|Is|Am
a1_there|There ___ a lot of cheese on this pizza.|is|are|am
a1_this|___ cookies here are delicious.|These|This|That
a1_this|Can I try ___ cake here?|this|these|those
a1_this|What are ___ fruits over there?|those|that|this
a1_this|___ restaurant over there is very good.|That|Those|These
a1_this|___ is my favourite dish.|This|These|Those
a1_this|Are ___ tomatoes here organic?|these|this|that
a1_this|I want ___ red apples over there.|those|that|this
a1_this|___ knife here is very sharp. Be careful.|This|These|Those
a1_can|I ___ Thai food.|can cook|can cooks|can to cook
a1_can|She ___ a cake without a recipe.|can make|can makes|can to make
a1_can|You ___ the vegetables now.|can add|can adds|can to add
a1_can|He ___ with chopsticks.|can eat|can eats|can to eat
a1_can|We ___ pizza at home.|can order|can orders|can ordering
a1_can|You ___ the dough in the fridge.|can keep|can keeps|can to keep
a1_can|My son ___ eggs.|can fry|can fries|can to fry
a1_can|They ___ fresh fish at the market.|can buy|can buys|can buying
a1_plural|I need two ___.|potatoes|potato|potatos
a1_plural|Add three ___ of salt.|spoons|spoon|spoones
a1_plural|We bought six ___.|tomatoes|tomato|tomatos
a1_plural|She cut the bread with two ___.|knives|knife|knifes
a1_plural|There are five ___ in this recipe.|ingredients|ingredient|ingredientes
a1_plural|I want two ___ of coffee.|cups|cup|cupes
a1_plural|We need four ___ for the salad.|peaches|peach|peachs
a1_plural|The restaurant has ten ___.|tables|table|tabls
a1_wh|___ is your favourite food? — Pizza.|What|Where|Who
a1_wh|___ is the kitchen? — Downstairs.|Where|When|Who
a1_wh|___ eggs do we need? — Four.|How many|How much|How old
a1_wh|___ is the menu of the day? — Twenty reais.|How much|How many|Who
a1_wh|___ made this cake? — My aunt.|Who|What|Where
a1_wh|___ do you have dinner? — At eight.|What time|Where|Who
a1_wh|___ do you make rice? — With water, oil and salt.|How|Where|Who
a1_wh|___ don't you eat meat? — Because I'm vegetarian.|Why|When|Where
a1_wh|___ is the market open? — On Wednesdays.|When|Where|Who
# ── A2 ──
a2_pc|Look! The chef ___ the pizza in the air.|is throwing|throws|throwing
a2_pc|Don't come in! I ___ a surprise cake.|am making|make|making
a2_pc|Listen! The water ___.|is boiling|boils|boiling
a2_pc|At the moment, my mum ___ lunch.|is preparing|prepares|preparing
a2_pc|Right now, the waiters ___ the tables.|are setting|set|setting
a2_pc|Smell that! Someone ___ bread.|is baking|bakes|baking
a2_pc|Be careful! The oil ___ very hot.|is getting|gets|getting
a2_pc|I can't talk now; I ___ the dishes.|am washing|wash|washing
a2_past|Last night, we ___ at a Mexican restaurant.|ate|eat|have eaten
a2_past|I ___ my first cake when I was ten.|baked|bake|have baked
a2_past|She ___ sushi for the first time in 2020.|tried|tries|has tried
a2_past|They ___ a cooking class last weekend.|took|take|have taken
a2_past|We ___ fresh fish at the market yesterday.|bought|buy|have bought
a2_past|He ___ the soup two hours ago.|made|makes|has made
a2_past|I ___ too much chocolate last Christmas.|ate|eat|have eaten
a2_past|My grandmother ___ me how to make bread in 2015.|taught|teaches|has taught
a2_did|Did you ___ the salad?|like|liked|liking
a2_did|She didn't ___ enough salt.|add|added|adding
a2_did|Did they ___ a table for tonight?|book|booked|booking
a2_did|I didn't ___ the recipe carefully.|follow|followed|following
a2_did|Did he ___ the oven?|turn on|turned on|turning on
a2_did|We didn't ___ dessert.|order|ordered|ordering
a2_did|What did you ___ for breakfast?|have|had|having
a2_did|Did the waiter ___ the bill?|bring|brought|bringing
a2_comp|This curry is ___ than the last one.|spicier|spiciest|more spicier
a2_comp|Fruit is ___ than chocolate.|healthier|healthiest|more healthier
a2_comp|Homemade bread is ___ than supermarket bread.|better|best|gooder
a2_comp|This restaurant is ___ than the one next door.|more expensive|most expensive|expensiver
a2_comp|Brown rice takes ___ to cook than white rice.|longer|longest|more longer
a2_comp|Italian coffee is ___ than American coffee.|stronger|strongest|more stronger
a2_comp|Fish is ___ to cook than meat.|easier|easiest|more easier
a2_comp|This sauce is ___ than mine.|tastier|tastiest|more tastier
a2_comp|The new menu is ___ than the old one.|more interesting|most interesting|interestinger
a2_super|This is the ___ pizza in the city.|best|better|goodest
a2_super|Durian is the ___ fruit I've ever smelled.|strangest|stranger|most strange
a2_super|That was the ___ meal of my life.|worst|worse|baddest
a2_super|It's the ___ restaurant in town.|oldest|older|most old
a2_super|Saffron is one of the ___ spices in the world.|most expensive|more expensive|expensivest
a2_super|This is the ___ cake I've ever made.|biggest|bigger|most big
a2_super|Rice is one of the ___ foods in the world.|most important|more important|importantest
a2_super|She makes the ___ chocolate cookies.|nicest|nicer|most nice
a2_modal|You ___ wash your hands before cooking. It's essential.|must|might|would
a2_modal|You ___ eat that mushroom! It's poisonous.|mustn't|don't have to|might
a2_modal|The soup is a bit bland. You ___ add some salt.|should|mustn't|can't
a2_modal|I'm not sure, but there ___ be some cheese left.|might|must|mustn't
a2_modal|___ you pass me the pepper, please?|Could|Must|Mustn't
a2_modal|My grandma ___ cook for twenty people. She's amazing.|can|must|should
a2_modal|Restaurant staff ___ wear gloves. It's the rule.|must|might|would
a2_modal|We ___ try the new Thai place tonight, but I'm not sure.|might|must|mustn't
a2_going_to|I ___ a cake for her birthday.|am going to bake|am going bake|going to bake
a2_going_to|We ___ Japanese food tonight.|are going to have|are going have|going to have
a2_going_to|She ___ a cooking course in Italy.|is going to take|is going take|going to take
a2_going_to|They ___ a new restaurant downtown.|are going to open|are going open|going to open
a2_going_to|He ___ the fish on the barbecue.|is going to grill|is going grill|going to grill
a2_going_to|I ___ less sugar this year.|am going to eat|am going eat|going to eat
a2_going_to|We ___ lasagne for dinner.|are going to make|are going make|going to make
a2_going_to|My dad ___ a vegetable garden.|is going to start|is going start|going to start
a2_pastcont|I ___ dinner when the phone rang.|was cooking|am cooking|were cooking
a2_pastcont|We ___ lunch when it started to rain.|were having|are having|was having
a2_pastcont|She ___ onions when she cut her finger.|was chopping|is chopping|were chopping
a2_pastcont|They ___ in the kitchen when the power went off.|were working|are working|was working
a2_pastcont|At 7 p.m. yesterday, he ___ the table.|was setting|is setting|were setting
a2_pastcont|The guests ___ when the cake arrived.|were singing|are singing|was singing
a2_pastcont|I ___ the cake when the dog ate the cookies.|was decorating|am decorating|were decorating
a2_pastcont|We ___ for a table when we saw our teacher.|were waiting|are waiting|was waiting
a2_interrupt|While I was frying the eggs, the smoke alarm ___ off.|went|goes|has gone
a2_interrupt|We were eating dessert when the waiter ___ the glass.|dropped|drops|has dropped
a2_interrupt|While she was making soup, she ___ the salt with sugar.|confused|confuses|has confused
a2_interrupt|They were having dinner when the lights ___ out.|went|go|have gone
a2_interrupt|While he was cutting the bread, he ___ himself.|cut|cuts|has cut|"Cut" has the same form in the base and the past simple; here it is the past simple.
a2_interrupt|I was baking cookies when my friends ___.|arrived|arrive|have arrived
a2_interrupt|While we were shopping at the market, it ___ to rain.|began|begins|has begun
a2_interrupt|She was tasting the sauce when she ___ her tongue.|burned|burns|has burned
a2_quant|How ___ sugar do you want in your coffee?|much|many|a few
a2_quant|How ___ eggs are in the fridge?|many|much|a little
a2_quant|There isn't ___ bread left.|any|many|a few
a2_quant|I need ___ flour for this recipe.|some|any|many
a2_quant|Add ___ drops of lemon juice.|a few|a little|much
a2_quant|Put ___ olive oil in the pan.|a little|a few|many
a2_quant|Are there ___ vegetarian options?|any|much|a little
a2_quant|We don't have ___ time to cook tonight.|much|many|a few
a2_quant|There are ___ good restaurants in this town; most are bad.|few|little|much
a2_quant|Can I have ___ cheese on my pasta?|some|many|a few
a2_adv|Stir the sauce ___.|slowly|slow|slowness
a2_adv|She cooks really ___.|well|good|goodness
a2_adv|Cut the onions ___.|carefully|careful|care
a2_adv|The waiter served us very ___.|quickly|quick|quickness
a2_adv|He decorated the cake ___.|beautifully|beautiful|beauty
a2_adv|The children ate their vegetables ___.|happily|happy|happiness
a2_adv|Heat the milk ___.|gently|gentle|gentleness
a2_adv|Please speak ___; the baby is sleeping in the kitchen.|quietly|quiet|quietness
a2_to_inf|I want ___ to cook Thai food.|to learn|learn|learning
a2_to_inf|We decided ___ a pizza.|to order|order|ordering
a2_to_inf|She hopes ___ her own bakery.|to open|open|opening
a2_to_inf|Would you like ___ some wine?|to try|try|trying
a2_to_inf|I need ___ some eggs.|to buy|buy|buying
a2_to_inf|They plan ___ a barbecue on Saturday.|to have|have|having
a2_to_inf|He promised ___ the dishes.|to wash|wash|washing
a2_to_inf|My mother agreed ___ me her secret recipe.|to teach|teach|teaching
# ── B1 ──
b1_since_for|I haven't eaten meat ___ 2019.|since|for|during
b1_since_for|The restaurant has been open ___ fifty years.|for|since|during
b1_since_for|She has worked as a chef ___ she left school.|since|for|during
b1_since_for|The bread has been in the oven ___ twenty minutes.|for|since|ago
b1_since_for|We haven't been to that café ___ last summer.|since|for|ago
b1_since_for|He has been a vegetarian ___ ten years.|for|since|ago
b1_since_for|I've been on a diet ___ January.|since|for|during
b1_since_for|They have run the bakery ___ a long time.|for|since|ago
b1_pp|I ___ Ethiopian food yet.|haven't tried|don't try|didn't tried
b1_pp|She ___ the cake already.|has baked|bakes|did baked
b1_pp|We ___ three new recipes so far this week.|have tested|test|did tested
b1_pp|They ___ dinner yet.|haven't finished|don't finish|didn't finished
b1_pp|He ___ in five different restaurants so far.|has worked|works|did worked
b1_pp|I ___ this dish before. It's delicious.|have eaten|eat|did ate
b1_pp|The chef ___ the menu yet.|hasn't changed|doesn't change|didn't changed
b1_pp|We ___ all the cookies already!|have eaten|eat|did eaten
b1_first_cond|If you add too much salt, the soup ___ terrible.|will taste|would tasted|had tasted
b1_first_cond|If we leave the milk out, it ___ sour.|will go|would went|had gone
b1_first_cond|If you don't stir the rice, it ___.|will burn|would burned|had burned
b1_first_cond|If she likes the recipe, she ___ it again.|will make|would made|had made
b1_first_cond|If the restaurant is full, we ___ somewhere else.|will go|would went|had gone
b1_first_cond|If you put the cake in now, it ___ ready at six.|will be|would been|had been
b1_first_cond|If they order now, the food ___ in twenty minutes.|will arrive|would arrived|had arrived
b1_first_cond|If I find fresh fish, I ___ ceviche.|will make|would made|had made
b1_first_if|If the water ___, add the pasta.|boils|will boil|boiled
b1_first_if|We will eat outside if it ___ sunny.|is|will be|was
b1_first_if|If you ___ the dough tonight, it will be ready tomorrow.|make|will make|made
b1_first_if|I'll make a salad if we ___ enough tomatoes.|have|will have|had
b1_first_if|If the sauce ___ too thick, add some water.|gets|will get|got
b1_first_if|If they ___ late, we'll start without them.|arrive|will arrive|arrived
b1_first_if|If you ___ this cheese, you'll love it.|try|will try|tried
b1_first_if|The bread won't rise unless you ___ yeast.|add|will add|added
b1_passive_pres|Pasta ___ from flour and water.|is made|makes|is making
b1_passive_pres|Coffee ___ in many countries in Africa.|is grown|grows|is growing
b1_passive_pres|Fresh bread ___ here every morning.|is baked|bakes|is baking
b1_passive_pres|In Japan, rice ___ with almost every meal.|is eaten|eats|is eating
b1_passive_pres|The vegetables ___ from local farms.|are bought|buy|are buying
b1_passive_pres|Tea ___ with milk in England.|is often served|often serves|is often serving
b1_passive_pres|These cheeses ___ for two years.|are aged|age|are aging
b1_passive_pres|The dishes ___ by hand in this restaurant.|are washed|wash|are washing
b1_passive_past|This recipe ___ by my grandmother.|was created|created|was creating
b1_passive_past|The cake ___ in less than an hour.|was eaten|ate|was eating
b1_passive_past|The restaurant ___ in 1920.|was opened|opened|was opening
b1_passive_past|The dishes ___ after the party.|were washed|washed|were washing
b1_passive_past|The pizza ___ to the wrong address.|was delivered|delivered|was delivering
b1_passive_past|The chef ___ for his excellent food.|was praised|praised|was praising
b1_passive_past|Potatoes ___ to Europe from South America.|were brought|brought|were bringing
b1_passive_past|All the bread ___ before noon.|was sold|sold|was selling
b1_relative|The chef ___ cooked this dish is from Peru.|who|which|whose
b1_relative|This is the market ___ I buy fresh fish.|where|which|who
b1_relative|The cake ___ you made was delicious.|which|who|whose
b1_relative|I know a woman ___ restaurant won a prize.|whose|who|which
b1_relative|I remember the day ___ I first tried sushi.|when|which|who
b1_relative|The waiter ___ served us was very friendly.|who|which|whose
b1_relative|The knife ___ I use is very sharp.|which|who|where
b1_relative|That's the café ___ they make the best croissants.|where|which|who
b1_relative|He's the baker ___ bread is famous in the city.|whose|who|which
b1_second_cond|If I had more time, I ___ every day.|would cook|will cook|cooked
b1_second_cond|If she lived in Italy, she ___ pasta every day.|would eat|will eat|ate
b1_second_cond|If we had a bigger kitchen, we ___ more dinner parties.|would have|will have|had
b1_second_cond|If I were a chef, I ___ a vegetarian restaurant.|would open|will open|opened
b1_second_cond|If he knew how to cook, he ___ less money on food.|would spend|will spend|spent
b1_second_cond|If they sold cheaper food, more students ___ there.|would eat|will eat|ate
b1_second_cond|If I were you, I ___ the fish.|would order|will order|ordered
b1_second_cond|If we had an oven, we ___ our own bread.|would bake|will bake|baked
b1_indirect|Can you tell me what ___ in this dish?|is|does it have|has it|"Is" here goes with "what": What is in this dish? → Can you tell me what is in this dish?
b1_indirect|Do you know where ___ fresh herbs?|I can buy|can I buy|buy I can
b1_indirect|She asked me how ___ the sauce.|I had made|had I made|made I
b1_indirect|I wonder what time ___.|the restaurant closes|does the restaurant close|closes the restaurant
b1_indirect|Could you tell me how long ___ the rice?|I should cook|should I cook|cook I should
b1_indirect|I don't know why ___ salt in the cake.|she put|did she put|put she
b1_indirect|The customer asked if ___ gluten-free options.|we had|did we have|had we
b1_indirect|Do you know how much ___?|this cheese costs|does this cheese cost|costs this cheese
b1_prep_ing|I'm interested in ___ Korean food.|learning about|learn about|to learn about
b1_prep_ing|She is good at ___ desserts.|making|make|to make
b1_prep_ing|Thanks for ___ dinner.|cooking|cook|to cook
b1_prep_ing|He left the kitchen without ___ the stove.|turning off|turn off|to turn off
b1_prep_ing|I'm thinking about ___ a bakery.|opening|open|to open
b1_prep_ing|Before ___ the chicken, wash your hands.|cutting|cut|to cut
b1_prep_ing|After ___ the cake, let it cool.|baking|bake|to bake
b1_prep_ing|We're tired of ___ fast food.|eating|eat|to eat
b1_used_to|I used to ___ a lot of sweets.|eat|eating|ate
b1_used_to|My grandmother used to ___ her own butter.|make|making|made
b1_used_to|There used to ___ a bakery on this corner.|be|being|was
b1_used_to|Did you use to ___ vegetables as a child?|like|liking|liked
b1_used_to|He didn't use to ___ coffee.|drink|drinking|drank
b1_used_to|We used to ___ dinner together every night.|have|having|had
b1_used_to|This café used to ___ the best cakes in town.|sell|selling|sold
b1_used_to|I used to ___ fish, but now I love it.|hate|hating|hated
b1_linkers|I didn't eat the soup ___ it was too spicy.|because|although|despite
b1_linkers|The restaurant was full, ___ we ordered takeaway.|so|because|although
b1_linkers|She ate the cake ___ she was on a diet.|although|because|despite
b1_linkers|You can't make bread ___ you have yeast.|unless|because|so
b1_linkers|We stayed home ___ the rain.|because of|because|although
b1_linkers|___ the price, the restaurant is always full.|Despite|Although|Because
b1_linkers|I like cooking, ___ I hate washing up.|but|so|because
b1_linkers|The dish looked strange. ___, it tasted wonderful.|However|Although|Because
b1_necessity|You ___ peel the potatoes; the skin is good for you.|don't have to|mustn't|couldn't
b1_necessity|You ___ give chocolate to dogs. It can kill them.|mustn't|don't have to|couldn't
b1_necessity|She ___ cook tonight; we're eating out.|doesn't have to|mustn't|couldn't
b1_necessity|Customers ___ bring their own drinks. It's not allowed.|mustn't|don't have to|didn't have to
b1_necessity|We ___ book a table; it's never busy.|don't have to|mustn't|must
b1_necessity|I ___ cook last night because my husband did.|didn't have to|mustn't|don't have to
b1_necessity|Kitchen staff ___ touch food without gloves. It's a hygiene rule.|mustn't|don't have to|didn't have to
b1_necessity|He ___ buy bread; there's plenty at home.|doesn't have to|mustn't|must
# ── B2 ──
b2_past_perf|When we got to the restaurant, the kitchen ___.|had already closed|has already closed|already closes
b2_past_perf|I ___ never tasted mango before I went to Brazil.|had|have|do
b2_past_perf|By the time the guests arrived, she ___ everything.|had prepared|has prepared|prepares
b2_past_perf|He realised he ___ the sugar.|had forgotten|has forgotten|forgets
b2_past_perf|The cake was dry because I ___ it for too long.|had baked|have baked|bake
b2_past_perf|We weren't hungry because we ___ a big lunch.|had eaten|have eaten|eat
b2_past_perf|When I opened the fridge, I saw that someone ___ my yogurt.|had eaten|has eaten|eats
b2_past_perf|She told me she ___ in a famous restaurant in Paris.|had worked|has worked|works
b2_third_cond|If you had added more salt, the soup ___ better.|would have tasted|will have tasted|would taste
b2_third_cond|If we had booked, we ___ a table.|would have got|will have got|would get
b2_third_cond|She ___ the cake if she had followed the recipe.|wouldn't have burned|won't have burned|wouldn't burn
b2_third_cond|If I had known you were vegetarian, I ___ meat.|wouldn't have cooked|won't have cooked|wouldn't cook
b2_third_cond|If they hadn't left the milk out, it ___ sour.|wouldn't have gone|won't have gone|wouldn't go
b2_third_cond|We ___ ill if we had eaten that fish.|would have got|will have got|would get
b2_third_cond|If he had tasted the sauce, he ___ the mistake.|would have noticed|will have noticed|would notice
b2_third_cond|If you had called earlier, I ___ dinner for you.|would have saved|will have saved|would save
b2_deduction|The kitchen smells of smoke. Someone ___ something.|must have burned|must burn|must burning
b2_deduction|She ___ the whole cake; it was enormous!|can't have eaten|can't eat|can't eating
b2_deduction|The fridge is empty. The kids ___ everything.|must have eaten|must eat|must eating
b2_deduction|I can't find the recipe. I ___ it away.|might have thrown|might throw|might throwing
b2_deduction|This bread is very hard. It ___ in the oven too long.|must have been|must be|must being
b2_deduction|The soup tastes strange. He ___ the wrong spice.|may have used|may use|may using
b2_deduction|They ___ the restaurant; they were in another city.|can't have visited|can't visit|can't visiting
b2_deduction|She didn't eat the pie. She ___ hungry.|might not have been|might not be|might not being
b2_future_perf|By 8 p.m., I ___ dinner.|will have cooked|would cooking|have cooking
b2_future_perf|By the end of the course, you ___ fifty recipes.|will have learned|would learning|have learning
b2_future_perf|By the time you arrive, the cake ___.|will have cooled|would cooling|have cooling
b2_future_perf|By next year, the restaurant ___ for a century.|will have existed|would existing|have existing
b2_future_perf|By Sunday, we ___ all the leftovers.|will have eaten|would eating|have eating
b2_future_perf|By noon, the bakery ___ all its bread.|will have sold|would selling|have selling
b2_future_perf|By the time the guests leave, they ___ ten bottles of wine.|will have drunk|would drinking|have drinking
b2_future_perf|By tomorrow, the dough ___.|will have risen|would rising|have rising
b2_wish|I wish I ___ how to cook.|knew|will know|know
b2_wish|I wish this restaurant ___ cheaper.|were|will be|is
b2_wish|She wishes she ___ eat chocolate without feeling guilty.|could|will|can
b2_wish|We wish we ___ a bigger kitchen.|had|will have|have
b2_wish|I wish there ___ a good bakery near my house.|were|will be|is
b2_wish|He wishes he ___ more time to cook.|had|will have|has
b2_wish|They wish the market ___ open on Sundays.|were|will be|is
b2_wish|I wish my children ___ more vegetables.|ate|will eat|eat
b2_causative|We had the cake ___ by a professional baker.|made|make|making
b2_causative|She got her knives ___.|sharpened|sharpen|sharpening
b2_causative|They had the kitchen ___ last year.|renovated|renovate|renovating
b2_causative|I'm going to have the pizza ___ to my office.|delivered|deliver|delivering
b2_causative|He had the fish ___ by the chef.|cleaned|clean|cleaning
b2_causative|We got the oven ___ before the party.|repaired|repair|repairing
b2_causative|The restaurant had its menu ___ into English.|translated|translate|translating
b2_causative|I had my birthday cake ___ with flowers.|decorated|decorate|decorating
b2_despite|Despite ___ full, he ordered dessert.|being|he was|to be
b2_despite|Despite ___ the recipe, she made a mistake.|following|she followed|to follow
b2_despite|In spite of ___ very little, he gained weight.|eating|he ate|to eat
b2_despite|Despite ___ expensive, the restaurant is always full.|being|it is|to be
b2_despite|In spite of ___ no experience, he cooked a great dinner.|having|he had|to have
b2_despite|Despite ___ the table in advance, we waited an hour.|booking|we booked|to book
b2_despite|In spite of ___ tired, she baked cookies for everyone.|feeling|she felt|to feel
b2_despite|Despite ___ a vegetarian, he cooks meat for his family.|being|he is|to be
b2_gerund|I suggest ___ the fish; it's very fresh.|ordering|to order|order
b2_gerund|Do you mind ___ the onions?|chopping|to chop|chop
b2_gerund|You should avoid ___ too much sugar.|eating|to eat|eat
b2_gerund|Have you considered ___ a cooking class?|taking|to take|take
b2_gerund|She enjoys ___ new recipes.|trying|to try|try
b2_gerund|I recommend ___ the dough overnight.|resting|to rest|rest
b2_gerund|He admitted ___ the last piece of cake.|eating|to eat|eat
b2_gerund|They kept ___ about the slow service.|complaining|to complain|complain
b2_gerund|Have you finished ___ the vegetables?|washing|to wash|wash
b2_nondefining|Paella, ___ comes from Valencia, is made with rice.|which|that|what
b2_nondefining|My grandmother, ___ was born in Italy, makes amazing pasta.|who|that|which
b2_nondefining|The market, ___ we buy our vegetables, opens at 6 a.m.|where|which|that
b2_nondefining|Chef Ramos, ___ restaurant has two stars, will cook tonight.|whose|who|which
b2_nondefining|This cheese, ___ is aged for three years, is very strong.|which|that|what
b2_nondefining|Our waiter, ___ name was Leo, was very helpful.|whose|who|that
b2_nondefining|The café, ___ opened last month, is already popular.|which|that|what
b2_nondefining|Mrs. Costa, ___ we all admire, runs the bakery alone.|whom|that|what
b2_nondefining|Kimchi, ___ is a Korean dish, is made of fermented cabbage.|which|that|what
b2_rather|I'd rather you ___ less salt.|used|will use|to use
b2_rather|I'd rather we ___ at home tonight.|ate|will eat|to eat
b2_rather|My mother would rather I ___ the recipe exactly.|followed|will follow|to follow
b2_rather|I'd rather you ___ my kitchen without asking.|didn't use|won't use|not to use
b2_rather|She'd rather we ___ a vegetarian restaurant.|chose|will choose|to choose
b2_rather|We'd rather the chef ___ the dish without nuts.|prepared|will prepare|to prepare
b2_rather|I'd rather you ___ the cake until the guests arrive.|didn't cut|won't cut|not to cut
b2_rather|He'd rather his kids ___ healthier food.|ate|will eat|to eat
b2_contrast|___ the high prices, the restaurant is always full.|Despite|Although|However
b2_contrast|___ the cake looked simple, it was delicious.|Although|Despite|In spite
b2_contrast|The food was excellent. ___, the service was slow.|However|Although|Despite
b2_contrast|He ate the soup ___ his cold.|in spite of|although|however
b2_contrast|___ she doesn't eat meat, she cooks it for her family.|Even though|Despite|However
b2_contrast|We enjoyed the meal ___ waiting for an hour.|despite|although|however
b2_contrast|___ the bad reviews, we tried the restaurant.|In spite of|Although|However
b2_contrast|She kept cooking ___ she was exhausted.|even though|despite|however
b2_passive_cont|The kitchen ___, so the restaurant is closed this week.|is being cleaned|is cleaning|has cleaned
b2_passive_cont|Your order ___ right now.|is being prepared|is preparing|has prepared
b2_passive_cont|The menu ___ three times this year.|has been changed|has changed|is changing
b2_passive_cont|The cake ___ when we arrived.|was being decorated|was decorating|had decorated
b2_passive_cont|More organic food ___ every year.|is being produced|is producing|has produced
b2_passive_cont|The old oven ___ since Monday.|has been replaced|has replaced|is replacing
b2_passive_cont|The tables ___ when the first guests came in.|were being set|were setting|had set
b2_passive_cont|Thousands of meals ___ to people in need this year.|have been served|have served|are serving
# ── C1 ──
c1_inv_adv|Rarely ___ such delicious food.|have I eaten|I have eaten|I did eat
c1_inv_adv|Never ___ such a strange combination of flavours.|had we tasted|we had tasted|we did taste
c1_inv_adv|Seldom ___ fresh fish in this part of the country.|do you find|you find|you do find
c1_inv_adv|Under no circumstances ___ raw chicken on this board.|should you cut|you should cut|you cut
c1_inv_adv|At no time ___ that the dish contained nuts.|did the waiter mention|the waiter mentioned|the waiter did mention
c1_inv_adv|Little ___ that the chef was watching us.|did we know|we knew|we did know
c1_inv_adv|Hardly ever ___ meat at home.|do they eat|they eat|they do eat
c1_inv_adv|On no account ___ the oven door while the soufflé is rising.|should you open|you should open|you open
c1_inv_adv|Not once ___ a recipe in her life.|has she followed|she has followed|she did follow
c1_inv_adv|Never before ___ so many people at the restaurant.|had they served|they had served|they served
c1_inv_only|Not until I tasted it ___ how good it was.|did I realise|I realised|had I realise
c1_inv_only|Only after the guests left ___ the kitchen.|did we clean|we cleaned|had we clean
c1_inv_only|Only when the water boils ___ the pasta.|should you add|you should add|did you added
c1_inv_only|Only then ___ that the cake had no sugar.|did she notice|she noticed|had she notice
c1_inv_only|Not until the next day ___ sick.|did he feel|he felt|had he feel
c1_inv_only|Only by tasting it ___ if it needs more salt.|can you tell|you can tell|did you told
c1_inv_only|Only after the dough has risen ___ it.|should you bake|you should bake|did you baked
c1_inv_only|Not until you visit Japan ___ what real sushi is.|will you know|you will know|did you knew
c1_inv_only|Only if the fish is very fresh ___ it raw.|can you eat|you can eat|did you ate
c1_inv_only|Only later ___ that the restaurant had changed owners.|did we learn|we learned|had we learn
c1_mixed|If I had studied at a cooking school, I ___ a chef now.|would be|will be|had been
c1_mixed|If we hadn't eaten so much at lunch, we ___ hungry now.|would be|will be|had been
c1_mixed|If she had bought more flour, she ___ bread right now.|would be baking|will bake|had baked
c1_mixed|If you had put the meat in the fridge, it ___ fine now.|would be|will be|had been
c1_mixed|If he had learned to cook as a child, he ___ so much on takeaways today.|wouldn't spend|won't spend|hadn't spent
c1_mixed|If they had opened the restaurant downtown, it ___ more customers now.|would have|will have|had had
c1_mixed|If I hadn't burned the rice, we ___ dinner now.|would be eating|will eat|had eaten
c1_mixed|If we had planted tomatoes in spring, we ___ our own now.|would have|will have|had had
c1_mixed|If she hadn't become a doctor, she ___ a famous baker today.|might be|will be|had been
c1_mixed|If you had followed the recipe, the cake ___ so flat now.|wouldn't be|won't be|hadn't been
c1_subjunctive|It is essential that the meat ___ at the correct temperature.|stay|to stay|staying
c1_subjunctive|The chef insisted that every cook ___ a hat.|wear|to wear|wearing
c1_subjunctive|I recommend that he ___ the fish.|try|to try|trying
c1_subjunctive|It is vital that she ___ nuts; she's allergic.|avoid|to avoid|avoiding
c1_subjunctive|The customer demanded that the manager ___ to him.|speak|to speak|speaking
c1_subjunctive|It is important that the dough ___ for an hour.|rest|to rest|resting
c1_subjunctive|The doctor advised that she ___ less sugar.|eat|to eat|eating
c1_subjunctive|We suggest that each guest ___ a dish to the party.|bring|to bring|bringing
c1_subjunctive|The inspector required that the restaurant ___ its kitchen.|clean|to clean|cleaning
c1_subjunctive|It is crucial that the oil ___ hot before you add the fish.|be|to be|being
c1_subj_passive|The inspector insisted that the food ___ properly.|be stored|to store|being stored
c1_subj_passive|It is essential that all vegetables ___ before cooking.|be washed|to wash|being washed
c1_subj_passive|The customer demanded that the dish ___.|be replaced|to replace|being replaced
c1_subj_passive|It is vital that raw meat ___ separately.|be kept|to keep|being kept
c1_subj_passive|The chef recommended that the wine ___ cold.|be served|to serve|being served
c1_subj_passive|We request that allergies ___ when ordering.|be mentioned|to mention|being mentioned
c1_subj_passive|It is important that the cake ___ in a cool place.|be left|to leave|being left
c1_subj_passive|The health officer asked that the fridge ___.|be repaired|to repair|being repaired
c1_subj_passive|The owner insisted that all tips ___ equally.|be shared|to share|being shared
c1_subj_passive|It is recommended that the fish ___ the same day.|be eaten|to eat|being eaten
c1_perf_part|___ the onions, she added the garlic.|Having fried|Having fry|To having fried
c1_perf_part|___ in Paris for years, he knew French cuisine well.|Having worked|Having work|To having worked
c1_perf_part|___ the reviews, we booked a table.|Having read|Having readed|To having read
c1_perf_part|___ dinner, we went for a walk.|Having eaten|Having eat|To having eaten
c1_perf_part|___ the cake, she decorated it with fruit.|Having baked|Having bake|To having baked
c1_perf_part|___ the ingredients, the chef started cooking.|Having prepared|Having prepare|To having prepared
c1_perf_part|___ the bill, they left the restaurant.|Having paid|Having pay|To having paid
c1_perf_part|___ the sauce, he decided it needed more pepper.|Having tasted|Having taste|To having tasted
c1_perf_part|___ the wrong ingredient, she had to start again.|Having used|Having use|To having used
c1_perf_part|___ his own restaurant, he finally felt free.|Having opened|Having open|To having opened
c1_inv_cond|___ about her allergy, we would have cooked something else.|Had we known|Did we know|Have we known
c1_inv_cond|___ any dietary needs, please tell the waiter.|Should you have|Do you have|Had you have
c1_inv_cond|___ more time, I would have made fresh pasta.|Had I had|Did I have|Have I had
c1_inv_cond|___ the recipe, the cake wouldn't have failed.|Had she followed|Did she follow|Has she followed
c1_inv_cond|___, the restaurant would have to close.|Were the chef to leave|Did the chef leave|Has the chef left
c1_inv_cond|___ the soup be too salty, add a potato.|Should|Does|Had
c1_inv_cond|___ a table, we wouldn't have waited so long.|Had we booked|Did we book|Have we booked
c1_inv_cond|___ the fish, they would have got sick.|Had they eaten|Did they eat|Have they eaten
c1_inv_cond|___ you want more bread, just ask.|Should|Do|Had
c1_inv_cond|___ the oven earlier, the bread would have been ready.|Had he turned on|Did he turn on|Has he turned on
c1_passive_inf|The new restaurant is expected ___ in March.|to be opened|to opening|being opened
c1_passive_inf|The dish needs ___ hot.|to be served|to serving|being served
c1_passive_inf|This wine is likely ___ out soon.|to be sold|to selling|being sold
c1_passive_inf|The vegetables have ___ before cooking.|to be washed|to washing|being washed
c1_passive_inf|The cake is supposed ___ with cream.|to be decorated|to decorating|being decorated
c1_passive_inf|The chef wants ___ for the award.|to be nominated|to nominating|being nominated
c1_passive_inf|The fish is unlikely ___ fresh at this price.|to be caught|to catching|being caught
c1_passive_inf|The menu is due ___ next week.|to be updated|to updating|being updated
c1_passive_inf|These leftovers are not ___ after Friday.|to be eaten|to eating|being eaten
c1_passive_inf|The restaurant is expected ___ by a famous critic.|to be reviewed|to reviewing|being reviewed
c1_regret|I ___ so much at dinner last night. I feel terrible today.|shouldn't have eaten|shouldn't eat|must have eaten
c1_regret|You ___ the cake out of the oven earlier! Now it's burnt.|should have taken|should take|must have taken
c1_regret|We ___ a table last Saturday. We waited two hours.|should have booked|should book|must have booked
c1_regret|I really regret it: I ___ that cooking course in Italy years ago.|should have taken|should take|must have taken
c1_regret|You ___ salt instead of sugar! What were you thinking?|shouldn't have used|shouldn't use|must have used
c1_regret|She ___ the fish yesterday. It wasn't fresh and she got sick.|shouldn't have eaten|shouldn't eat|must have eaten
c1_regret|They ___ the recipe more carefully; the bread didn't rise this morning.|should have read|should read|must have read
c1_regret|I ___ the waiter so rudely last night. He was only doing his job.|shouldn't have spoken to|shouldn't speak to|must have spoken to
c1_regret|You ___ me you were vegetarian! I made a meat dish for you yesterday.|should have told|should tell|must have told
c1_regret|We ___ more food for the party. Everything was gone by nine.|should have ordered|should order|must have ordered
c1_part_clause|Dishes ___ with fresh ingredients taste better.|made|make|making
c1_part_clause|The woman ___ the cake is the owner.|cutting|cuts|cut
c1_part_clause|Food ___ in the fridge lasts longer.|kept|keep|keeping
c1_part_clause|Customers ___ before 7 p.m. get a free drink.|arriving|arrive|arrived
c1_part_clause|The bread ___ this morning is still warm.|baked|bakes|baking
c1_part_clause|Anyone ___ from an allergy should tell the staff.|suffering|suffers|suffered
c1_part_clause|The recipes ___ in this book are very old.|included|include|including
c1_part_clause|The man ___ in the kitchen is my uncle.|singing|sings|sung
c1_part_clause|Vegetables ___ in the garden need no chemicals.|grown|grow|growing
c1_part_clause|The chef, ___ the dish was a success, smiled.|seeing|saw|seen
# ── C2 ──
c2_were_to|Were the restaurant to lose its star, bookings ___.|would fall|will have fallen|had fallen
c2_were_to|Were you to visit Lyon, you ___ very well.|would eat|will have eaten|had eaten
c2_were_to|Were the harvest to fail, prices ___ sharply.|would rise|will have risen|had risen
c2_were_to|Were the chef to retire, the restaurant ___.|would probably close|will probably have closed|had probably closed
c2_were_to|Were we to cook for fifty people, we ___ a bigger kitchen.|would need|will have needed|had needed
c2_were_to|Were sugar to be banned, many desserts ___.|would disappear|will have disappeared|had disappeared
c2_were_to|Were the fish to be undercooked, guests ___ ill.|could become|will have become|had become
c2_were_to|Were she to open a bakery, it ___ a great success.|would be|will have been|had been
c2_were_to|Were the oven to break, we ___ to cancel the dinner.|would have|will have had|had had
c2_no_sooner|No sooner had we sat down ___ the waiter brought the menu.|than|when|then
c2_no_sooner|Hardly had I taken the cake out of the oven ___ the kids ate half of it.|when|than|then
c2_no_sooner|Scarcely had the guests arrived ___ the power went out.|when|than|then
c2_no_sooner|No sooner had she tasted the soup ___ she asked for the recipe.|than|when|then
c2_no_sooner|Barely had the restaurant opened ___ it was full.|when|than|then
c2_no_sooner|No sooner had the chef finished one dish ___ he started another.|than|when|then
c2_no_sooner|Hardly had we ordered ___ the food arrived.|when|than|then
c2_no_sooner|No sooner had I bought the fish ___ it started to smell.|than|when|then
c2_however|___ hungry you are, don't eat too fast.|However|Although|Whatever
c2_however|___ the recipe, always use fresh ingredients.|Whatever|However|Although
c2_however|___ simple it looks, this dish is hard to make.|However|Whatever|Although
c2_however|___ wine you choose, it will go well with this cheese.|Whatever|However|Although
c2_however|___ finishes the cake gets to clean the plate.|Whoever|However|Whatever
c2_however|___ busy the restaurant is, the service is always fast.|However|Although|Whatever
c2_however|The dessert, ___ tempting it may look, is full of sugar.|however|although|whatever
c2_however|___ carefully you follow the recipe, it never tastes like Grandma's.|However|Whatever|Although
c2_however|___ small the portion, it was delicious.|However|Whatever|Although
c2_so_inv|So delicious ___ that we ordered another one.|was the cake|the cake was|the cake had
c2_so_inv|So spicy ___ that I couldn't finish it.|was the curry|the curry was|the curry had
c2_so_inv|Such ___ that people queued for hours.|was the demand|the demand was|the demand had
c2_so_inv|So quickly ___ that we finished in ten minutes.|did we eat|we ate|we did eat
c2_so_inv|So rare ___ that only a few chefs use it.|is this spice|this spice is|this spice has
c2_so_inv|Such ___ that he opened three restaurants in a year.|was his success|his success was|his success had
c2_so_inv|So little ___ about wine that we chose the cheapest one.|did we know|we knew|we did know
c2_so_inv|So fresh ___ that you could eat it raw.|was the fish|the fish was|the fish had
c2_so_inv|So popular ___ that it sold out by noon.|was the bread|the bread was|the bread had
c2_as_though|He talked about the food as though he ___ in Italy, but he had never been there.|had lived|has lived|would live
c2_as_though|She cooked as if she ___ a professional chef for years, though she had just started.|had been|has been|would be
c2_as_though|He ate as though he ___ for days.|hadn't eaten|hasn't eaten|wouldn't eat
c2_as_though|They described the restaurant as if they ___ there, but they had only read reviews.|had eaten|have eaten|would eat
c2_as_though|She talks about wine as if she ___ an expert, but she isn't.|were|is|would be|For an unreal PRESENT situation, "as if" takes "were".
c2_as_though|He acted as though he ___ the recipe, but he had copied it from a book.|had invented|has invented|would invent
c2_as_though|The critic wrote as if he ___ the meal, but he had left after the starter.|had finished|has finished|would finish
c2_as_though|She looked at the dish as though she ___ anything so strange before.|had never seen|has never seen|would never see
c2_fused|___ I love about this café is the coffee.|What|Which|That
c2_fused|This is exactly ___ I wanted to eat.|what|which|that
c2_fused|The dish was nothing like ___ the menu described.|what|which it|that
c2_fused|___ surprised me was how cheap the food was.|What|Which|That
c2_fused|I'll cook ___ you like.|what|which|that
c2_fused|___ this soup needs is more garlic.|What|Which|That
c2_fused|The meal was not ___ we had hoped for.|what|which|that
c2_fused|She showed us ___ she had bought at the market.|what|which|that
c2_fused|We ate ___ the chef recommended.|what|which|that
c2_correl|It was not so much the food ___ the atmosphere that we loved.|as|than|but
c2_correl|Not only did she cook dinner, ___ she also baked a cake.|but|as|than
c2_correl|Neither the soup ___ the salad was fresh.|nor|or|as
c2_correl|I'd rather cook at home ___ eat out.|than|as|but
c2_correl|Whether you like spicy food ___ not, you should try this.|or|nor|as
c2_correl|The problem is not so much the recipe ___ the oven.|as|than|but
c2_correl|Both the starter ___ the main course were excellent.|and|nor|or
c2_correl|He is not so much a cook ___ an artist.|as|than|but
c2_correl|Not so much the price ___ the slow service put us off.|as|than|but rather than
c2_but_for|___ for my grandmother, I would never have learned to cook.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for the tourists, the restaurant would close.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the fire alarm, we would have burned the house down.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for the price, I would eat here every day.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the chef's quick thinking, the dinner would have been a disaster.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for the sauce, the dish would be quite plain.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the recipe book, I would have forgotten the ingredients.|Had it not been|If it would not have been|Were it not have been
c2_but_for|___ for his allergy, he would love this cake.|Were it not|If it would not be|Had it not be
c2_the_more|The more garlic you add, ___.|the stronger the flavour becomes|the stronger becomes the flavour|stronger the flavour becomes
c2_the_more|The longer you cook it, ___.|the softer it gets|the softer gets it|softer it gets
c2_the_more|The fresher the ingredients, ___.|the better the dish will taste|the better will the dish taste|better the dish will taste
c2_the_more|The more I eat, ___.|the hungrier I feel|the hungrier feel I|hungrier I feel
c2_the_more|The busier the restaurant, ___.|the slower the service is|the slower is service|slower the service is
c2_the_more|The more you practise, ___.|the better you cook|the better cook you|better you cook
c2_the_more|The less sugar you use, ___.|the healthier the cake will be|the healthier will be cake|healthier the cake will be
c2_the_more|The earlier we arrive, ___.|the more choice we will have|the more choice will we have|more choice we will have
c2_the_more|The hotter the oven, ___.|the faster the bread bakes|the faster bakes the bread|faster the bread bakes
c2_agree|She is one of those chefs who ___ every dish twice.|taste|tastes|is tasting|"Who" refers to "chefs" (plural), not to "one", so the verb is plural.
c2_agree|The bread and butter ___ on the table.|is|are|have been|"Bread and butter" is seen as one single item, so the verb is singular.
c2_agree|The number of vegetarians ___ increased.|has|have|are having|The subject is "the number", which is singular.
c2_agree|A number of dishes ___ been removed from the menu.|have|has|is|"A number of" means "several", so the verb is plural.
c2_agree|Neither the chef nor the waiters ___ the answer.|know|knows|is knowing|With "neither ... nor", the verb agrees with the nearer subject ("the waiters", plural).
c2_agree|Each of the cakes ___ a different filling.|has|have|are having|"Each" is singular, so the verb is singular.
c2_agree|The advice of the nutritionist ___ very useful.|was|were|have been|"Advice" is uncountable and takes a singular verb.
c2_agree|Five kilos of rice ___ enough for the party.|is|are|have been|A quantity seen as one amount takes a singular verb.
c2_agree|The police ___ investigating the restaurant.|are|is|has|"Police" is always plural in English, so the verb is plural.
c2_agree|Not only the owner but also the cooks ___ to help.|have|has|is having|With "not only ... but also", the verb agrees with the nearer subject ("the cooks", plural).
c2_high_time|It's high time we ___ a healthier diet.|followed|follow|will follow
c2_high_time|It's time you ___ to cook for yourself.|learned|learn|will learn
c2_high_time|It's about time the restaurant ___ its prices.|lowered|lowers|will lower
c2_high_time|It's high time schools ___ better food.|served|serve|will serve
c2_high_time|It's time we ___ dinner; everyone's hungry.|started|start|will start
c2_high_time|It's about time he ___ the fridge.|cleaned|cleans|will clean
c2_high_time|It's high time the government ___ sugar in drinks.|reduced|reduces|will reduce
c2_high_time|It's time the kids ___ the table.|set|sets|will set|"Set" has the same form in the present and the past; here it is the past simple.
c2_absolute|The meal ___ over, we went for a walk.|being|was|been
c2_absolute|Weather ___, we'll have a barbecue tomorrow.|permitting|permits|permitted
c2_absolute|The cake ___, she started on the cookies.|finished|was finished|finishing
c2_absolute|The guests ___ left, we finally sat down to eat.|having|had|have
c2_absolute|All things ___, the dinner was a success.|considered|consider|considering
c2_absolute|Time ___, we'll also make dessert.|permitting|permits|permitted
c2_absolute|The kitchen ___ closed, we ordered pizza.|being|was|been
c2_absolute|The dishes ___, we watched a film.|washed|were washed|washing
c2_absolute|The oven ___ broken, we cooked everything on the stove.|being|was|been
# ── extras ──
a1_wh|___ is your favourite chef? — Gordon Ramsay.|Who|What|Where
a2_quant|We need ___ potatoes for the soup, just three or four.|a few|a little|much
b2_wish|I wish I ___ cook like my mother.|could|will|can
b2_gerund|Would you mind ___ me the recipe?|sending|to send|send
`;

const reading = `
R1|Sign at a café: "Free refills on coffee. Tea not included." What can you get for free?|More coffee|More tea|A free cake|"Free refills on coffee" means you can get more coffee for free.|The sign says "tea not included".|Cake is not mentioned.
R1|Menu note: "All dishes marked (V) are vegetarian." What does (V) mean?|The dish has no meat.|The dish is very spicy.|The dish is very expensive.|(V) marks vegetarian dishes, which have no meat.|Spice is not mentioned.|Price is not mentioned.
R1|Food label: "Best before: 12 March. Keep refrigerated." Where should you keep the product?|In the fridge|In a cupboard|In the freezer|"Keep refrigerated" means keep it in the fridge.|A cupboard is not cold.|"Refrigerated" means in the fridge, not frozen.
R1|Restaurant sign: "Lunch menu: Monday to Friday, 12–3 p.m." Can you order the lunch menu on Saturday?|No, only on weekdays.|Yes, from 12 to 3 p.m.|Yes, but only in the evening.|Monday to Friday does not include Saturday.|The times are right, but Saturday is not included.|The lunch menu is only at lunchtime.
R1|Notice at a bakery: "Fresh bread every day from 7 a.m. Sold out? Come back at 4 p.m. for the second batch." What can you do if the bread is sold out?|Come back at 4 p.m.|Wait until the next day only|Order it online|The notice says to come back at 4 p.m. for the "second batch".|There is another batch on the same day.|Online orders are not mentioned.
R1|Recipe: "Cook the pasta for 10 minutes in salted boiling water." How long should you cook the pasta?|10 minutes|Until the water boils|20 minutes|The recipe says "for 10 minutes".|The water must already be boiling before you start.|20 minutes is not mentioned.
R1|Sign at a market stall: "Apples: 3 for $2." How much are six apples?|$4|$2|$6|3 apples cost $2, so 6 apples cost $4.|$2 is the price of only three.|$6 would be $1 each, which is not the offer.
R1|Label: "Contains nuts. Not suitable for people with nut allergies." Who should NOT eat this?|People who are allergic to nuts|Vegetarians|Children|The label warns people with nut allergies.|Being vegetarian is not mentioned.|The label does not mention age.
R1|Café sign: "Card payments only. No cash." How can you pay?|By card|In cash|By card or cash|"Card payments only" means you must pay by card.|"No cash" means cash is not accepted.|Only cards are accepted.
R1|Notice at a restaurant: "Children's menu available for kids under 10." Can an 8-year-old order from it?|Yes|No, only adults can.|Only on weekends|8 is under 10, so the child can order from it.|The menu is for children.|Days are not mentioned.
R2|Email from a restaurant: "Your table for four is booked for Friday at 8 p.m. Please let us know if you will be more than 15 minutes late." When should you contact the restaurant?|If you will arrive after 8:15|If you will arrive at 8 p.m.|Only if you want to cancel|The restaurant asks to know if you will be "more than 15 minutes late".|Arriving on time requires no message.|The email talks about lateness, not only cancellations.
R2|Message from a friend: "I'm bringing dessert to the party. Could you bring some drinks? No alcohol, please — there will be kids." What should you bring?|Soft drinks|Dessert|Wine|The friend asks for drinks without alcohol.|The friend is already bringing dessert.|Wine contains alcohol.
R2|Email from a cooking school: "Please bring an apron. All ingredients and equipment are provided." What do students need to bring?|An apron|Ingredients|Knives and pans|Students only need to bring an apron.|Ingredients are provided.|Equipment is provided.
R2|Note on a fridge: "Please don't eat the cake. It's for Grandma's birthday tomorrow!" What does the writer want?|Nobody should eat the cake today.|Everyone should eat the cake now.|Someone should buy a cake.|The cake is for tomorrow, so nobody should eat it today.|The note says "don't eat the cake".|The cake already exists.
R2|Email from a delivery service: "Your order will arrive between 7 and 7:30 p.m. If you are not home, the driver will leave it with a neighbour." What happens if you are out?|A neighbour will receive the order.|The order will be cancelled.|The driver will come back tomorrow.|The email says the driver will leave it with a neighbour.|Cancelling is not mentioned.|A second delivery is not mentioned.
R2|Message from a chef to staff: "The fish supplier is late. Take the fish dishes off the menu until it arrives." What should staff do?|Stop offering fish dishes for now.|Cook the fish faster.|Call another supplier.|Fish dishes must come off the menu "until it arrives".|There is no fish to cook.|The chef does not ask staff to call anyone.
R2|Email: "The dinner on Saturday is a potluck: everyone brings one dish to share. Let me know what you're bringing so we don't have five salads." What does the host want?|Guests to say which dish they will bring|Guests to bring salads only|Guests to bring nothing|The host asks guests to say what they are bringing to avoid repeats.|The host wants to avoid many salads.|In a potluck, everyone brings a dish.
R2|Message from a restaurant: "Unfortunately, the chef's special is not available tonight. We apologise and offer a free dessert with any main course." What is offered?|A free dessert with a main course|The chef's special at half price|A free main course|The restaurant offers a free dessert with any main course.|The chef's special is not available at all.|Only the dessert is free.
R2|Note from a roommate: "I've used the last eggs. Could you buy some on your way home? I'll pay you back." What does the roommate ask?|To buy eggs|To cook dinner|To pay for the eggs alone|The roommate asks you to buy eggs.|Cooking is not mentioned.|The roommate will "pay you back".
R2|Email from a café: "From next week, we will open one hour earlier, at 6 a.m., but close at 5 p.m. instead of 6." What changes?|It opens and closes one hour earlier.|It opens later.|It closes later.|Opening at 6 a.m. (earlier) and closing at 5 p.m. (earlier).|It will open earlier, not later.|It will close at 5, not later.
R3|"We didn't go to the famous restaurant. The food is excellent, but you have to book six months in advance." Why didn't they go?|They couldn't get a reservation in time.|The food was bad.|It was closed.|Booking "six months in advance" made it impossible.|The text says "the food is excellent".|The restaurant being closed is not mentioned.
R3|"My bread didn't rise. The oven was fine, but I had used old yeast." Why didn't the bread rise?|The yeast was old.|The oven was broken.|There was too much flour.|"But I had used old yeast" gives the cause.|The text says "the oven was fine".|Flour is not mentioned.
R3|"Avocado prices went up this year. Demand stayed the same, but a drought reduced the harvest in Mexico." Why did prices rise?|A drought reduced the supply.|More people bought avocados.|Transport costs increased.|"A drought reduced the harvest" means less supply.|"Demand stayed the same."|Transport is not mentioned.
R3|"The café closed after only six months. The coffee was good, but there was nowhere to park nearby." Why did the café close?|Customers had nowhere to park.|The coffee was bad.|The rent was too high.|The lack of parking is given as the reason.|"The coffee was good."|Rent is not mentioned.
R3|"I stopped buying ready meals. It wasn't the taste; it was the amount of salt in them." Why did the writer stop buying ready meals?|They contained too much salt.|They tasted bad.|They were too expensive.|"It was the amount of salt" gives the reason.|"It wasn't the taste."|Price is not mentioned.
R3|"The restaurant lost customers last year. Its prices didn't change, but the new chef changed all the traditional dishes." Why did customers leave?|The traditional dishes were changed.|Prices went up.|The restaurant moved.|The new chef changed the traditional dishes.|"Its prices didn't change."|Moving is not mentioned.
R3|"Many people in the village now grow their own vegetables. They started during the pandemic, when it was hard to get to the shops." Why did they start growing vegetables?|It was difficult to go shopping.|Vegetables were too cheap.|A chef told them to.|"When it was hard to get to the shops" gives the reason.|Cheap vegetables would not be a reason to grow them.|No chef is mentioned.
R3|"The cake was dry, not because it was in the oven too long, but because I forgot the butter." Why was the cake dry?|The butter was missing.|It was baked too long.|The oven was too cold.|"But because I forgot the butter" gives the real cause.|The writer says it was "not because it was in the oven too long".|Oven temperature is not mentioned.
R3|"Street food is popular in Bangkok because it is cheap, quick and many apartments have no kitchen." Which is one reason for its popularity?|Many homes have no kitchen.|It is only sold at night.|Restaurants are closed.|"Many apartments have no kitchen" is one of the reasons given.|Opening hours are not mentioned.|Restaurants being closed is not mentioned.
R3|"Our dinner party was a success, although the main dish was late. The guests were happy because the starters kept coming." Why were the guests happy despite the delay?|There were plenty of starters.|The main dish arrived early.|They left before dinner.|"Because the starters kept coming" explains it.|The main dish was late.|They stayed for dinner.
R4|The waiter said, "The fish is to die for." What does he mean?|The fish is excellent.|The fish is dangerous.|The fish is too expensive.|"To die for" is an idiom meaning extremely good.|It is not literal; nobody will die.|Price is not mentioned.
R4|A friend said, "I'm stuffed. I couldn't eat another bite." What does she mean?|She is very full.|She is still hungry.|She didn't like the food.|"Stuffed" means very full after eating.|She "couldn't eat another bite".|She talks about being full, not about the taste.
R4|The chef said, "Too many cooks spoil the broth." What does he mean?|Too many people working on one thing can ruin it.|He needs more cooks.|The soup has too much salt.|This proverb means that when too many people are involved, the result is worse.|He suggests the opposite.|The proverb is not about salt.
R4|A customer wrote, "The portions were generous, but the flavours didn't quite live up to the hype." What does she mean?|There was a lot of food, but it was not as good as expected.|The food was small but delicious.|Everything was perfect.|"Didn't live up to the hype" means it was not as good as people said.|The portions were "generous", meaning large.|The review contains criticism.
R4|A friend said, "Let's grab a bite before the film." What does he suggest?|Eating something quickly|Buying the cinema tickets|Cooking a big dinner|"Grab a bite" means eat something quickly.|Tickets are not mentioned.|"Grab a bite" suggests something quick, not a big meal.
R4|The manager said, "This dish is on the house." What does this mean?|You don't have to pay for it.|It is the most expensive dish.|It is served on the roof.|"On the house" means free, paid for by the restaurant.|It means free, not expensive.|The idiom is not about the roof.
R4|A colleague said, "I have a sweet tooth." What does she mean?|She loves sweet food.|She has a toothache.|She doesn't eat sugar.|"A sweet tooth" means a strong liking for sweet food.|The idiom is not about teeth.|It means the opposite.
R4|The critic wrote, "The dessert was the icing on the cake of an already perfect evening." What does he mean?|The dessert made a great evening even better.|The dessert was a cake with icing.|The dessert ruined the evening.|"The icing on the cake" means something that makes a good situation even better.|The idiom is not about real icing.|He says the evening was "already perfect".
R4|A friend said, "This restaurant is my go-to place for pizza." What does he mean?|It's where he usually goes for pizza.|He never eats pizza there.|He is going there for the first time.|A "go-to" place is one you choose regularly.|"Go-to" means the opposite.|"Go-to" shows he already goes there often.
R4|The host said, "Help yourselves to anything in the kitchen." What does she mean?|Guests can take any food or drink they want.|Guests should cook for her.|Guests should not enter the kitchen.|"Help yourself" means take what you want without asking.|She is not asking guests to cook.|She invites them to use the kitchen.
R5|"The restaurant advertises 'traditional family recipes', yet its menu changes every month to follow the latest food trends." What does the writer suggest?|The 'traditional' claim may not be accurate.|The restaurant is very traditional.|Family recipes change every month.|"Yet" contrasts tradition with constantly following trends.|The writer doubts the restaurant's tradition.|Traditional recipes would not follow monthly trends.
R5|"Although organic food is often more expensive, studies disagree on whether it is actually more nutritious." What can be inferred?|Paying more does not clearly mean better nutrition.|Organic food is always healthier.|Organic food is cheaper.|If studies disagree, the higher price does not clearly bring more nutrition.|The text says studies disagree.|The text says it is "often more expensive".
R5|"Few diners realise that the 'catch of the day' at many seaside restaurants was frozen weeks earlier." What does the writer imply?|The fish is often not as fresh as customers think.|All seaside fish is fresh.|Diners prefer frozen fish.|"Few diners realise" suggests customers believe it is fresh when it is not.|The writer says the opposite.|Nothing suggests diners prefer frozen fish.
R5|"The chef's new menu was praised by critics; regular customers, however, have been noticeably absent since it was introduced." What can be inferred?|Regular customers may not like the new menu.|Regular customers love the new menu.|Critics did not like the menu.|Regular customers being "absent" since the change suggests they dislike it.|Their absence suggests the opposite.|The menu "was praised by critics".
R5|"The supermarket's 'healthy' cereal contains more sugar than the chocolate biscuits two shelves away." What is the writer's point?|The 'healthy' label is misleading.|The cereal is healthier than biscuits.|Chocolate biscuits are healthy.|Comparing its sugar with biscuits shows the label is misleading.|It contains more sugar than biscuits.|The point is about the cereal, not praising biscuits.
R5|"Had the farmers been paid fairly, many of them would not have abandoned their coffee plantations." What can be inferred?|Farmers were not paid fairly, and many left their plantations.|Farmers were well paid.|No plantations were abandoned.|The third conditional shows the opposite of reality: they were NOT paid fairly and DID abandon plantations.|The conditional implies unfair pay.|"Would not have abandoned" implies many did abandon them.
R5|"Celebrity chefs encourage us to cook at home, while selling frozen meals with their names on the box." What does the writer suggest?|There is a contradiction in what the chefs do.|Celebrity chefs never sell food.|Frozen meals are homemade.|Encouraging home cooking while selling frozen meals is contradictory.|The text says they sell frozen meals.|Frozen meals are the opposite of home cooking.
R5|"The town's annual food festival now attracts so many visitors that locals joke it's the only week they can't find anything to eat." What is implied?|The festival is so crowded that locals struggle to get food.|There is no food at the festival.|Locals organise the festival alone.|The joke means the crowds make food hard to get for locals.|It is a joke about crowds, not a real lack of food.|The organisers are not mentioned.
R5|"Officially, the restaurant uses only local produce; in practice, a delivery truck from the national distributor arrives every morning." What does the writer suggest?|Not all the produce is really local.|All the food comes from local farms.|The restaurant has no deliveries.|"In practice" contrasts with "officially": a national distributor suggests non-local food.|The writer suggests the opposite.|A truck arrives every morning.
R5|"Fast food chains have added salads to their menus, though sales figures suggest these mostly serve to make customers feel better about ordering burgers." What is the writer's view?|Salads are mainly a marketing tool, not a popular choice.|Salads are the chains' best-selling item.|Customers have stopped buying burgers.|"Make customers feel better about ordering burgers" suggests few people buy the salads.|Sales figures suggest the opposite.|The text implies burgers are still ordered.
`;

export const CULINARIA: ThemeBank = {
  id: 'culinaria',
  title: 'Culinária mundial',
  subtitle: 'Receitas, restaurantes e pratos do mundo',
  icon: 'restaurant-outline',
  grammar,
  reading,
};
