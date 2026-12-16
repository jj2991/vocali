/**
 * Pontos de gramática das provas (um por padrão de questão) e as explicações em inglês.
 *
 * Cada questão do banco aponta para um padrão. A explicação mostrada no resultado é montada assim:
 * - `why` (opções de um conjunto fechado, como am/is/are): cada opção tem a sua regra;
 * - `roles` (formas verbais): três textos, para a resposta certa ({c}) e para as erradas ({a} e {b}),
 *   na mesma ordem em que aparecem na linha da questão.
 * A regra geral (`rule`) abre a explicação da resposta certa.
 */
import type { Level } from './types';

export interface Pattern {
  level: Level;
  /** Nome curto do ponto de gramática (aparece no resultado). */
  topic: string;
  /** Regra geral, em inglês. */
  rule: string;
  /** Explicação de cada opção (chave em minúsculas), para padrões de conjunto fechado. */
  why?: Record<string, string>;
  /** Textos para a certa, a 1ª errada e a 2ª errada. Use {c}, {a} e {b}. */
  roles?: [string, string, string];
}

export const PATTERNS: Record<string, Pattern> = {
  // ───────────────────────────── A1 ─────────────────────────────
  a1_be: {
    level: 'A1',
    topic: 'Verb "be" (am / is / are)',
    rule: 'The verb "be" changes with the subject.',
    why: {
      am: '"am" is used only with the subject I (I am).',
      is: '"is" is used with he, she, it, or one person or thing (a singular noun).',
      are: '"are" is used with you, we, they, or two or more people or things (a plural noun).',
    },
  },
  a1_ps3: {
    level: 'A1',
    topic: 'Present simple: third person -s',
    rule: 'In the present simple, a verb after he, she, it or a singular noun adds -s or -es.',
    roles: [
      '"{c}" is correct: the subject is third-person singular, so the verb takes -s/-es.',
      '"{a}" is the base form. It is used with I, you, we and they, not with a singular subject like this one.',
      '"{b}" is an -ing form. It cannot be the main verb on its own; it needs am/is/are before it.',
    ],
  },
  a1_neg: {
    level: 'A1',
    topic: 'Present simple negatives',
    rule: 'Present simple negatives use do not (don\'t) or does not (doesn\'t) + the base verb. With adjectives, nouns and places we use the verb "be" (isn\'t / aren\'t).',
    why: {
      "don't": '"don\'t" + base verb makes negatives with I, you, we, they and plural nouns.',
      "doesn't": '"doesn\'t" + base verb makes negatives with he, she, it and singular nouns.',
      "isn't": '"isn\'t" is the negative of "is". It goes before an adjective, a noun, a place or an -ing form, not before a base verb.',
      "aren't": '"aren\'t" is the negative of "are". It goes before an adjective, a noun, a place or an -ing form, not before a base verb.',
      "not": '"not" alone cannot make a present simple negative with a main verb; it needs do/does (or a form of "be").',
    },
  },
  a1_do: {
    level: 'A1',
    topic: 'Present simple questions',
    rule: 'Questions with a main verb use Do/Does + subject + base verb. Questions with an adjective, noun or place use Is/Are.',
    why: {
      do: '"Do" starts questions with I, you, we, they or plural nouns, followed by a base verb.',
      does: '"Does" starts questions with he, she, it or a singular noun, followed by a base verb.',
      is: '"Is" starts questions with a singular subject when there is no main verb (Is it cheap?) or with an -ing form.',
      are: '"Are" starts questions with you, we, they or plural nouns when there is no main verb (Are they ready?) or with an -ing form.',
      am: '"Am" is used only in questions with I (Am I late?).',
    },
  },
  a1_article: {
    level: 'A1',
    topic: 'Articles: a / an',
    rule: 'We use a or an before one (singular) countable noun mentioned for the first time.',
    why: {
      a: '"a" goes before a word that starts with a consonant SOUND (a ticket, a uniform, a European city).',
      an: '"an" goes before a word that starts with a vowel SOUND (an apple, an hour, an engineer).',
      many: '"many" needs a plural noun (many tickets). The noun here is singular.',
      some: '"some" goes with plural or uncountable nouns (some apples, some water), not with one singular countable noun.',
    },
  },
  a1_prep_time: {
    level: 'A1',
    topic: 'Prepositions of time: at / on / in',
    rule: 'The preposition depends on the type of time expression.',
    why: {
      at: '"at" is used with clock times (at 7 o\'clock, at noon) and in fixed phrases like at night and at the weekend.',
      on: '"on" is used with days and dates (on Monday, on 3 May, on my birthday).',
      in: '"in" is used with months, years, seasons and parts of the day (in July, in 2025, in summer, in the morning).',
    },
  },
  a1_possessive: {
    level: 'A1',
    topic: 'Possessives and pronouns',
    rule: 'A possessive adjective (my, your, his, her, our, their) comes before a noun. A possessive pronoun (mine, yours, his, hers, ours, theirs) stands alone. An object pronoun (me, you, him, her, us, them) comes after a verb or preposition.',
    why: {
      my: '"my" is a possessive adjective: it must be followed by a noun (my bag).',
      mine: '"mine" is a possessive pronoun: it stands alone, without a noun (It is mine).',
      me: '"me" is an object pronoun (Call me). It does not show possession.',
      i: '"I" is a subject pronoun; it comes before a verb (I work).',
      your: '"your" is a possessive adjective: it must be followed by a noun (your ticket).',
      yours: '"yours" is a possessive pronoun: it stands alone, without a noun (Is this yours?).',
      you: '"you" is a subject or object pronoun. It does not show possession.',
      his: '"his" shows that something belongs to a man. It can come before a noun or stand alone.',
      him: '"him" is an object pronoun (I know him). It does not show possession.',
      he: '"he" is a subject pronoun; it comes before a verb (he works).',
      her: '"her" is a possessive adjective before a noun (her car) or an object pronoun (I know her). It cannot stand alone to mean "the thing that belongs to her".',
      hers: '"hers" is a possessive pronoun: it stands alone, without a noun (The car is hers).',
      she: '"she" is a subject pronoun; it comes before a verb (she works).',
      our: '"our" is a possessive adjective: it must be followed by a noun (our team).',
      ours: '"ours" is a possessive pronoun: it stands alone, without a noun (The table is ours).',
      us: '"us" is an object pronoun (Help us). It does not show possession.',
      we: '"we" is a subject pronoun; it comes before a verb (we work).',
      their: '"their" is a possessive adjective: it must be followed by a noun (their room).',
      theirs: '"theirs" is a possessive pronoun: it stands alone, without a noun (The room is theirs).',
      them: '"them" is an object pronoun (Ask them). It does not show possession.',
      they: '"they" is a subject pronoun; it comes before a verb (they work).',
      its: '"its" is a possessive adjective for things and animals (The hotel and its pool).',
      "it's": '"it\'s" means "it is" or "it has". It is not a possessive.',
    },
  },
  a1_there: {
    level: 'A1',
    topic: 'There is / There are',
    rule: '"There is" introduces one thing or an uncountable noun; "there are" introduces two or more things.',
    why: {
      is: '"is" is used after "there" with a singular or uncountable noun (there is a desk, there is some milk).',
      are: '"are" is used after "there" with a plural noun (there are two desks).',
      am: '"am" is used only with I. It is never used with "there".',
      be: '"be" is the base form. After "there" in the present we need is or are.',
    },
  },
  a1_this: {
    level: 'A1',
    topic: 'This / that / these / those',
    rule: 'This and that go with singular nouns; these and those go with plural nouns.',
    why: {
      this: '"this" is singular and refers to something near the speaker (this bag).',
      that: '"that" is singular and refers to something farther away (that building).',
      these: '"these" is plural and refers to things near the speaker (these bags).',
      those: '"those" is plural and refers to things farther away (those buildings).',
    },
  },
  a1_can: {
    level: 'A1',
    topic: 'Can + base verb',
    rule: '"Can" is a modal verb. It is followed by the base form of the verb: no -s, no -ing and no "to".',
    roles: [
      '"{c}" is correct: can + base verb.',
      '"{a}" is wrong because the verb after "can" never takes -s.',
      '"{b}" is wrong because "can" is not followed by "to" or -ing.',
    ],
  },
  a1_plural: {
    level: 'A1',
    topic: 'Plural nouns',
    rule: 'After a number greater than one (or words like many and these), a countable noun must be plural.',
    roles: [
      '"{c}" is the correct plural form.',
      '"{a}" is singular, but the sentence talks about more than one.',
      '"{b}" is not the correct plural spelling of this noun.',
    ],
  },
  a1_wh: {
    level: 'A1',
    topic: 'Question words',
    rule: 'Choose the question word that matches the information in the answer.',
    why: {
      what: '"What" asks about a thing, an action or information (What is your name?).',
      where: '"Where" asks about a place (Where is the station?).',
      when: '"When" asks about time or dates (When does it start?).',
      who: '"Who" asks about a person (Who is your manager?).',
      why: '"Why" asks about a reason (Why are you late?).',
      how: '"How" asks about the way something is done or about condition (How do you get there? How are you?).',
      'how much': '"How much" asks about price or about an uncountable amount (How much is it? How much water?).',
      'how many': '"How many" asks about a number of countable things (How many rooms?).',
      'how old': '"How old" asks about age.',
      'what time': '"What time" asks about the time on the clock.',
      which: '"Which" asks someone to choose from a limited group of things (Which phone is yours?).',
    },
  },

  // ───────────────────────────── A2 ─────────────────────────────
  a2_pc: {
    level: 'A2',
    topic: 'Present continuous (now)',
    rule: 'For an action happening at this moment (now, look!, listen!, at the moment, right now), use am/is/are + verb-ing.',
    roles: [
      '"{c}" is correct: am/is/are + -ing describes an action in progress now.',
      '"{a}" is present simple, which is used for habits and facts, not for something happening right now.',
      '"{b}" is wrong because the -ing form needs am/is/are before it.',
    ],
  },
  a2_past: {
    level: 'A2',
    topic: 'Past simple with finished time',
    rule: 'With a finished time expression (yesterday, last week, in 2019, two days ago) we use the past simple.',
    roles: [
      '"{c}" is the past simple, which fits a finished time in the past.',
      '"{a}" is a present form, but the time expression refers to the past.',
      '"{b}" is the present perfect, which is not used with a specific finished time like this.',
    ],
  },
  a2_did: {
    level: 'A2',
    topic: 'Did / didn\'t + base verb',
    rule: 'In past simple questions and negatives, the auxiliary did/didn\'t already shows the past, so the main verb stays in the base form.',
    roles: [
      '"{c}" is correct: did/didn\'t + base verb.',
      '"{a}" is wrong because the past is already shown by "did"; we do not use the past form twice.',
      '"{b}" is wrong because "did" is not followed by an -ing form.',
    ],
  },
  a2_comp: {
    level: 'A2',
    topic: 'Comparatives',
    rule: 'To compare two things we use a comparative + than. Short adjectives add -er (cheaper); longer ones use more (more comfortable); some are irregular (better, worse, farther).',
    roles: [
      '"{c}" is the correct comparative form.',
      '"{a}" is a superlative. Superlatives compare one thing with a whole group (the ... in/of), not two things with "than".',
      '"{b}" is not a correct comparative form (we never use both "more" and -er, and irregular adjectives have their own forms).',
    ],
  },
  a2_super: {
    level: 'A2',
    topic: 'Superlatives',
    rule: 'To say that one thing is at the top of a whole group, use the + superlative (the cheapest, the most popular, the best) and often in/of + the group.',
    roles: [
      '"{c}" is the correct superlative form.',
      '"{a}" is a comparative. It compares two things and normally needs "than".',
      '"{b}" is not a correct superlative form (we never use both "most" and -est, and irregular adjectives have their own forms).',
    ],
  },
  a2_modal: {
    level: 'A2',
    topic: 'Modal verbs: obligation, advice, possibility',
    rule: 'Each modal verb has its own meaning. Look at the context to decide which meaning fits.',
    why: {
      must: '"must" expresses strong obligation or necessity (a rule or something very important).',
      "mustn't": '"mustn\'t" expresses prohibition: it is not allowed.',
      should: '"should" gives advice or a recommendation.',
      "shouldn't": '"shouldn\'t" advises against something; it is a recommendation, not a rule.',
      might: '"might" expresses a weak possibility; it does not express obligation or certainty.',
      can: '"can" expresses ability or permission.',
      "can't": '"can\'t" expresses inability, prohibition or impossibility.',
      would: '"would" is used for polite requests, offers and imaginary situations, not for obligation.',
      could: '"could" expresses past ability, a polite request or a possibility.',
      "don't have to": '"don\'t have to" means it is not necessary, but you can if you want.',
      "doesn't have to": '"doesn\'t have to" means it is not necessary, but the person can if they want.',
    },
  },
  a2_going_to: {
    level: 'A2',
    topic: 'Be going to (plans)',
    rule: 'For plans and intentions we use am/is/are + going to + base verb.',
    roles: [
      '"{c}" is correct: be + going to + base verb.',
      '"{a}" is wrong because "to" is missing after "going".',
      '"{b}" is wrong because am/is/are is missing before "going to".',
    ],
  },
  a2_pastcont: {
    level: 'A2',
    topic: 'Past continuous',
    rule: 'The past continuous (was/were + -ing) describes an action in progress at a moment in the past, often interrupted by a shorter event in the past simple.',
    roles: [
      '"{c}" is the past continuous with the correct form of "be".',
      '"{a}" is present continuous, but the situation is in the past.',
      '"{b}" does not agree with the subject: use "was" with I/he/she/it and "were" with you/we/they.',
    ],
  },
  a2_interrupt: {
    level: 'A2',
    topic: 'Past simple for the interrupting event',
    rule: 'When a longer past action (past continuous) is interrupted, the short interrupting event is in the past simple.',
    roles: [
      '"{c}" is the past simple: it describes the short event that interrupted the longer action.',
      '"{a}" is a present form, but the whole story is in the past.',
      '"{b}" is the present perfect, which is not used to tell a story at a specific past moment.',
    ],
  },
  a2_quant: {
    level: 'A2',
    topic: 'Quantifiers',
    rule: 'Quantifiers depend on whether the noun is countable or uncountable, and on whether the sentence is positive, negative or a question.',
    why: {
      much: '"much" goes with uncountable nouns, mainly in questions and negatives (How much time?).',
      many: '"many" goes with plural countable nouns (How many bags?).',
      any: '"any" is used in negative sentences and questions (There isn\'t any milk. Are there any seats?).',
      some: '"some" is used in positive sentences and in offers or requests (I need some help).',
      'a few': '"a few" goes with plural countable nouns (a few minutes).',
      'a little': '"a little" goes with uncountable nouns (a little sugar).',
      'a lot': '"a lot" needs "of" before a noun (a lot of people).',
      few: '"few" goes with plural countable nouns and means "not many".',
      little: '"little" goes with uncountable nouns and means "not much".',
    },
  },
  a2_adv: {
    level: 'A2',
    topic: 'Adverbs of manner',
    rule: 'To describe HOW someone does something (the verb), we use an adverb, often adjective + -ly (careful → carefully). Some are irregular (good → well, fast → fast, hard → hard).',
    roles: [
      '"{c}" is an adverb, so it can describe the action (the verb).',
      '"{a}" is an adjective. Adjectives describe nouns, not actions.',
      '"{b}" is a noun, so it cannot describe how the action is done.',
    ],
  },
  a2_to_inf: {
    level: 'A2',
    topic: 'Verb + to-infinitive',
    rule: 'Verbs such as want, would like, need, decide, plan, hope, agree, promise, learn and forget are followed by to + base verb.',
    roles: [
      '"{c}" is correct: this verb is followed by to + base verb.',
      '"{a}" is wrong because "to" is missing.',
      '"{b}" is wrong because this verb is not followed by an -ing form.',
    ],
  },

  // ───────────────────────────── B1 ─────────────────────────────
  b1_since_for: {
    level: 'B1',
    topic: 'Since / for / ago / during',
    rule: 'With the present perfect, "since" gives the starting point and "for" gives the length of time.',
    why: {
      since: '"since" introduces a starting point in time (since 2022, since Monday, since I was a child).',
      for: '"for" introduces a period of time (for three years, for two hours).',
      during: '"during" + noun says WHEN something happens (during the meeting); it does not measure how long.',
      ago: '"ago" comes AFTER a period of time and goes with the past simple (two years ago).',
      from: '"from" needs "to/until" to show a period (from 9 to 5); it does not work with the present perfect like this.',
    },
  },
  b1_pp: {
    level: 'B1',
    topic: 'Present perfect (yet, already, ever, just, so far)',
    rule: 'The present perfect (have/has + past participle) links the past with now. It is typical with yet, already, ever, never, just and so far.',
    roles: [
      '"{c}" is the present perfect, which fits the time word in the sentence.',
      '"{a}" is a present simple form; it does not connect a past action with now.',
      '"{b}" is not a correct verb form (after do/does/did we use the base form; after have/has we use the past participle).',
    ],
  },
  b1_first_cond: {
    level: 'B1',
    topic: 'First conditional',
    rule: 'For a real possibility in the future: if + present simple, will + base verb.',
    roles: [
      '"{c}" is correct: the result clause of a first conditional uses will + base verb.',
      '"{a}" is not correct: after "would" we use the base form, and "would" belongs to unreal (second) conditionals.',
      '"{b}" is the past perfect, which does not describe a real future result.',
    ],
  },
  b1_first_if: {
    level: 'B1',
    topic: 'First conditional: the if-clause',
    rule: 'In the if-clause of a first conditional we use the present simple, even though the meaning is future.',
    roles: [
      '"{c}" is correct: present simple in the if-clause.',
      '"{a}" is wrong because we do not normally use "will" in the if-clause.',
      '"{b}" is a past form; with "will" in the other clause, the if-clause needs the present simple.',
    ],
  },
  b1_passive_pres: {
    level: 'B1',
    topic: 'Present simple passive',
    rule: 'When the action is more important than who does it, use the passive: am/is/are + past participle.',
    roles: [
      '"{c}" is the present passive: the subject receives the action.',
      '"{a}" is active. It would mean the subject does the action itself, which does not make sense here.',
      '"{b}" is present continuous active; it also makes the subject the doer of the action.',
    ],
  },
  b1_passive_past: {
    level: 'B1',
    topic: 'Past simple passive',
    rule: 'The past passive is was/were + past participle. Use it when the subject receives the action in the past.',
    roles: [
      '"{c}" is the past passive: the subject receives the action.',
      '"{a}" is active. It would mean the subject did the action itself, which does not make sense here.',
      '"{b}" is past continuous active; it also makes the subject the doer of the action.',
    ],
  },
  b1_relative: {
    level: 'B1',
    topic: 'Relative pronouns',
    rule: 'The relative pronoun depends on what it refers to.',
    why: {
      who: '"who" refers to people.',
      which: '"which" refers to things or animals.',
      whose: '"whose" shows possession (the man whose car...); it must be followed by a noun.',
      where: '"where" refers to a place and is followed by a full clause (the hotel where we stayed).',
      when: '"when" refers to a time (the day when we met).',
      what: '"what" means "the thing that"; it is not used after a noun to introduce a relative clause.',
    },
  },
  b1_second_cond: {
    level: 'B1',
    topic: 'Second conditional',
    rule: 'For an imaginary or unlikely situation in the present or future: if + past simple, would + base verb.',
    roles: [
      '"{c}" is correct: would + base verb in the result clause.',
      '"{a}" uses "will", which belongs to real (first) conditionals; with a past form in the if-clause we need "would".',
      '"{b}" is the past simple. It belongs in the if-clause, not in the result clause.',
    ],
  },
  b1_indirect: {
    level: 'B1',
    topic: 'Indirect questions',
    rule: 'In indirect questions (Can you tell me..., She asked me..., I wonder...) we use statement word order: question word + subject + verb, without do/does/did.',
    roles: [
      '"{c}" is correct: subject before the verb, with no auxiliary.',
      '"{a}" uses direct-question word order (auxiliary before the subject), which is not used inside an indirect question.',
      '"{b}" does not use the normal statement order (subject + verb) that indirect questions need.',
    ],
  },
  b1_prep_ing: {
    level: 'B1',
    topic: 'Preposition + -ing',
    rule: 'After a preposition (in, of, about, at, for, without, before, after, by...) a verb must be in the -ing form.',
    roles: [
      '"{c}" is correct: preposition + -ing form.',
      '"{a}" is the base form, which cannot follow a preposition.',
      '"{b}" is a to-infinitive, which cannot follow a preposition.',
    ],
  },
  b1_used_to: {
    level: 'B1',
    topic: 'Used to',
    rule: '"Used to + base verb" describes past habits or states that are no longer true.',
    roles: [
      '"{c}" is correct: used to + base verb.',
      '"{a}" is an -ing form. "Used to + -ing" does not express a past habit (only "be/get used to + -ing" means "be accustomed to").',
      '"{b}" is a past form; "used" already shows the past, so the verb stays in the base form.',
    ],
  },
  b1_linkers: {
    level: 'B1',
    topic: 'Linking words',
    rule: 'Linking words show the relationship between ideas: reason, result, contrast or condition.',
    why: {
      because: '"because" introduces a reason, followed by a full clause.',
      so: '"so" introduces a result or consequence.',
      but: '"but" introduces a contrast between two clauses.',
      although: '"although" introduces a contrast and is followed by a full clause (subject + verb).',
      despite: '"despite" introduces a contrast but must be followed by a noun or -ing form, not a full clause.',
      unless: '"unless" means "if not" and introduces a condition.',
      however: '"however" shows contrast between two separate sentences; it does not join two clauses directly.',
      'because of': '"because of" introduces a reason but must be followed by a noun, not a full clause.',
      while: '"while" means "during the time that" or introduces a contrast between two facts.',
      if: '"if" introduces a condition.',
    },
  },
  b1_necessity: {
    level: 'B1',
    topic: 'Necessity and prohibition',
    rule: '"Mustn\'t" means something is not allowed; "don\'t have to" means something is not necessary.',
    why: {
      "mustn't": '"mustn\'t" expresses prohibition: it is not allowed.',
      "don't have to": '"don\'t have to" means it is not necessary; you can do it if you want.',
      "doesn't have to": '"doesn\'t have to" means it is not necessary; the person can do it if they want.',
      "couldn't": '"couldn\'t" talks about past inability or impossibility.',
      must: '"must" expresses obligation or strong necessity.',
      "has to": '"has to" expresses obligation or necessity.',
      "have to": '"have to" expresses obligation or necessity.',
      "can't": '"can\'t" expresses prohibition or impossibility.',
      should: '"should" gives advice.',
      "didn't have to": '"didn\'t have to" means it was not necessary in the past.',
    },
  },

  // ───────────────────────────── B2 ─────────────────────────────
  b2_past_perf: {
    level: 'B2',
    topic: 'Past perfect',
    rule: 'The past perfect (had + past participle) shows that one past action happened before another past action or time (by the time, when, before, already).',
    roles: [
      '"{c}" is the past perfect: this action happened before the other past event.',
      '"{a}" is the present perfect, which connects the past with NOW, not with another past moment.',
      '"{b}" is a present form, but the situation is in the past.',
    ],
  },
  b2_third_cond: {
    level: 'B2',
    topic: 'Third conditional',
    rule: 'For an imaginary past (something that did not happen): if + had + past participle, would have + past participle.',
    roles: [
      '"{c}" is correct: would have + past participle describes an imaginary past result.',
      '"{a}" uses "will", which is for real future situations, not for an unreal past.',
      '"{b}" refers to the present or future, but the condition is about the past.',
    ],
  },
  b2_deduction: {
    level: 'B2',
    topic: 'Deductions about the past',
    rule: 'To make a deduction about the past, use modal + have + past participle: must have (almost certain), can\'t have (almost impossible), might/may/could have (possible).',
    roles: [
      '"{c}" is correct: modal + have + past participle makes a deduction about a past action.',
      '"{a}" refers to the present or the future, not to something that already happened.',
      '"{b}" does not form a past deduction: we need "have" + past participle after the modal.',
    ],
  },
  b2_future_perf: {
    level: 'B2',
    topic: 'Future perfect',
    rule: 'The future perfect (will have + past participle) describes an action that will be complete before a future deadline (by Friday, by the time..., by next year).',
    roles: [
      '"{c}" is the future perfect: the action will be complete by that deadline.',
      '"{a}" is not grammatical: "would" must be followed by a base verb, and this is not an imaginary situation.',
      '"{b}" is not grammatical: "have" needs a past participle, and the present perfect does not point to a future deadline.',
    ],
  },
  b2_wish: {
    level: 'B2',
    topic: 'Wish + past (present regrets)',
    rule: 'To talk about a present situation we would like to be different, use wish + past simple (or were / could + base verb).',
    roles: [
      '"{c}" is correct: after "wish", a past form expresses an unreal present situation.',
      '"{a}" uses "will", which does not express an unreal present wish.',
      '"{b}" is a present form; after "wish" we move one step back into the past.',
    ],
  },
  b2_causative: {
    level: 'B2',
    topic: 'Causative have/get',
    rule: 'To say that someone else does a service for us, use have/get + object (a thing) + past participle.',
    roles: [
      '"{c}" is correct: have/get + object + past participle.',
      '"{a}" is the base form; "have + object + base verb" needs a PERSON as the object (have the mechanic repair it), not a thing.',
      '"{b}" is an -ing form, which does not express that a service was done for us.',
    ],
  },
  b2_despite: {
    level: 'B2',
    topic: 'Despite / in spite of + -ing',
    rule: '"Despite" and "in spite of" are prepositions: they are followed by a noun or an -ing form, never by a full clause or an infinitive.',
    roles: [
      '"{c}" is correct: despite + -ing form.',
      '"{a}" is a full clause (subject + verb), which cannot follow "despite"; we would need "although" instead.',
      '"{b}" is a to-infinitive, which cannot follow a preposition like "despite".',
    ],
  },
  b2_gerund: {
    level: 'B2',
    topic: 'Verb + -ing',
    rule: 'Verbs such as deny, avoid, consider, suggest, admit, mind, finish, recommend, risk, enjoy and keep are followed by an -ing form (gerund).',
    roles: [
      '"{c}" is correct: this verb is followed by an -ing form.',
      '"{a}" is a to-infinitive, which does not follow this verb.',
      '"{b}" is the base form, which does not follow this verb.',
    ],
  },
  b2_nondefining: {
    level: 'B2',
    topic: 'Non-defining relative clauses',
    rule: 'A non-defining relative clause adds extra information between commas. It uses who (people), which (things), whose (possession) or where (places), but never "that".',
    why: {
      which: '"which" introduces extra information about a thing, between commas.',
      who: '"who" introduces extra information about a person, between commas.',
      whose: '"whose" shows possession and must be followed by a noun.',
      where: '"where" refers to a place and is followed by a complete clause.',
      that: '"that" cannot be used in a non-defining relative clause (one between commas).',
      what: '"what" means "the thing that"; it cannot refer back to a noun already mentioned.',
      whom: '"whom" refers to a person as the OBJECT of the verb, not as the subject.',
    },
  },
  b2_rather: {
    level: 'B2',
    topic: 'Would rather + another subject',
    rule: 'When we prefer that ANOTHER person does something, we use would rather + subject + past simple (the meaning is present or future).',
    roles: [
      '"{c}" is correct: would rather + another subject + past simple.',
      '"{a}" uses "will", which is not possible after "would rather + subject".',
      '"{b}" is a to-infinitive, which is not used after "would rather".',
    ],
  },
  b2_contrast: {
    level: 'B2',
    topic: 'Contrast: although / despite / however',
    rule: 'Contrast words have different grammar: although/even though + clause; despite/in spite of + noun or -ing; however between sentences.',
    why: {
      although: '"although" must be followed by a full clause (subject + verb).',
      'even though': '"even though" must be followed by a full clause (subject + verb).',
      despite: '"despite" must be followed by a noun or an -ing form, not by a full clause.',
      'in spite of': '"in spite of" must be followed by a noun or an -ing form, not by a full clause.',
      however: '"however" links two separate sentences (usually followed by a comma); it cannot introduce a clause or noun inside the same sentence like this.',
      'in spite': '"in spite" is incomplete: the correct expression is "in spite of".',
      whereas: '"whereas" compares two contrasting facts; it is followed by a full clause.',
    },
  },
  b2_passive_cont: {
    level: 'B2',
    topic: 'Passive: continuous and perfect',
    rule: 'Passive forms keep the tense of the verb "be": is being done (now), has been done (up to now), was being done (in progress in the past).',
    roles: [
      '"{c}" is the correct passive form for this time and meaning.',
      '"{a}" is active. It makes the subject the doer of the action, which does not make sense here.',
      '"{b}" is also active, so the subject would be doing the action itself.',
    ],
  },

  // ───────────────────────────── C1 ─────────────────────────────
  c1_inv_adv: {
    level: 'C1',
    topic: 'Inversion after negative adverbs',
    rule: 'When a negative or limiting adverbial (Rarely, Seldom, Never, Little, Hardly ever, Under no circumstances, At no time, On no account) begins the sentence, we invert: auxiliary + subject + verb.',
    roles: [
      '"{c}" is correct: auxiliary + subject + verb after the fronted negative adverbial.',
      '"{a}" uses normal word order, which is not possible after a fronted negative adverbial.',
      '"{b}" keeps the subject before the auxiliary; inversion requires the auxiliary first.',
    ],
  },
  c1_inv_only: {
    level: 'C1',
    topic: 'Inversion after "Not until" / "Only..."',
    rule: 'After a fronted "Not until...", "Only when...", "Only after...", "Only then" or "Only by...", the MAIN clause is inverted: auxiliary + subject + verb.',
    roles: [
      '"{c}" is correct: the main clause is inverted (auxiliary + subject + base verb/participle).',
      '"{a}" uses normal word order, which is not possible after this fronted expression.',
      '"{b}" is not a correct verb form: the auxiliary does not match the verb (had + base form, or did + past form).',
    ],
  },
  c1_mixed: {
    level: 'C1',
    topic: 'Mixed conditional',
    rule: 'A mixed conditional links an imaginary PAST condition (if + had + past participle) to a PRESENT result (would + base verb or would be + -ing). Words like now, today or still signal the present result.',
    roles: [
      '"{c}" is correct: would + base verb (or would be + -ing) for a present result of a past condition.',
      '"{a}" uses "will", which is for real future situations, not for an imaginary result.',
      '"{b}" is the past perfect, which belongs in the if-clause, not in the result clause.',
    ],
  },
  c1_subjunctive: {
    level: 'C1',
    topic: 'Subjunctive after essential / insist / recommend',
    rule: 'After expressions like it is essential/vital/important that, or verbs like insist, recommend, suggest, demand, request + that, formal English uses the subjunctive: the base form for every subject (no -s, no to).',
    roles: [
      '"{c}" is correct: the subjunctive uses the bare base form.',
      '"{a}" is a to-infinitive, which cannot follow "that" + subject.',
      '"{b}" is an -ing form, which cannot be the main verb of the that-clause.',
    ],
  },
  c1_subj_passive: {
    level: 'C1',
    topic: 'Passive subjunctive',
    rule: 'The passive subjunctive is "be + past participle" for every subject (insisted that the issue be addressed).',
    roles: [
      '"{c}" is correct: be + past participle, the passive subjunctive.',
      '"{a}" is a to-infinitive, which cannot follow "that" + subject; it is also active.',
      '"{b}" is an -ing form, which cannot be the main verb of the that-clause.',
    ],
  },
  c1_perf_part: {
    level: 'C1',
    topic: 'Perfect participle clauses',
    rule: 'A perfect participle (Having + past participle) shows that an action was completed before the action in the main clause. The subject must be the same in both parts.',
    roles: [
      '"{c}" is correct: Having + past participle.',
      '"{a}" is not grammatical: after "Having" we need a past participle, not a base verb.',
      '"{b}" is not grammatical: "To having" is not an English structure.',
    ],
  },
  c1_inv_cond: {
    level: 'C1',
    topic: 'Inverted conditionals (Had / Should / Were)',
    rule: 'In formal English, "if" can be dropped by inverting: Had + subject + past participle (= If ... had), Should + subject + verb (= If ... should), Were + subject + to/adjective (= If ... were).',
    roles: [
      '"{c}" is correct: the inverted form replaces "if".',
      '"{a}" is a direct-question form, which cannot replace "if".',
      '"{b}" uses the wrong auxiliary/tense for this conditional.',
    ],
  },
  c1_passive_inf: {
    level: 'C1',
    topic: 'Passive infinitive',
    rule: 'Adjectives and verbs like likely, unlikely, expected, need, want and due are followed by a to-infinitive. When the subject receives the action, use the passive infinitive: to be + past participle.',
    roles: [
      '"{c}" is correct: to be + past participle (passive infinitive).',
      '"{a}" is not grammatical: "to" here is part of an infinitive, so it cannot be followed by -ing.',
      '"{b}" is a passive -ing form, but this word is followed by a to-infinitive, not by -ing.',
    ],
  },
  c1_regret: {
    level: 'C1',
    topic: 'Past criticism and regret',
    rule: '"Should have / shouldn\'t have + past participle" criticises a past action or expresses regret about it.',
    roles: [
      '"{c}" is correct: should(n\'t) have + past participle expresses regret or criticism about the past.',
      '"{a}" refers to the present or future, so it cannot express regret about something that already happened.',
      '"{b}" expresses a deduction (what we think probably happened), not regret or criticism.',
    ],
  },
  c1_part_clause: {
    level: 'C1',
    topic: 'Participle clauses',
    rule: 'A participle clause can replace a relative or adverbial clause: -ing for an active meaning (= who knows), past participle for a passive meaning (= which was built).',
    roles: [
      '"{c}" is the participle with the correct meaning (active -ing or passive past participle).',
      '"{a}" is a finite verb; it would need a subject or a relative pronoun (who/which) to be correct here.',
      '"{b}" is a participle with the wrong meaning (active instead of passive, or passive instead of active).',
    ],
  },

  // ───────────────────────────── C2 ─────────────────────────────
  c2_were_to: {
    level: 'C2',
    topic: 'Were + subject + to (hypothetical)',
    rule: '"Were + subject + to + base verb" is a formal way to express an unlikely future condition (= If ... were to). The result clause uses would/could/might + base verb.',
    roles: [
      '"{c}" is correct: would/could/might + base verb in the result clause.',
      '"{a}" uses "will", which does not match a hypothetical condition.',
      '"{b}" is the past perfect, which does not express the result of a hypothetical future condition.',
    ],
  },
  c2_no_sooner: {
    level: 'C2',
    topic: 'No sooner ... than / Hardly ... when',
    rule: 'These fixed structures describe one event happening immediately after another. Each opening word has its own partner.',
    why: {
      than: '"than" is the partner of "No sooner" (No sooner had X happened than Y happened).',
      when: '"when" is the partner of "Hardly", "Scarcely" and "Barely" (Hardly had X happened when Y happened).',
      then: '"then" is an adverb of sequence; it cannot complete this correlative structure.',
      that: '"that" cannot complete this correlative structure.',
      as: '"as" cannot complete this correlative structure.',
    },
  },
  c2_however: {
    level: 'C2',
    topic: 'However / whatever / no matter (concession)',
    rule: '"However + adjective/adverb" means "no matter how"; "whatever (+ noun)" means "no matter what"; "whoever" means "no matter who".',
    why: {
      however: '"however" + adjective/adverb + subject + verb means "no matter how".',
      whatever: '"whatever" means "no matter what"; it goes with a noun or stands alone, not before an adjective.',
      although: '"although" must be followed directly by a full clause (subject + verb), not by an adjective.',
      whoever: '"whoever" means "no matter who" and refers to a person.',
      whichever: '"whichever" means "no matter which (of a limited set)" and goes with a noun.',
      wherever: '"wherever" means "no matter where" and refers to places.',
      'even if': '"even if" must be followed directly by a full clause.',
    },
  },
  c2_so_inv: {
    level: 'C2',
    topic: 'So / Such inversion',
    rule: 'When "So + adjective" or "Such" begins the sentence for emphasis, the verb comes before the subject: So complex was the fault that... / Such was the demand that...',
    roles: [
      '"{c}" is correct: inverted order (verb before subject) after the fronted "So/Such".',
      '"{a}" uses normal word order, which is not possible after a fronted "So + adjective" or "Such".',
      '"{b}" uses the wrong verb or a wrong word order for this structure.',
    ],
  },
  c2_as_though: {
    level: 'C2',
    topic: 'As if / as though + unreal past',
    rule: 'After "as if / as though", the past perfect describes an unreal or untrue earlier situation, and the past simple an unreal present one.',
    roles: [
      '"{c}" is correct: the tense is moved back to show the situation is not real.',
      '"{a}" is a real (indicative) present-related form, which does not show that the situation was untrue.',
      '"{b}" uses "would", which does not express an unreal earlier situation after "as if / as though".',
    ],
  },
  c2_fused: {
    level: 'C2',
    topic: 'What (fused relative) vs which / that',
    rule: '"What" contains its own antecedent: it means "the thing(s) that". "Which" and "that" need a noun before them to refer to.',
    why: {
      what: '"what" means "the thing that" and needs no noun before it.',
      which: '"which" must refer back to a noun or idea already mentioned; here there is no such noun.',
      that: '"that" as a relative pronoun needs a noun before it; it cannot mean "the thing that".',
      'which it': '"which it" is not grammatical here; "which" needs a noun to refer to.',
      whatever: '"whatever" means "anything that" or "no matter what", which changes the meaning here.',
      'that which': '"that which" is extremely formal and not natural in this sentence.',
    },
  },
  c2_correl: {
    level: 'C2',
    topic: 'Correlative structures',
    rule: 'Some structures come in fixed pairs: not so much ... as, not only ... but (also), neither ... nor, whether ... or, rather than.',
    why: {
      as: '"as" completes "not so much X as Y" (= Y rather than X) and "as ... as" comparisons.',
      than: '"than" follows comparatives and "rather"; it does not complete "not so much".',
      but: '"but" completes "not only ... but (also)".',
      nor: '"nor" completes "neither ... nor".',
      or: '"or" completes "either ... or" and "whether ... or".',
      'but rather than': '"but rather than" is not a correct way to complete this structure.',
      and: '"and" completes "both ... and"; it does not complete this structure.',
      so: '"so" does not complete this structure.',
    },
  },
  c2_but_for: {
    level: 'C2',
    topic: 'Had it not been for / Were it not for',
    rule: '"Had it not been for + noun" (= if it had not been for) talks about an unreal past; "Were it not for + noun" (= if it were not for) talks about an unreal present.',
    roles: [
      '"{c}" is the correct inverted counterfactual form.',
      '"{a}" is not correct: "would" is not used in the if-clause of an unreal conditional.',
      '"{b}" is not grammatical: it mixes two different structures.',
    ],
  },
  c2_the_more: {
    level: 'C2',
    topic: 'The more ..., the more ...',
    rule: 'Correlative comparatives use "the + comparative" at the start of BOTH clauses, followed by normal word order (subject + verb): The sooner we start, the sooner we finish.',
    roles: [
      '"{c}" is correct: the + comparative, then subject + verb in normal order.',
      '"{a}" has the wrong word order for the second clause.',
      '"{b}" is missing "the" or uses the wrong structure for the second clause.',
    ],
  },
  c2_agree: {
    level: 'C2',
    topic: 'Advanced subject–verb agreement',
    rule: 'The verb must agree with the real subject, which is not always the nearest noun.',
    roles: [
      '"{c}" agrees with the real subject.',
      '"{a}" does not agree with the real subject of the verb.',
      '"{b}" is not an appropriate verb form here (wrong number or an unnatural continuous form with a state verb).',
    ],
  },
  c2_high_time: {
    level: 'C2',
    topic: "It's (high) time + past",
    rule: '"It\'s time / It\'s high time / It\'s about time + subject + past simple" says that something should already be happening. The meaning is present, not past.',
    roles: [
      '"{c}" is correct: past simple after "It\'s (high) time + subject".',
      '"{a}" is the base/present form, which is not used after "It\'s time + subject".',
      '"{b}" uses "will", which is not used in this structure.',
    ],
  },
  c2_absolute: {
    level: 'C2',
    topic: 'Absolute constructions',
    rule: 'An absolute construction is noun + participle (without a conjunction) acting as an adverbial clause: The meeting being over, we left. / Weather permitting, we will sail.',
    roles: [
      '"{c}" is correct: noun + participle forms the absolute clause.',
      '"{a}" is a finite verb; two clauses joined only by a comma would need a conjunction (because, when, if).',
      '"{b}" is a participle with the wrong form or meaning for this construction.',
    ],
  },
};
