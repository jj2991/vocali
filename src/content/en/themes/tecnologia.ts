/**
 * Tema: Tecnologia. Formato das linhas: ver themes/trabalho.ts.
 */
import type { ThemeBank } from '../../types';

const grammar = `
# ── A1 ──
a1_be|I ___ a software developer.|am|is|are
a1_be|My phone ___ new.|is|am|are
a1_be|The cables ___ under the desk.|are|is|am
a1_be|We ___ online now.|are|is|am
a1_be|This app ___ free.|is|are|am
a1_be|You ___ very good with computers.|are|is|am
a1_be|The batteries ___ empty.|are|is|am
a1_be|The Wi-Fi password ___ on the wall.|is|are|am
a1_be|I ___ on a video call right now.|am|is|are
a1_ps3|My son ___ video games every day.|plays|play|playing
a1_ps3|The laptop ___ very fast.|starts|start|starting
a1_ps3|She ___ photos with her phone.|takes|take|taking
a1_ps3|This app ___ you the weather.|shows|show|showing
a1_ps3|My brother ___ in IT.|works|work|working
a1_ps3|The printer ___ a lot of noise.|makes|make|making
a1_ps3|He ___ a smartwatch.|has|have|having|"Have" is irregular: with he/she/it it becomes "has".
a1_ps3|The battery ___ all day.|lasts|last|lasting
a1_ps3|My grandmother ___ messages on her tablet.|sends|send|sending
a1_neg|My computer ___ work.|doesn't|don't|isn't
a1_neg|I ___ have a smartphone.|don't|doesn't|not
a1_neg|The Wi-Fi ___ very fast here.|isn't|doesn't|don't
a1_neg|We ___ use social media at work.|don't|doesn't|aren't
a1_neg|This app ___ cost anything.|doesn't|don't|isn't
a1_neg|The headphones ___ wireless.|aren't|don't|doesn't
a1_neg|My parents ___ like video games.|don't|doesn't|aren't
a1_neg|The camera ___ take good photos at night.|doesn't|don't|isn't
a1_do|___ you have a laptop?|Do|Does|Are
a1_do|___ this phone have a good camera?|Does|Do|Is
a1_do|___ the internet working?|Is|Does|Do
a1_do|___ your friends play online games?|Do|Does|Are
a1_do|___ the app free?|Is|Does|Do
a1_do|___ we need a password?|Do|Does|Are
a1_do|___ these cables yours?|Are|Do|Does
a1_do|___ your tablet use a pen?|Does|Do|Is
a1_article|I need ___ new mouse.|a|an|many
a1_article|She's ___ IT technician.|an|a|many
a1_article|Do you have ___ email address?|an|a|many
a1_article|I bought ___ laptop yesterday.|a|an|some
a1_article|This is ___ old computer.|an|a|many
a1_article|He uses ___ app to learn English.|an|a|many
a1_article|We need ___ USB cable.|a|an|some
a1_article|It's ___ easy program to use.|an|a|many
a1_prep_time|The update starts ___ midnight.|at|on|in
a1_prep_time|The new phone comes out ___ September.|in|on|at
a1_prep_time|I play games ___ the weekend.|at|in|on|British English says "at the weekend" (American English: "on the weekend"); "in" is never used here.
a1_prep_time|The meeting is online ___ Tuesday.|on|at|in
a1_prep_time|The first iPhone came out ___ 2007.|in|on|at
a1_prep_time|I check my phone ___ the morning.|in|at|on
a1_prep_time|The shop opens ___ 9 a.m.|at|in|on
a1_prep_time|The conference is ___ 10 June.|on|in|at
a1_possessive|This is ___ password. Don't share it!|my|mine|me
a1_possessive|Is this charger ___?|yours|your|you
a1_possessive|The new tablet is ___. She bought it yesterday.|hers|her|she
a1_possessive|We have ___ own website.|our|ours|us
a1_possessive|They lost ___ phones.|their|theirs|them
a1_possessive|Please send ___ the file.|me|my|mine
a1_possessive|Tom forgot ___ laptop at home.|his|him|he
a1_possessive|The app changed ___ icon.|its|it's|them
a1_there|There ___ a printer in the office.|is|are|am
a1_there|There ___ two screens on my desk.|are|is|am
a1_there|There ___ a problem with the Wi-Fi.|is|are|be
a1_there|There ___ many apps on my phone.|are|is|am
a1_there|___ there a charger in the car?|Is|Are|Am
a1_there|There ___ three computers in the lab.|are|is|be
a1_there|___ there any free USB ports?|Are|Is|Am
a1_there|There ___ some music on this tablet.|is|are|am
a1_this|___ is my new phone.|This|These|Those
a1_this|Whose are ___ headphones here?|these|this|that
a1_this|___ computer over there is very old.|That|Those|These
a1_this|Can I use ___ cable here?|this|these|those
a1_this|___ laptops over there are for students.|Those|That|This
a1_this|Do you like ___ app? I just downloaded it.|this|these|those
a1_this|___ keyboards here are wireless.|These|This|That
a1_this|What are ___ lights over there on the router?|those|that|this
a1_can|I ___ this file for you.|can print|can prints|can to print
a1_can|She ___ apps.|can make|can makes|can to make
a1_can|You ___ the program here.|can download|can downloads|can to download
a1_can|He ___ very fast.|can type|can types|can typing
a1_can|We ___ by video call.|can talk|can talks|can to talk
a1_can|You ___ the screen with your finger.|can touch|can touches|can to touch
a1_can|My phone ___ English to Portuguese.|can translate|can translates|can to translate
a1_can|They ___ the computer tomorrow.|can fix|can fixes|can fixing
a1_plural|I have three ___ on my desk.|screens|screen|screenes
a1_plural|We need two new ___.|batteries|battery|batterys
a1_plural|My phone has a lot of ___.|apps|app|appes
a1_plural|There are ten ___ in the lab.|computers|computer|computeres
a1_plural|I have two email ___.|addresses|address|addresss
a1_plural|The company sells ___ and tablets.|phones|phone|phonees
a1_plural|We bought four ___.|keyboards|keyboard|keyboardes
a1_plural|The team has five ___.|programmers|programmer|programmeres
a1_wh|___ is the password? — It's on the paper.|What|Where|Who
a1_wh|___ is the printer? — In the next room.|Where|When|Who
a1_wh|___ is this laptop? — $800.|How much|How many|Who
a1_wh|___ apps do you have? — About fifty.|How many|How much|How old
a1_wh|___ is your new phone? — It's the black one.|Which|Who|Where|"Which" asks someone to choose from a limited group of things.
a1_wh|___ fixed the computer? — Ana did.|Who|What|Where
a1_wh|___ does the update finish? — At ten.|What time|Where|Who
a1_wh|___ do you connect the printer? — With a cable.|How|Who|Where
a1_wh|___ is the computer slow? — Because it's old.|Why|When|Where
# ── A2 ──
a2_pc|Wait! The computer ___ an update.|is installing|installs|installing
a2_pc|Look! My phone ___. Who is it?|is ringing|rings|ringing
a2_pc|I can't talk now; I ___ a presentation.|am preparing|prepare|preparing
a2_pc|Listen! Someone ___ on the keyboard very loudly.|is typing|types|typing
a2_pc|At the moment, the engineers ___ the new app.|are testing|test|testing
a2_pc|Right now, my son ___ a video game.|is playing|plays|playing
a2_pc|Don't turn it off! It ___ the files.|is saving|saves|saving
a2_pc|Be quiet, please. We ___ a podcast.|are recording|record|recording
a2_past|I ___ a new laptop last week.|bought|buy|have bought
a2_past|She ___ her phone yesterday.|dropped|drops|has dropped
a2_past|We ___ the software two days ago.|installed|install|have installed
a2_past|They ___ the app in 2020.|launched|launch|have launched
a2_past|He ___ me an email last night.|sent|sends|has sent
a2_past|My computer ___ this morning at 9:15.|crashed|crashes|has crashed
a2_past|I ___ my password last month.|changed|change|have changed
a2_past|She ___ her first website when she was twelve.|made|makes|has made
a2_did|Did you ___ the file?|save|saved|saving
a2_did|I didn't ___ your message.|get|got|getting
a2_did|Did she ___ the program?|install|installed|installing
a2_did|We didn't ___ the update.|download|downloaded|downloading
a2_did|Did they ___ the bug?|fix|fixed|fixing
a2_did|He didn't ___ his phone.|charge|charged|charging
a2_did|Why did the computer ___?|stop|stopped|stopping
a2_did|Did you ___ the video?|watch|watched|watching
a2_comp|My new phone is ___ than my old one.|faster|fastest|more faster
a2_comp|This laptop is ___ than that one.|lighter|lightest|more lighter
a2_comp|The new version is ___ than the old one.|better|best|gooder
a2_comp|Tablets are ___ than laptops for reading.|more comfortable|most comfortable|comfortabler
a2_comp|This app is ___ to use than the other one.|easier|easiest|more easier
a2_comp|Cloud storage is ___ than a hard drive.|safer|safest|more safer
a2_comp|This screen is ___ than mine.|bigger|biggest|more bigger
a2_comp|The new model is ___ than the old one.|more expensive|most expensive|expensiver
a2_comp|My internet is ___ today than yesterday.|worse|worst|badder
a2_super|This is the ___ phone on the market.|thinnest|thinner|most thin
a2_super|It's the ___ computer in the office.|oldest|older|most old
a2_super|She is the ___ programmer on the team.|best|better|goodest
a2_super|This is the ___ app I've ever used.|most useful|more useful|usefulest
a2_super|That was the ___ update ever. Everything broke!|worst|worse|baddest
a2_super|It's the ___ laptop in the shop.|cheapest|cheaper|most cheap
a2_super|This is the ___ video on the internet.|most popular|more popular|popularest
a2_super|Which is the ___ social network in your country?|biggest|bigger|most big
a2_modal|You ___ update your antivirus. It's very important.|must|might|would
a2_modal|You ___ share your password with anyone.|mustn't|don't have to|might
a2_modal|Your phone is very slow. You ___ delete some apps.|should|mustn't|can't
a2_modal|I'm not sure, but the problem ___ be the cable.|might|must|mustn't
a2_modal|___ you help me with my printer, please?|Could|Must|Mustn't
a2_modal|She ___ write code in five languages.|can|must|should
a2_modal|Employees ___ lock their computers when they leave. It's a rule.|must|might|would
a2_modal|The new phone ___ come out next month, but nobody knows.|might|must|mustn't
a2_going_to|I ___ a new phone next month.|am going to buy|am going buy|going to buy
a2_going_to|They ___ a new app for students.|are going to launch|are going launch|going to launch
a2_going_to|She ___ a programming course.|is going to take|is going take|going to take
a2_going_to|We ___ the old computers.|are going to replace|are going replace|going to replace
a2_going_to|He ___ his website tonight.|is going to update|is going update|going to update
a2_going_to|I ___ my photos to the cloud.|am going to upload|am going upload|going to upload
a2_going_to|The company ___ fifty developers.|is going to hire|is going hire|going to hire
a2_going_to|We ___ a video for our channel.|are going to record|are going record|going to record
a2_pastcont|I ___ an email when the power went off.|was writing|am writing|were writing
a2_pastcont|We ___ a film online when the internet stopped.|were watching|are watching|was watching
a2_pastcont|She ___ a game when her mother called.|was playing|is playing|were playing
a2_pastcont|They ___ the server when it crashed.|were updating|are updating|was updating
a2_pastcont|At 10 p.m. yesterday, he ___ code.|was writing|is writing|were writing
a2_pastcont|The kids ___ videos when I got home.|were watching|are watching|was watching
a2_pastcont|I ___ my phone when I dropped it.|was charging|am charging|were charging
a2_pastcont|We ___ a video call when the screen went black.|were having|are having|was having
a2_interrupt|While I was downloading the file, the computer ___.|froze|freezes|has frozen
a2_interrupt|She was taking a selfie when she ___ her phone.|dropped|drops|has dropped
a2_interrupt|While we were working, the Wi-Fi ___.|stopped|stops|has stopped
a2_interrupt|He was playing online when his laptop ___ off.|turned|turns|has turned
a2_interrupt|I was writing a report when the program ___.|crashed|crashes|has crashed
a2_interrupt|While she was charging her phone, it ___ hot.|got|gets|has got
a2_interrupt|They were testing the app when they ___ a bug.|found|find|have found
a2_interrupt|While I was printing, the paper ___.|ran out|runs out|has run out
a2_quant|How ___ memory does this phone have?|much|many|a few
a2_quant|How ___ tabs do you have open?|many|much|a little
a2_quant|There isn't ___ space on my hard drive.|any|many|a few
a2_quant|I need ___ help with my new phone.|some|any|many
a2_quant|It will take ___ minutes to install.|a few|a little|much
a2_quant|Are there ___ new emails?|any|much|a little
a2_quant|We don't have ___ time to fix it today.|much|many|a few
a2_quant|There are ___ bugs in this version; it's very stable.|few|little|much
a2_quant|He knows ___ Python, but not much.|a little|a few|many
a2_quant|Can you give me ___ advice about laptops?|some|many|a few
a2_adv|Please type your password ___.|carefully|careful|care
a2_adv|This computer runs very ___.|slowly|slow|slowness
a2_adv|She fixed the problem ___.|quickly|quick|quickness
a2_adv|He explained the software ___.|clearly|clear|clarity
a2_adv|The app works ___ on old phones.|perfectly|perfect|perfection
a2_adv|My grandmother uses her tablet very ___.|confidently|confident|confidence
a2_adv|The engineers worked ___ to finish the update.|efficiently|efficient|efficiency
a2_adv|The robot moved ___ across the room.|smoothly|smooth|smoothness
a2_to_inf|I want ___ how to code.|to learn|learn|learning
a2_to_inf|She decided ___ a new laptop.|to buy|buy|buying
a2_to_inf|We need ___ the software.|to update|update|updating
a2_to_inf|They hope ___ the app next month.|to launch|launch|launching
a2_to_inf|Would you like ___ my new phone?|to see|see|seeing
a2_to_inf|He promised ___ my computer.|to fix|fix|fixing
a2_to_inf|I forgot ___ my phone last night.|to charge|charge|charging
a2_to_inf|We plan ___ a website for our shop.|to build|build|building
# ── B1 ──
b1_since_for|I've had this phone ___ 2021.|since|for|during
b1_since_for|The server has been down ___ two hours.|for|since|during
b1_since_for|She has worked in IT ___ she finished university.|since|for|during
b1_since_for|We have used this software ___ five years.|for|since|ago
b1_since_for|The app hasn't been updated ___ last year.|since|for|ago
b1_since_for|He's been playing that game ___ hours.|for|since|ago
b1_since_for|I haven't posted anything ___ January.|since|for|during
b1_since_for|They have been online ___ a long time.|for|since|ago
b1_pp|I ___ the new version yet.|haven't installed|don't install|didn't installed
b1_pp|She ___ her password already.|has changed|changes|did changed
b1_pp|We ___ three bugs so far today.|have fixed|fix|did fixed
b1_pp|They ___ the results yet.|haven't seen|don't see|didn't saw
b1_pp|He ___ ten apps so far.|has developed|develops|did developed
b1_pp|I ___ this program before, so I know how it works.|have used|use|did used
b1_pp|The company ___ the new phone yet.|hasn't released|doesn't release|didn't released
b1_pp|We ___ all the files already.|have deleted|delete|did deleted
b1_pp|Our website ___ a million visits so far this year.|has had|has|did had
b1_first_cond|If you click this link, the file ___.|will open|would opened|had opened
b1_first_cond|If we don't save it, we ___ everything.|will lose|would lost|had lost
b1_first_cond|If the battery dies, the phone ___ off.|will turn|would turned|had turned
b1_first_cond|If she gets the job, she ___ at a tech company.|will work|would worked|had worked
b1_first_cond|If you restart the computer, it ___ faster.|will run|would ran|had run
b1_first_cond|If they release the update, users ___ happy.|will be|would been|had been
b1_first_cond|If I find the cable, I ___ you.|will call|would called|had called
b1_first_cond|If the price drops, I ___ the new model.|will buy|would bought|had bought
b1_first_if|If the internet ___ down, we will work offline.|goes|will go|went
b1_first_if|We will call IT if the problem ___.|continues|will continue|continued
b1_first_if|If you ___ this button, the video will start.|press|will press|pressed
b1_first_if|I'll send you the link if I ___ it.|find|will find|found
b1_first_if|If the app ___ again, I'll delete it.|crashes|will crash|crashed
b1_first_if|If they ___ the bug today, we'll launch tomorrow.|fix|will fix|fixed
b1_first_if|If you ___ your password, you'll get an email.|forget|will forget|forgot
b1_first_if|The phone won't turn on unless you ___ it.|charge|will charge|charged
b1_passive_pres|Millions of photos ___ online every day.|are shared|share|are sharing
b1_passive_pres|This phone ___ in China.|is made|makes|is making
b1_passive_pres|Your data ___ in the cloud.|is stored|stores|is storing
b1_passive_pres|Passwords ___ for security.|are encrypted|encrypt|are encrypting
b1_passive_pres|The software ___ every month.|is updated|updates|is updating
b1_passive_pres|Emails ___ automatically.|are sorted|sort|are sorting
b1_passive_pres|The servers ___ by a team of engineers.|are monitored|monitor|are monitoring
b1_passive_pres|This app ___ by millions of people.|is used|uses|is using
b1_passive_past|The first computer ___ in the 1940s.|was built|built|was building
b1_passive_past|My account ___ last week.|was hacked|hacked|was hacking
b1_passive_past|The files ___ by mistake.|were deleted|deleted|were deleting
b1_passive_past|The website ___ in 2010.|was created|created|was creating
b1_passive_past|The bug ___ yesterday.|was fixed|fixed|was fixing
b1_passive_past|The new phones ___ in September.|were released|released|were releasing
b1_passive_past|The data ___ to the wrong server.|was sent|sent|was sending
b1_passive_past|The old computers ___ last year.|were recycled|recycled|were recycling
b1_relative|The engineer ___ designed the app is very young.|who|which|whose
b1_relative|This is the website ___ I buy my books.|where|which|who
b1_relative|The laptop ___ I bought is very fast.|which|who|whose
b1_relative|I know a programmer ___ app won a prize.|whose|who|which
b1_relative|I remember the day ___ I got my first computer.|when|which|who
b1_relative|The technician ___ fixed my phone was very kind.|who|which|whose
b1_relative|The app ___ I use for maps is free.|which|who|where
b1_relative|That's the shop ___ they repair phones.|where|which|who
b1_relative|She's the influencer ___ videos are very popular.|whose|who|which
b1_second_cond|If I had more money, I ___ the latest phone.|would buy|will buy|bought
b1_second_cond|If I knew how to code, I ___ my own app.|would create|will create|created
b1_second_cond|If the internet were faster, we ___ more productive.|would be|will be|were
b1_second_cond|If I were you, I ___ a backup.|would make|will make|made
b1_second_cond|If she didn't use her phone so much, she ___ better.|would sleep|will sleep|slept
b1_second_cond|If computers were cheaper, more people ___ them.|would have|will have|had
b1_second_cond|If he worked at Google, he ___ in California.|would live|will live|lived
b1_second_cond|If we had a robot, it ___ the housework.|would do|will do|did
b1_indirect|Can you tell me how ___ this app?|I can delete|can I delete|delete I can
b1_indirect|Do you know what ___?|the Wi-Fi password is|is the Wi-Fi password|does the Wi-Fi password be
b1_indirect|I don't know why ___ so slow.|my computer is|is my computer|does my computer be
b1_indirect|She asked me if ___ a charger.|I had|did I have|had I
b1_indirect|Could you tell me where ___ the files?|you saved|did you save|saved you
b1_indirect|I wonder how much ___.|the new phone costs|does the new phone cost|costs the new phone
b1_indirect|Do you know when ___ the update?|they will release|will they release|release they will
b1_indirect|The customer asked why ___ the app.|she couldn't open|couldn't she open|she didn't could open
b1_prep_ing|I'm interested in ___ how to code.|learning|learn|to learn
b1_prep_ing|She is good at ___ computers.|fixing|fix|to fix
b1_prep_ing|Thanks for ___ me with my phone.|helping|help|to help
b1_prep_ing|He left without ___ off his computer.|logging|log|to log
b1_prep_ing|I'm thinking about ___ a new tablet.|buying|buy|to buy
b1_prep_ing|Before ___ the app, read the reviews.|installing|install|to install
b1_prep_ing|After ___ the file, close the program.|saving|save|to save
b1_prep_ing|We're tired of ___ for the page to load.|waiting|wait|to wait
b1_used_to|We used to ___ letters instead of emails.|write|writing|wrote
b1_used_to|I used to ___ a lot of video games.|play|playing|played
b1_used_to|Phones used to ___ much bigger.|be|being|were
b1_used_to|Did you use to ___ CDs?|buy|buying|bought
b1_used_to|My dad didn't use to ___ a computer.|have|having|had
b1_used_to|People used to ___ maps on paper.|use|using|used
b1_used_to|This building used to ___ a computer factory.|be|being|was
b1_used_to|I used to ___ photos with a film camera.|take|taking|took
b1_linkers|I can't send the email ___ the internet is down.|because|although|despite
b1_linkers|The battery was low, ___ I charged my phone.|so|because|although
b1_linkers|She bought the phone ___ it was very expensive.|although|because|despite
b1_linkers|You can't log in ___ you have a password.|unless|because|so
b1_linkers|The flight was delayed ___ a computer problem.|because of|because|although
b1_linkers|___ the high price, the phone sold well.|Despite|Although|Because
b1_linkers|I like this app, ___ it uses too much battery.|but|so|because
b1_linkers|The update fixed some bugs. ___, it created new ones.|However|Although|Because
b1_necessity|You ___ pay for this app; it's free.|don't have to|mustn't|couldn't
b1_necessity|You ___ open emails from unknown senders. It's dangerous.|mustn't|don't have to|couldn't
b1_necessity|She ___ buy a new computer; hers still works.|doesn't have to|mustn't|couldn't
b1_necessity|Users ___ share their accounts. It's against the rules.|mustn't|don't have to|didn't have to
b1_necessity|We ___ print the tickets; they're on our phones.|don't have to|mustn't|must
b1_necessity|I ___ install anything yesterday because IT did it.|didn't have to|mustn't|don't have to
b1_necessity|Students ___ use their phones during the exam. It's forbidden.|mustn't|don't have to|didn't have to
b1_necessity|He ___ create a new account; he can use his old one.|doesn't have to|mustn't|must
# ── B2 ──
b2_past_perf|By the time I noticed, the virus ___ all my files.|had deleted|has deleted|deletes
b2_past_perf|I ___ never used a computer before I started school.|had|have|do
b2_past_perf|When I got home, my son ___ the game.|had already finished|has already finished|already finishes
b2_past_perf|She realised she ___ the file.|hadn't saved|hasn't saved|doesn't save
b2_past_perf|The website crashed because too many people ___ at once.|had logged in|have logged in|log in
b2_past_perf|We discovered that someone ___ our password.|had stolen|has stolen|steals
b2_past_perf|He told me he ___ in Silicon Valley for ten years.|had worked|has worked|works
b2_past_perf|They ___ the app before the bug was found.|had launched|have launched|launch
b2_third_cond|If you had made a backup, you ___ your photos.|wouldn't have lost|won't have lost|wouldn't lose
b2_third_cond|If we had tested the app, we ___ the bug.|would have found|will have found|would find
b2_third_cond|She ___ the job if she had known Python.|would have got|will have got|would get
b2_third_cond|If I had read the instructions, I ___ the printer.|wouldn't have broken|won't have broken|wouldn't break
b2_third_cond|If they had updated the system, the hackers ___ in.|wouldn't have got|won't have got|wouldn't get
b2_third_cond|We ___ the deadline if the server hadn't crashed.|would have met|will have met|would meet
b2_third_cond|If he had charged his phone, he ___ me.|would have called|will have called|would call
b2_third_cond|If the company had invested in security, the data ___.|wouldn't have leaked|won't have leaked|wouldn't leak
b2_deduction|The computer is off. Someone ___ it off.|must have turned|must turn|must turning
b2_deduction|He ___ the code alone; it's too complex for a beginner.|can't have written|can't write|can't writing
b2_deduction|My phone is full of new photos. My daughter ___ it.|must have used|must use|must using
b2_deduction|I can't find the file. I ___ it by mistake.|might have deleted|might delete|might deleting
b2_deduction|The app has 5 stars. Users ___ it.|must have loved|must love|must loving
b2_deduction|The email didn't arrive. It ___ into the spam folder.|may have gone|may go|may going
b2_deduction|She ___ my message; she was offline all day.|can't have seen|can't see|can't seeing
b2_deduction|He didn't reply. He ___ the notification.|might not have noticed|might not notice|might not noticing
b2_future_perf|By next year, they ___ the new system.|will have installed|would installing|have installing
b2_future_perf|By 2030, robots ___ many jobs.|will have replaced|would replacing|have replacing
b2_future_perf|By the time you arrive, I ___ the bug.|will have fixed|would fixing|have fixing
b2_future_perf|By Friday, we ___ the website.|will have finished|would finishing|have finishing
b2_future_perf|By the end of the course, you ___ three apps.|will have built|would building|have building
b2_future_perf|By tonight, the download ___.|will have finished|would finishing|have finishing
b2_future_perf|By the time the phone comes out, I ___ enough money.|will have saved|would saving|have saving
b2_future_perf|By next month, a million people ___ the app.|will have downloaded|would downloading|have downloading
b2_wish|I wish my laptop ___ faster.|were|will be|is
b2_wish|I wish I ___ how to code.|knew|will know|know
b2_wish|She wishes she ___ fix her own computer.|could|will|can
b2_wish|We wish we ___ better internet.|had|will have|have
b2_wish|I wish my phone ___ more storage.|had|will have|has
b2_wish|He wishes he ___ less time on social media.|spent|will spend|spends
b2_wish|They wish the app ___ in Portuguese.|were|will be|is
b2_wish|I wish my kids ___ outside more instead of playing games.|played|will play|play
b2_causative|I had my phone screen ___.|repaired|repair|repairing
b2_causative|We got our website ___ by a professional.|designed|design|designing
b2_causative|She had her laptop ___ by IT.|checked|check|checking
b2_causative|The company had its data ___.|backed up|back up|backing up
b2_causative|I need to get my computer ___.|cleaned|clean|cleaning
b2_causative|He had the software ___ on all computers.|installed|install|installing
b2_causative|We're having fibre internet ___ next week.|installed|install|installing
b2_causative|They had their app ___ into Spanish.|translated|translate|translating
b2_despite|Despite ___ the instructions, I couldn't install it.|following|I followed|to follow
b2_despite|Despite ___ expensive, the phone sold out.|being|it was|to be
b2_despite|In spite of ___ the computer, the problem continued.|restarting|we restarted|to restart
b2_despite|Despite ___ no experience, she built a great website.|having|she had|to have
b2_despite|In spite of ___ hard, they didn't finish the app on time.|working|they worked|to work
b2_despite|Despite ___ the update, the bug is still there.|installing|we installed|to install
b2_despite|In spite of ___ old, my laptop still works well.|being|it is|to be
b2_despite|Despite ___ the password, he couldn't log in.|knowing|he knew|to know
b2_gerund|I suggest ___ your computer.|restarting|to restart|restart
b2_gerund|Do you mind ___ the music down? I'm on a call.|turning|to turn|turn
b2_gerund|You should avoid ___ public Wi-Fi for banking.|using|to use|use
b2_gerund|Have you considered ___ a laptop instead of a desktop?|buying|to buy|buy
b2_gerund|He denied ___ the files.|deleting|to delete|delete
b2_gerund|I recommend ___ two-factor authentication.|activating|to activate|activate
b2_gerund|She admitted ___ the wrong button.|pressing|to press|press
b2_gerund|They kept ___ the same bug.|reporting|to report|report
b2_gerund|Have you finished ___ the new version?|testing|to test|test
b2_nondefining|Python, ___ is easy to learn, is very popular.|which|that|what
b2_nondefining|Ada Lovelace, ___ lived in the 19th century, was the first programmer.|who|that|which
b2_nondefining|Silicon Valley, ___ many tech companies are based, is in California.|where|which|that
b2_nondefining|Mr. Lee, ___ company makes chips, gave a talk.|whose|who|which
b2_nondefining|The update, ___ came out yesterday, fixed many bugs.|which|that|what
b2_nondefining|My brother, ___ is a programmer, fixed my laptop.|who|that|which
b2_nondefining|This phone, ___ camera is amazing, is very expensive.|whose|which|that
b2_nondefining|Our IT manager, ___ everyone respects, is leaving.|whom|that|what
b2_nondefining|The internet, ___ changed the world, started as a military project.|which|that|what
b2_rather|I'd rather you ___ my phone without asking.|didn't use|won't use|not to use
b2_rather|We'd rather the company ___ our data.|protected|will protect|to protect
b2_rather|My boss would rather we ___ emails, not messages.|sent|will send|to send
b2_rather|I'd rather you ___ the code before uploading it.|checked|will check|to check
b2_rather|She'd rather her kids ___ less time online.|spent|will spend|to spend
b2_rather|I'd rather you ___ me a link instead of a file.|sent|will send|to send
b2_rather|They'd rather we ___ the meeting online.|held|will hold|to hold
b2_rather|He'd rather the IT team ___ the problem today.|solved|will solve|to solve
b2_contrast|___ the bugs, the app is very popular.|Despite|Although|However
b2_contrast|___ the phone is old, it works perfectly.|Although|Despite|In spite
b2_contrast|The laptop is fast. ___, the battery doesn't last long.|However|Although|Despite
b2_contrast|He bought the phone ___ its high price.|in spite of|although|however
b2_contrast|___ she isn't an engineer, she understands technology well.|Even though|Despite|However
b2_contrast|We finished the project ___ having a slow internet connection.|despite|although|however
b2_contrast|___ the bad reviews, the game sold millions of copies.|In spite of|Although|However
b2_contrast|He kept coding ___ he was exhausted.|even though|despite|however
b2_passive_cont|The servers ___ at the moment, so the site is down.|are being updated|are updating|have updated
b2_passive_cont|Your order ___ right now.|is being processed|is processing|has processed
b2_passive_cont|The app ___ by over a million users.|has been downloaded|has downloaded|is downloading
b2_passive_cont|The data ___ when the power went off.|was being copied|was copying|had copied
b2_passive_cont|New features ___ every month.|are being added|are adding|have added
b2_passive_cont|The system ___ three times this year.|has been attacked|has attacked|is attacking
b2_passive_cont|The video ___ when the connection dropped.|was being uploaded|was uploading|had uploaded
b2_passive_cont|All passwords ___ since the attack.|have been changed|have changed|are changing
# ── C1 ──
c1_inv_adv|Rarely ___ such a fast computer.|have I used|I have used|I did use
c1_inv_adv|Never ___ so many people online at the same time.|had the site seen|the site had seen|the site did see
c1_inv_adv|Seldom ___ a bug in her code.|do you find|you find|you do find
c1_inv_adv|Under no circumstances ___ your password by email.|should you send|you should send|you send
c1_inv_adv|At no time ___ that our data had been stolen.|did the company inform us|the company informed us|the company did inform us
c1_inv_adv|Little ___ how much that app would change their lives.|did they know|they knew|they did know
c1_inv_adv|Hardly ever ___ his phone at dinner.|does he check|he checks|he does check
c1_inv_adv|On no account ___ this cable while the machine is on.|should you unplug|you should unplug|you unplug
c1_inv_adv|Not once ___ the system crash during the test.|did we see|we saw|we did see
c1_inv_adv|Never before ___ so quickly.|has technology changed|technology has changed|technology did change
c1_inv_only|Not until the system crashed ___ how important backups are.|did we realise|we realised|had we realise
c1_inv_only|Only after the update ___ properly.|did the app work|the app worked|had the app work
c1_inv_only|Only when you enter the code ___ the account.|can you access|you can access|did you accessed
c1_inv_only|Only then ___ that the file was corrupted.|did she notice|she noticed|had she notice
c1_inv_only|Not until the next morning ___ the email.|did he read|he read|had he read
c1_inv_only|Only by testing every feature ___ all the bugs.|can we find|we can find|did we found
c1_inv_only|Only after signing the agreement ___ the software.|can users download|users can download|did users downloaded
c1_inv_only|Not until next year ___ the new model.|will they release|they will release|did they released
c1_inv_only|Only if you activate the feature ___ notifications.|will you receive|you will receive|did you received
c1_inv_only|Only later ___ that the website had been hacked.|did we discover|we discovered|had we discover
c1_mixed|If I had studied computer science, I ___ as a developer now.|would be working|will work|had worked
c1_mixed|If we had backed up the files, we ___ them now.|would have|will have|had had
c1_mixed|If she had bought that phone, she ___ these problems now.|wouldn't have|won't have|hadn't had
c1_mixed|If the company had invested in AI, it ___ more competitive today.|would be|will be|had been
c1_mixed|If I hadn't deleted the app, I ___ it right now.|would be using|will use|had used
c1_mixed|If he had learned to type properly, he ___ so slowly now.|wouldn't type|won't type|hadn't typed
c1_mixed|If you had read the manual, you ___ how to use it now.|would know|will know|had known
c1_mixed|If they had fixed the bug last week, the app ___ now.|would work|will work|had worked
c1_mixed|If I had bought shares in that company, I ___ rich today.|would be|will be|had been
c1_mixed|If we hadn't lost the data, we ___ so worried now.|wouldn't be|won't be|hadn't been
c1_subjunctive|It is essential that every user ___ a strong password.|choose|to choose|choosing
c1_subjunctive|The manager insisted that he ___ the code again.|check|to check|checking
c1_subjunctive|I recommend that she ___ the latest version.|install|to install|installing
c1_subjunctive|It is vital that the system ___ secure.|remain|to remain|remaining
c1_subjunctive|They demanded that the company ___ their data.|delete|to delete|deleting
c1_subjunctive|It is important that everyone ___ the new rules.|follow|to follow|following
c1_subjunctive|IT requested that each employee ___ their computer tonight.|restart|to restart|restarting
c1_subjunctive|We suggest that the user ___ the app.|reinstall|to reinstall|reinstalling
c1_subjunctive|The expert advised that he ___ public Wi-Fi.|avoid|to avoid|avoiding
c1_subjunctive|It is crucial that the backup ___ every night.|run|to run|running
c1_subj_passive|The director insisted that the bug ___ immediately.|be fixed|to fix|being fixed
c1_subj_passive|It is essential that all data ___.|be encrypted|to encrypt|being encrypted
c1_subj_passive|Users demanded that the old design ___.|be restored|to restore|being restored
c1_subj_passive|It is vital that the servers ___ every day.|be monitored|to monitor|being monitored
c1_subj_passive|The report recommended that the system ___.|be replaced|to replace|being replaced
c1_subj_passive|We request that all devices ___ during the exam.|be switched off|to switch off|being switched off
c1_subj_passive|It is important that passwords ___ regularly.|be changed|to change|being changed
c1_subj_passive|The client asked that the website ___ by Friday.|be finished|to finish|being finished
c1_subj_passive|The law requires that personal data ___ safely.|be stored|to store|being stored
c1_subj_passive|It is recommended that the software ___ every month.|be updated|to update|being updated
c1_perf_part|___ the app, she started using it immediately.|Having downloaded|Having download|To having downloaded
c1_perf_part|___ the bug, the developers released a new version.|Having fixed|Having fix|To having fixed
c1_perf_part|___ for Google for years, he knew a lot about search.|Having worked|Having work|To having worked
c1_perf_part|___ the reviews, I decided to buy the laptop.|Having read|Having readed|To having read
c1_perf_part|___ my password, I had to create a new one.|Having forgotten|Having forget|To having forgotten
c1_perf_part|___ the software, we restarted the computers.|Having installed|Having install|To having installed
c1_perf_part|___ the code, she sent it to her team.|Having written|Having write|To having written
c1_perf_part|___ all the options, they chose the cheaper phone.|Having compared|Having compare|To having compared
c1_perf_part|___ the email, he realised it was a scam.|Having opened|Having open|To having opened
c1_perf_part|___ the data, the scientists published their results.|Having analysed|Having analyse|To having analysed
c1_inv_cond|___ about the virus, we would have protected our computers.|Had we known|Did we know|Have we known
c1_inv_cond|___ any technical problems, please contact support.|Should you have|Do you have|Had you have
c1_inv_cond|___ a backup, we would have saved the files.|Had we had|Did we have|Have we had
c1_inv_cond|___ the manual, he wouldn't have broken it.|Had he read|Did he read|Has he read
c1_inv_cond|___, millions of users would lose their data.|Were the company to close|Did the company close|Has the company closed
c1_inv_cond|___ the app crash, restart your phone.|Should|Does|Had
c1_inv_cond|___ the update, the bug wouldn't have appeared.|Had they tested|Did they test|Have they tested
c1_inv_cond|___ two-factor authentication, the account would have been safe.|Had she used|Did she use|Has she used
c1_inv_cond|___ you need more storage, you can buy a plan.|Should|Do|Had
c1_inv_cond|___ the warning, the hackers wouldn't have got in.|Had IT noticed|Did IT notice|Has IT noticed
c1_passive_inf|The new phone is expected ___ in March.|to be released|to releasing|being released
c1_passive_inf|The website is likely ___ for maintenance.|to be closed|to closing|being closed
c1_passive_inf|All computers need ___ before Friday.|to be updated|to updating|being updated
c1_passive_inf|This form has ___ online.|to be completed|to completing|being completed
c1_passive_inf|The results are due ___ next week.|to be announced|to announcing|being announced
c1_passive_inf|The app is supposed ___ by thousands of users.|to be tested|to testing|being tested
c1_passive_inf|The old system is unlikely ___ this year.|to be replaced|to replacing|being replaced
c1_passive_inf|She wants ___ for the tech award.|to be nominated|to nominating|being nominated
c1_passive_inf|These files are not ___ without permission.|to be shared|to sharing|being shared
c1_passive_inf|The data is expected ___ by the end of the day.|to be recovered|to recovering|being recovered
c1_regret|I ___ that suspicious link. Now my computer has a virus.|shouldn't have clicked|shouldn't click|must have clicked
c1_regret|You ___ a backup before the update! We lost everything.|should have made|should make|must have made
c1_regret|We ___ the app more before launching it last month. Users found so many bugs.|should have tested|should test|must have tested
c1_regret|I really regret it: I ___ shares in that company ten years ago.|should have bought|should buy|must have bought
c1_regret|You ___ your password on a sticky note! Anyone could see it.|shouldn't have written|shouldn't write|must have written
c1_regret|She ___ so much time on her phone last night. She's exhausted today.|shouldn't have spent|shouldn't spend|must have spent
c1_regret|They ___ the warnings about the old system. Now it has failed.|should have listened to|should listen to|must have listened to
c1_regret|I ___ that cheap charger last year. It damaged my phone.|shouldn't have bought|shouldn't buy|must have bought
c1_regret|You ___ me the website was down! I would have fixed it.|should have told|should tell|must have told
c1_regret|We ___ in better security last year. The attack cost us millions.|should have invested|should invest|must have invested
c1_part_clause|Users ___ the old version must update.|using|use|used
c1_part_clause|The data ___ by the app is stored securely.|collected|collects|collecting
c1_part_clause|Anyone ___ problems should call support.|having|has|had
c1_part_clause|Phones ___ before 2015 cannot use this app.|made|make|making
c1_part_clause|The man ___ the presentation is the CEO.|giving|gives|given
c1_part_clause|Files ___ on the desktop will be deleted.|left|leave|leaving
c1_part_clause|The engineers ___ on the project work from home.|working|work|worked
c1_part_clause|Messages ___ after midnight are answered the next day.|sent|send|sending
c1_part_clause|Customers ___ the new model get a free case.|buying|buy|bought
c1_part_clause|The developer, ___ by the bug, stopped the release.|worried|worries|worrying
# ── C2 ──
c2_were_to|Were the internet to go down, most businesses ___.|would stop|will have stopped|had stopped
c2_were_to|Were AI to replace teachers, education ___ completely.|would change|will have changed|had changed
c2_were_to|Were the company to lose our data, it ___ a huge fine.|would face|will have faced|had faced
c2_were_to|Were you to learn programming, you ___ many job offers.|would get|will have got|had got
c2_were_to|Were the servers to fail, the website ___ offline.|would go|will have gone|had gone
c2_were_to|Were batteries to last a week, we ___ chargers less.|would need|will have needed|had needed
c2_were_to|Were the app to become paid, many users ___.|would leave|will have left|had left
c2_were_to|Were hackers to attack the bank, customers ___ their money.|could lose|will have lost|had lost
c2_were_to|Were the government to ban the app, millions ___ affected.|would be|will have been|had been
c2_no_sooner|No sooner had I bought the phone ___ a new model came out.|than|when|then
c2_no_sooner|Hardly had the update finished ___ the computer crashed.|when|than|then
c2_no_sooner|Scarcely had we launched the website ___ it went down.|when|than|then
c2_no_sooner|No sooner had she posted the photo ___ it went viral.|than|when|then
c2_no_sooner|Barely had the meeting started ___ the internet stopped.|when|than|then
c2_no_sooner|No sooner had they fixed one bug ___ another appeared.|than|when|then
c2_no_sooner|Hardly had I sat down ___ my phone rang.|when|than|then
c2_no_sooner|No sooner had the app been released ___ users started complaining.|than|when|then
c2_however|___ fast your computer is, it will eventually get old.|However|Although|Whatever
c2_however|___ the problem, our team will fix it.|Whatever|However|Although
c2_however|___ secure a system seems, it can be hacked.|However|Whatever|Although
c2_however|___ phone you buy, protect it with a case.|Whatever|However|Although
c2_however|___ finds the bug first gets a prize.|Whoever|However|Whatever
c2_however|___ slow the internet is, we must finish the upload.|However|Although|Whatever
c2_however|The new model, ___ impressive it may look, is not much better.|however|although|whatever
c2_however|___ carefully you check the code, there's always a bug.|However|Whatever|Although
c2_however|___ small the risk, it must be taken seriously.|However|Whatever|Although
c2_so_inv|So fast ___ that it loaded the page instantly.|was the computer|the computer was|the computer had
c2_so_inv|So popular ___ that the servers crashed.|was the game|the game was|the game had
c2_so_inv|Such ___ that the shop sold out in an hour.|was the demand|the demand was|the demand had
c2_so_inv|So quickly ___ that companies couldn't keep up.|did the technology change|the technology changed|the technology did change
c2_so_inv|So complex ___ that nobody understood it.|was the code|the code was|the code had
c2_so_inv|Such ___ that we had to call the police.|was the attack|the attack was|the attack had
c2_so_inv|So little ___ about computers that he couldn't send an email.|did he know|he knew|he did know
c2_so_inv|So bright ___ that I couldn't see anything.|was the screen|the screen was|the screen had
c2_so_inv|So expensive ___ that few people bought it.|was the phone|the phone was|the phone had
c2_as_though|He talked about AI as though he ___ it himself, but he had only read about it.|had invented|has invented|would invent
c2_as_though|She used the software as if she ___ it for years, though it was her first day.|had used|has used|would use
c2_as_though|The company acted as though nothing ___, even after the data leak.|had happened|has happened|would happen
c2_as_though|He typed as if he ___ a professional, but he had never taken a course.|had been|has been|would be
c2_as_though|She spoke about the app as though she ___ it, but her team had built it.|had designed|has designed|would design
c2_as_though|He looks at his phone as if it ___ the most important thing in the world.|were|is|would be|For an unreal PRESENT comparison, "as if" takes "were".
c2_as_though|The CEO described the product as if it ___ every problem, which it hadn't.|had solved|has solved|would solve
c2_as_though|They behaved as if they ___ the bug before, but they hadn't.|had seen|have seen|would see
c2_fused|___ I need is a faster computer.|What|Which|That
c2_fused|This app does exactly ___ I want.|what|which|that
c2_fused|The phone was nothing like ___ the advert had shown.|what|which it|that
c2_fused|___ surprised me was how easy it was.|What|Which|That
c2_fused|I can't remember ___ I did with the file.|what|which|that
c2_fused|___ this company needs is better security.|What|Which|That
c2_fused|The result was not ___ we had expected.|what|which|that
c2_fused|She showed us ___ she had programmed.|what|which|that
c2_fused|We did ___ the technician told us.|what|which|that
c2_correl|It was not so much the price ___ the design that I liked.|as|than|but
c2_correl|Not only is the phone fast, ___ it is also cheap.|but|as|than
c2_correl|Neither the app ___ the website works today.|nor|or|as
c2_correl|I'd rather fix it myself ___ pay a technician.|than|as|but
c2_correl|Whether you like it ___ not, AI is here to stay.|or|nor|as
c2_correl|The problem is not so much the hardware ___ the software.|as|than|but
c2_correl|Both the laptop ___ the tablet need charging.|and|nor|or
c2_correl|He is not so much a programmer ___ an artist.|as|than|but
c2_correl|Not so much the speed ___ the reliability makes this server special.|as|than|but rather than
c2_but_for|___ for the backup, we would have lost everything.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for the internet, this business wouldn't exist.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the antivirus, the computer would have been infected.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for my phone, I'd be completely lost in this city.|Were it not|If it would not be|Had it not be
c2_but_for|___ for her quick reaction, the hackers would have stolen the data.|Had it not been|If it would not be|Were it not have been
c2_but_for|___ for automatic translation, I couldn't read this website.|Were it not|If it would not be|Had it not be
c2_but_for|___ for the power cut, we would have finished the project.|Had it not been|If it would not have been|Were it not have been
c2_but_for|___ for the price, I would buy the new model.|Were it not|If it would not be|Had it not be
c2_the_more|The more apps you install, ___.|the slower your phone gets|the slower gets your phone|slower your phone gets
c2_the_more|The longer the password, ___.|the safer your account is|the safer is account|safer your account is
c2_the_more|The more you practise coding, ___.|the better you become|the better become you|better you become
c2_the_more|The cheaper the phone, ___.|the more people buy it|the more buy people it|more people buy it
c2_the_more|The faster the internet, ___.|the happier the users are|the happier are users|happier the users are
c2_the_more|The more data we collect, ___.|the more we learn|the more learn we|more we learn
c2_the_more|The older the computer, ___.|the more problems it has|the more has it problems|more problems it has
c2_the_more|The sooner we fix the bug, ___.|the sooner we can launch|the sooner can we launch|sooner we can launch
c2_the_more|The less you use your phone, ___.|the longer the battery lasts|the longer lasts the battery|longer the battery lasts
c2_agree|She is one of those users who ___ every new feature.|try|tries|is trying|"Who" refers to "users" (plural), not to "one", so the verb is plural.
c2_agree|The equipment in the lab ___ very expensive.|is|are|have been|"Equipment" is uncountable, so the verb is singular.
c2_agree|The number of smartphone users ___ grown fast.|has|have|are having|The subject is "the number", which is singular.
c2_agree|A number of apps ___ been removed from the store.|have|has|is|"A number of" means "several", so the verb is plural.
c2_agree|Neither the manager nor the engineers ___ the cause.|know|knows|is knowing|With "neither ... nor", the verb agrees with the nearer subject ("the engineers", plural).
c2_agree|Each of the laptops ___ a two-year warranty.|has|have|are having|"Each" is singular, so the verb is singular.
c2_agree|The software ___ regular updates.|needs|need|are needing|"Software" is uncountable, so the verb is singular.
c2_agree|Two gigabytes ___ not enough for this game.|is|are|have been|A quantity seen as one amount takes a singular verb.
c2_agree|Electronics ___ a growing industry in this country.|is|are|have been|"Electronics" (the field) ends in -s but is singular, like "physics" or "economics".
c2_agree|Not only the CEO but also the engineers ___ worried.|are|is|has|With "not only ... but also", the verb agrees with the nearer subject ("the engineers", plural).
c2_high_time|It's high time we ___ our computers.|updated|update|will update
c2_high_time|It's time you ___ a new phone.|bought|buy|will buy
c2_high_time|It's about time the company ___ its website.|redesigned|redesigns|will redesign
c2_high_time|It's high time governments ___ big tech companies.|regulated|regulate|will regulate
c2_high_time|It's time we ___ a backup.|made|make|will make
c2_high_time|It's about time he ___ his password.|changed|changes|will change
c2_high_time|It's high time schools ___ coding.|taught|teach|will teach
c2_high_time|It's time the kids ___ their screens off.|turned|turn|will turn
c2_absolute|The update ___ complete, the computer restarted.|being|was|been
c2_absolute|Connection ___, the video call will start at nine.|permitting|permits|permitted
c2_absolute|The code ___, we started testing.|written|was written|writing
c2_absolute|The servers ___ crashed, the site went offline.|having|had|have
c2_absolute|All things ___, the launch was a success.|considered|consider|considering
c2_absolute|Time ___, we'll also show the new features.|permitting|permits|permitted
c2_absolute|The battery ___ dead, I couldn't call anyone.|being|was|been
c2_absolute|The files ___, we closed the program.|saved|were saved|saving
c2_absolute|Other things ___ equal, the cheaper laptop is the better choice.|being|are|been
# ── extras ──
a1_wh|___ is the IT department? — On the third floor.|Where|When|Who
a2_to_inf|She learned ___ at the age of ten.|to code|code|coding
b2_wish|I wish I ___ afford the new phone.|could|will|can
b2_gerund|Would you mind ___ the file again?|sending|to send|send
`;

const reading = `
R1|Sign in a library: "Free Wi-Fi. Password at the front desk." How can you get the Wi-Fi password?|Ask at the front desk.|It's on every table.|You have to pay for it.|The sign says the password is "at the front desk".|The password is not on the tables.|The Wi-Fi is free.
R1|Message on a screen: "Battery low: 5%. Connect your charger." What should you do?|Charge the device.|Turn up the volume.|Delete some apps.|The message asks you to connect your charger.|Volume is not mentioned.|Deleting apps is not mentioned.
R1|Notice: "The computer lab is closed for maintenance until Thursday." Can you use the lab on Wednesday?|No|Yes|Only in the morning|The lab is closed "until Thursday", so Wednesday is still closed.|Wednesday is before Thursday.|The notice does not mention mornings.
R1|App message: "Update available. Install now or later?" What does the app offer?|To install an update.|To delete the app.|To buy a new phone.|The message says an update is available.|Deleting is not mentioned.|Buying a phone is not mentioned.
R1|Shop sign: "Phone repairs in 1 hour. No appointment needed." Which is true?|You can come without booking.|You must book first.|Repairs take one day.|"No appointment needed" means you don't need to book.|The sign says the opposite.|Repairs take one hour.
R1|Notice at an office: "Please switch off your computer before you leave." When should you switch it off?|Before going home|Every hour|In the morning|"Before you leave" means before going home.|The notice does not mention every hour.|It is about leaving, not arriving.
R1|Email: "Your password will expire in 3 days. Please change it." What should you do?|Change the password soon.|Delete the email.|Use the same password.|The password will expire, so you must change it.|The email asks for an action.|Using the same password is not allowed after it expires.
R1|Sign in a cinema: "Please turn off your mobile phones during the film." What should you do?|Turn off your phone.|Use your phone quietly.|Charge your phone.|The sign asks people to turn off their phones.|Using the phone is not allowed.|Charging is not mentioned.
R1|Ad: "Laptop for sale: $300. Like new. Includes charger." What comes with the laptop?|A charger|A mouse|A bag|The ad says "includes charger".|A mouse is not mentioned.|A bag is not mentioned.
R1|Screen message: "No internet connection. Check your Wi-Fi." What is the problem?|The device is not connected to the internet.|The battery is empty.|The screen is broken.|"No internet connection" is the problem.|The battery is not mentioned.|The screen is working; it shows a message.
R2|Email from IT: "On Saturday the email system will be offline from 8 to 10 a.m. Please don't send important emails during this time." What should staff avoid?|Sending important emails between 8 and 10 a.m. on Saturday|Using computers all weekend|Reading emails on Friday|The email asks staff not to send important emails while the system is offline.|Only email, and only for two hours, is affected.|Friday is not mentioned.
R2|Message from a friend: "Can you send me the photos from the party? Use the link I sent you, not email — the files are too big." How should you send the photos?|Through the link|By email|On a USB stick|The friend asks you to use the link because the files are too big for email.|The friend says "not email".|A USB stick is not mentioned.
R2|Email: "Your online order has been shipped. You can track it with the code below. Delivery in 2–3 working days." What can you do with the code?|Follow the delivery.|Get a discount.|Cancel the order.|The code is to "track" (follow) the order.|A discount is not mentioned.|Cancelling is not mentioned.
R2|Message from IT: "We've noticed suspicious activity on your account. We have blocked it for your safety. Please call us to unlock it." What should the user do?|Call IT.|Create a new account.|Wait for the account to unlock itself.|The message asks the user to call to unlock the account.|Creating a new account is not mentioned.|The account will stay blocked until the user calls.
R2|Email: "The training on the new software is on Monday at 2 p.m. in Room 5. Please bring your laptop." What must participants bring?|Their laptop|A notebook|The software CD|The email asks participants to bring their laptop.|A notebook is not mentioned.|A CD is not mentioned.
R2|Message from a phone company: "From 1 May, your plan will include unlimited calls but data will be reduced to 10 GB." What will change?|Calls will be unlimited, but there will be less data.|Calls will cost more.|Data will be unlimited.|Unlimited calls and reduced data are the two changes.|Calls will be unlimited, not more expensive.|Data will be reduced, not unlimited.
R2|Email: "Hi Sam, the file you sent is corrupted and won't open. Could you send it again in PDF?" What does the writer need?|The file again, in PDF|A new laptop|A phone call|The writer asks Sam to send the file again in PDF.|A laptop is not mentioned.|A phone call is not mentioned.
R2|Notice from a school: "Students may use phones in the break, but not in class. Phones used in class will be kept until the end of the day." What happens if you use your phone in class?|The school keeps it until the end of the day.|You get a free phone.|Nothing happens.|Phones used in class "will be kept until the end of the day".|This is not mentioned.|There is a consequence.
R2|Message from a bank: "We will never ask for your password by email or phone." What does the bank want customers to know?|Any such request is not from the bank.|They should send the password by email.|They should call the bank with their password.|If the bank never asks, a request for the password is suspicious.|The bank says it never asks by email.|The bank says it never asks by phone.
R2|Email: "Your free trial ends tomorrow. If you don't cancel, you will be charged $9.99 a month." What happens if you do nothing?|You will pay $9.99 every month.|The trial will continue for free.|Your account will be deleted.|If you don't cancel, you will be charged.|The trial ends tomorrow.|Deleting the account is not mentioned.
R3|"The video call kept freezing. My internet was fine, but my old laptop couldn't handle the software." Why did the call freeze?|The laptop was too old.|The internet was slow.|The other person had problems.|"But my old laptop couldn't handle the software" gives the cause.|The writer says "my internet was fine".|The other person is not mentioned.
R3|"Sales of the new phone were lower than expected. Reviews were positive, but it was released just before a much cheaper competitor." Why were sales low?|A cheaper competitor came out.|Reviews were bad.|The phone had many bugs.|The cheaper competitor is given as the reason.|"Reviews were positive."|Bugs are not mentioned.
R3|"I stopped using that app, not because it was slow, but because it kept sending notifications." Why did the writer stop using the app?|Too many notifications|It was slow.|It was too expensive.|"But because it kept sending notifications" gives the reason.|The writer says "not because it was slow".|Price is not mentioned.
R3|"The website went down on Black Friday. The servers were working, but they couldn't cope with ten times the usual number of visitors." Why did the site go down?|There were too many visitors.|The servers were broken.|Hackers attacked it.|The servers could not cope with ten times the normal traffic.|"The servers were working."|Hackers are not mentioned.
R3|"Our team lost a day's work. The computer didn't crash; someone saved an old version on top of the new one." What caused the loss?|Someone saved over the new version.|The computer crashed.|There was a power cut.|Saving an old version on top of the new one caused the loss.|The text says "the computer didn't crash".|A power cut is not mentioned.
R3|"Many older people now shop online. They started during the lockdowns, when stores were closed." Why did they start shopping online?|Stores were closed.|Online prices were lower.|Their children told them to.|"When stores were closed" gives the reason.|Prices are not mentioned.|Children are not mentioned.
R3|"The company's app was removed from the store. It wasn't popular enough? No — it collected users' data without permission." Why was the app removed?|It collected data without permission.|It wasn't popular.|It was too expensive.|The writer rejects popularity and gives data collection as the reason.|The writer says "No" to this reason.|Price is not mentioned.
R3|"My phone's battery dies quickly now. It's not the battery itself; a new app is running all the time in the background." What drains the battery?|An app running in the background|An old battery|A broken charger|The writer blames an app running in the background.|"It's not the battery itself."|A charger is not mentioned.
R3|"The printer stopped working. It had paper and ink, but nobody had connected it to the new Wi-Fi." Why didn't the printer work?|It was not connected to the new Wi-Fi.|It had no paper.|It had no ink.|"But nobody had connected it to the new Wi-Fi" is the cause.|It "had paper".|It had "ink".
R3|"The online course had thousands of students, but most stopped after a week. Surveys showed it was too long, not too difficult." Why did students stop?|The course was too long.|The course was too difficult.|It was too expensive.|Surveys showed it was "too long".|Surveys say "not too difficult".|Price is not mentioned.
R4|A colleague said, "My laptop is on its last legs." What does he mean?|His laptop is old and about to stop working.|His laptop is new.|His laptop has legs.|"On its last legs" means almost broken or finished.|The idiom means the opposite.|The idiom is not literal.
R4|The technician said, "Have you tried turning it off and on again?" What is he suggesting?|Restarting the device|Buying a new device|Calling another technician|Turning it off and on again means restarting it.|He doesn't suggest buying anything.|He doesn't suggest calling anyone.
R4|A friend said, "That video went viral overnight." What does she mean?|Very many people saw it very quickly.|It had a computer virus.|Nobody watched it.|"Went viral" means it spread fast to many people.|"Viral" here is not about viruses.|It means the opposite.
R4|The manager said, "Let's not reinvent the wheel; there's already an app for that." What does she mean?|They should use what already exists.|They should build a new app.|The app is bad.|"Reinvent the wheel" means creating something that already exists.|She suggests the opposite.|She doesn't criticise the app.
R4|A programmer said, "This code is a can of worms." What does he mean?|It will create many complicated problems.|It is very simple.|It is about animals.|"A can of worms" means a situation full of problems.|It means the opposite.|The idiom is not literal.
R4|A colleague said, "I'm not very tech-savvy." What does he mean?|He is not very good with technology.|He loves technology.|He works in IT.|"Tech-savvy" means good with technology; "not very" means he isn't.|He says he is not good with it.|Nothing suggests he works in IT.
R4|The CEO said, "This product is a game changer." What does she mean?|It will change things in an important way.|It is a video game.|It is a small improvement.|A "game changer" causes a big change.|The expression is not about games.|It means a big change, not a small one.
R4|A user wrote, "The new update is a step backwards." What does he mean?|The update made things worse.|The update is excellent.|The update is very fast.|"A step backwards" means a change for the worse.|He is criticising it.|Speed is not mentioned.
R4|A teacher said, "Phones are a double-edged sword in the classroom." What does she mean?|Phones have advantages and disadvantages.|Phones are dangerous weapons.|Phones are always useful.|A "double-edged sword" has both good and bad effects.|The idiom is not literal.|She says they also have disadvantages.
R4|IT said, "We're keeping an eye on the server." What do they mean?|They are watching the server carefully.|They closed the server.|They have a camera on the server.|"Keep an eye on" means to watch or monitor.|They are watching it, not closing it.|The idiom is not literal.
R5|"The company claims its app is free, yet it earns millions by selling users' data to advertisers." What does the writer imply?|Users pay with their data instead of money.|The app is truly free in every way.|The company sells the app for millions.|"Yet" contrasts "free" with earning money from users' data.|The writer doubts that it is really free.|The money comes from data, not from selling the app.
R5|"Although video calls have made remote work possible, many employees report feeling more tired after a day of online meetings than after a day in the office." What can be inferred?|Online meetings can be more exhausting.|Remote work is impossible.|Employees prefer online meetings.|Feeling "more tired" after online meetings shows they are exhausting.|The text says remote work is possible.|Feeling more tired suggests the opposite.
R5|"The smart fridge can order milk automatically; whether anyone actually needed this feature is another question." What is the writer's attitude?|Doubtful about the usefulness of the feature|Very excited about the feature|Angry about the price of milk|"Another question" suggests the writer doubts the feature is needed.|The tone is sceptical, not excited.|Price is not mentioned.
R5|"Officially, the social network bans users under 13; in practice, it does almost nothing to check ages." What does the writer suggest?|Many younger children probably use it.|No children use it.|The company checks ages carefully.|If ages are not checked, under-13s can join easily.|The writer suggests the opposite.|"Does almost nothing to check ages".
R5|"Had the company tested the software more thoroughly, the recall of two million cars could have been avoided." What can be inferred?|The software was not tested enough, and the cars were recalled.|The software was tested perfectly.|No cars were recalled.|The third conditional shows the opposite of reality: testing was insufficient and the recall happened.|The sentence implies insufficient testing.|"Could have been avoided" means the recall happened.
R5|"The new phone's battery lasts two days, the company says — provided you don't use the camera, the GPS or the internet." What is the writer's point?|The battery claim is misleading in real use.|The battery is excellent for everyone.|The phone has no camera.|The conditions exclude normal use, so the claim is misleading.|The writer suggests the opposite.|The camera exists; you just shouldn't use it.
R5|"Experts predicted that robots would take all our jobs; instead, the factory has hired more people to maintain them." What can be inferred?|The prediction was wrong in this case.|Robots took all the jobs.|The factory closed.|"Instead" shows the opposite happened: more jobs were created.|The text says more people were hired.|The factory is hiring, so it did not close.
R5|"The government's new website, which cost millions, crashed within minutes of launch — a fact its developers were quick to blame on 'unexpected demand'." What does the writer imply?|The developers' excuse is weak.|The website worked perfectly.|The developers took full responsibility.|The quotation marks and "quick to blame" suggest the writer doubts the excuse.|It "crashed within minutes".|They blamed demand, not themselves.
R5|"Few users read the terms and conditions, which is precisely why companies can hide so much in them." What is implied?|Companies take advantage of users not reading the terms.|Users read the terms carefully.|The terms are very short.|"Precisely why" links not reading to companies hiding things.|"Few users read" them.|Being able to hide "so much" suggests they are long.
R5|"Online reviews were supposed to help consumers, yet many are now written by people paid by the companies themselves." What can be inferred?|Online reviews are less reliable than they were meant to be.|All reviews are honest.|Companies never pay for reviews.|Paid reviews make them less trustworthy.|The text suggests many are not honest.|The text says companies pay for many reviews.
`;

export const TECNOLOGIA: ThemeBank = {
  id: 'tecnologia',
  title: 'Tecnologia',
  subtitle: 'Computadores, apps, internet e inovação',
  icon: 'laptop-outline',
  grammar,
  reading,
};
