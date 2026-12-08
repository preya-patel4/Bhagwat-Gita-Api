/**
 * Bhagavad Gita Official Project Data Repository
 * Contains all 18 Chapters metadata, famous verses, life dilemmas, quotes & AI corpus.
 */

const GITA_DATA = {
  chapters: [
    {
      number: 1,
      sanskrit: "अर्जुनविषादयोग",
      name: "Arjuna Visada Yoga",
      translation: "The Yoga of Arjuna's Despair",
      category: "Karma Yoga",
      verses_count: 47,
      summary: "On the battlefield of Kurukshetra, observing both armies ready to clash, Arjuna is overcome by overwhelming sorrow, moral dilemma, and despair at the thought of slaying his kinsmen, teachers, and loved ones. He drops his bow Gandiva and surrenders to grief.",
      key_teachings: "The human dilemma of moral confusion, attachment, and the necessity of seeking supreme spiritual counsel when intellectual reasoning collapses.",
      slug: "chapter1.html"
    },
    {
      number: 2,
      sanskrit: "सांख्ययोग",
      name: "Sankhya Yoga",
      translation: "The Yoga of Analytical Knowledge",
      category: "Karma Yoga",
      verses_count: 72,
      summary: "The master condensation of the entire Gita. Lord Krishna consoles Arjuna, reveals the eternal, indestructible nature of the Soul (Atman), introduces the wisdom of Nishkama Karma (selfless action without attachment to fruits), and describes the traits of a Sthitaprajna (person of steady wisdom).",
      key_teachings: "The soul never dies; grief for the body is delusion. Do your duty without obsession over results.",
      slug: "chapter2.html"
    },
    {
      number: 3,
      sanskrit: "कर्मयोग",
      name: "Karma Yoga",
      translation: "The Yoga of Selfless Action",
      category: "Karma Yoga",
      verses_count: 43,
      summary: "Lord Krishna establishes that nobody in this cosmos can remain inactive for even a single moment. Renunciation does not mean abandoning work, but performing duties with devotion for the welfare of the world (Lokasamgraha) free from selfish greed.",
      key_teachings: "Perform action as sacred offering; inaction is delusion; tame lust and anger, the eternal inner enemies.",
      slug: "chapter3.html"
    },
    {
      number: 4,
      sanskrit: "ज्ञानकर्मसंन्यासयोग",
      name: "Jnana Karma Sanyasa Yoga",
      translation: "The Yoga of Knowledge and the Disciplines of Action",
      category: "Karma Yoga",
      verses_count: 42,
      summary: "Krishna reveals the divine lineage of this eternal wisdom, the purpose of divine avatars ('Yada Yada Hi Dharmasya'), the spiritual sacrifice of work into the fire of wisdom, and how knowledge purifies all accumulated karmic reactions.",
      key_teachings: "Divine incarnation occurs to protect the righteous; divine knowledge burns karmic bonds to ashes.",
      slug: "chapter4.html"
    },
    {
      number: 5,
      sanskrit: "कर्मसंन्यासयोग",
      name: "Karma Sanyasa Yoga",
      translation: "The Yoga of Renunciation of Action",
      category: "Karma Yoga",
      verses_count: 29,
      summary: "Krishna harmonizes the path of outward renunciation (Sanyasa) with selfless engaged action (Karma Yoga). He demonstrates that Karma Yoga is easier, safer, and brings steady peace like a lotus leaf untouched by the water in which it blooms.",
      key_teachings: "The lotus leaf metaphor: live in the world without being stained by worldliness; attain equanimity.",
      slug: "chapter5.html"
    },
    {
      number: 6,
      sanskrit: "ध्यानयोग",
      name: "Dhyana Yoga",
      translation: "The Yoga of Meditation",
      category: "Karma Yoga",
      verses_count: 47,
      summary: "A profound practical manual on meditation, breath control, and mind mastery. Krishna explains that the mind can be one's greatest friend or worst enemy. He guides Arjuna on posture, moderation in food and sleep, and promises that no sincere effort on the spiritual path is ever wasted.",
      key_teachings: "Elevate yourself through your mind; master restless thoughts through persistent practice (Abhyasa) and detachment (Vairagya).",
      slug: "chapter6.html"
    },
    {
      number: 7,
      sanskrit: "ज्ञानविज्ञानयोग",
      name: "Gyaan Vigyana Yoga",
      translation: "The Yoga of Knowledge and Realization",
      category: "Bhakti Yoga",
      verses_count: 30,
      summary: "Krishna unveils the divine architecture of reality: His lower material nature (matter, intellect, ego) and His higher spiritual nature (the life force holding all universes like pearls upon a string). He explains the veil of Maya and the four kinds of devotees.",
      key_teachings: "God is the fragrance of the earth, the light of the sun, and the pure life in all beings.",
      slug: "chapter7.html"
    },
    {
      number: 8,
      sanskrit: "अक्षरब्रह्मयोग",
      name: "Akshara Brahma Yoga",
      translation: "The Yoga of the Imperishable Absolute",
      category: "Bhakti Yoga",
      verses_count: 28,
      summary: "Arjuna asks about Brahman, Karma, and Adhyatma. Krishna explains the immense power of the final thought at the moment of death. Whoever remembers the Supreme at life's departure transcends the cycle of rebirth and attains the eternal abode.",
      key_teachings: "Constant daily remembrance shapes our final conscious transition to ultimate liberation.",
      slug: "chapter8.html"
    },
    {
      number: 9,
      sanskrit: "राजविद्याराजगुह्ययोग",
      name: "Raja Vidya Raja Guhya Yoga",
      translation: "The Yoga of Sovereign Science and Sovereign Secret",
      category: "Bhakti Yoga",
      verses_count: 34,
      summary: "The most confidential royal wisdom: Krishna explains His omnipresence in the cosmic creation. He affirms that even the simplest leaf, flower, fruit, or water offered with genuine love is joyfully received, and promises 'Yoga-kshemam Vahamyaham'—He carries the burdens of those who surrender to Him.",
      key_teachings: "Pure unconditional devotion needs no lavish ritual; God guarantees protection to those who fix their mind on Him.",
      slug: "chapter9.html"
    },
    {
      number: 10,
      sanskrit: "विभूतियोग",
      name: "Vibhooti Yoga",
      translation: "The Yoga of Divine Glories",
      category: "Bhakti Yoga",
      verses_count: 42,
      summary: "To inspire deeper devotion and cosmic contemplation, Krishna enumerates His divine manifestations across all realms: of lights He is the radiant Sun, of mountains He is Meru, of rivers the Ganges, of sounds the sacred Om, and the silence of secret things.",
      key_teachings: "Whatever is radiant, noble, glorious, and powerful in this universe is merely a spark of the divine majesty.",
      slug: "chapter10.html"
    },
    {
      number: 11,
      sanskrit: "विश्वरूपदर्शनयोग",
      name: "Vishwaroopa Darshana Yoga",
      translation: "The Vision of the Cosmic Universal Form",
      category: "Bhakti Yoga",
      verses_count: 55,
      summary: "Arjuna requests to behold the cosmic universal form. Krishna grants him divine spiritual eyes. Arjuna witnesses an infinite, awe-inspiring, blazing vision of all galaxies, gods, time itself devouring warriors, and the ultimate truth of the cosmos. Awed and humbled, Arjuna begs for Krishna's gentle four-armed and human form.",
      key_teachings: "God encompasses both creation and dissolution; time (Kala) marches inexorably; surrender with awe and love.",
      slug: "chapter11.html"
    },
    {
      number: 12,
      sanskrit: "भक्तियोग",
      name: "Bhakti Yoga",
      translation: "The Yoga of Devotion",
      category: "Bhakti Yoga",
      verses_count: 20,
      summary: "Arjuna asks whether worshipping the personal form of God or meditating upon the unmanifest formless Brahman is higher. Krishna clarifies that while both lead to the same goal, the personal devotional path is more natural and accessible for embodied beings. He outlines the 35 divine virtues of a true devotee.",
      key_teachings: "The devotee free from malice, compassionate, patient, forgiving, and unaffected by praise or blame is immensely dear to God.",
      slug: "chapter12.html"
    },
    {
      number: 13,
      sanskrit: "क्षेत्रक्षेत्रज्ञविभागयोग",
      name: "Ksetra Ksetrajna Vibhaaga Yoga",
      translation: "The Yoga of the Field and Knower of the Field",
      category: "Jnana Yoga",
      verses_count: 35,
      summary: "Krishna dissects reality into Kshetra (the physical body, senses, desires, mind—the temporary field of experience) and Kshetrajna (the conscious soul and Supersoul—the eternal knower of the field). True wisdom is realizing that you are the eternal observer, not the ephemeral field.",
      key_teachings: "Detach your identity from physical sensations and mental fluctuations; rest in the immortal consciousness.",
      slug: "chapter13.html"
    },
    {
      number: 14,
      sanskrit: "गुणत्रयविभागयोग",
      name: "Gunatraya Vibhaga Yoga",
      translation: "The Yoga of the Three Modes of Material Nature",
      category: "Jnana Yoga",
      verses_count: 27,
      summary: "A profound psychological analysis of the three fundamental cosmic modes (Gunas): Sattva (harmony, clarity, purity), Rajas (passion, restless desire, agitation), and Tamas (lethargy, delusion, inertia). Krishna explains how to elevate from Tamas to Rajas, from Rajas to Sattva, and finally transcend all three.",
      key_teachings: "Understand how the Gunas govern your moods, diet, decisions, and habits; become a Gunatita (one who has transcended nature's pull).",
      slug: "chapter14.html"
    },
    {
      number: 15,
      sanskrit: "पुरुषोत्तमयोग",
      name: "Purushottama Yoga",
      translation: "The Yoga of the Supreme Divine Personality",
      category: "Jnana Yoga",
      verses_count: 20,
      summary: "Using the vivid allegory of the inverted sacred Ashvattha (Banyan) tree whose roots are above and branches below, Krishna instructs how to cut down attachment with the sharp axe of non-attachment. He reveals the three purushas (perishable matter, imperishable souls, and the supreme Purushottama).",
      key_teachings: "Sever entanglement in transient material cravings; attain the eternal spiritual sun that illuminates all existence.",
      slug: "chapter15.html"
    },
    {
      number: 16,
      sanskrit: "दैवासुरसम्पद्विभागयोग",
      name: "Daivasura Sampad Vibhaga Yoga",
      translation: "The Yoga of Divine and Demonic Natures",
      category: "Jnana Yoga",
      verses_count: 24,
      summary: "Krishna delineates the 26 divine qualities (fearlessness, purity of heart, charity, non-violence, truthfulness, modesty) and demonic traits (hypocrisy, arrogance, harshness, conceit, ignorance). He warns against the three triple gates to self-destruction: Lust, Anger, and Greed.",
      key_teachings: "Cultivate divine virtues; conquer lust, anger, and greed which blind the intellect and ruin peace.",
      slug: "chapter16.html"
    },
    {
      number: 17,
      sanskrit: "श्रद्धात्रयविभागयोग",
      name: "Sraddhatraya Vibhaga Yoga",
      translation: "The Yoga of the Three Divisions of Faith",
      category: "Jnana Yoga",
      verses_count: 28,
      summary: "Arjuna asks about the nature of faith. Krishna reveals that human faith, diet, worship, speech, and penance all reflect the three Gunas. He teaches the threefold discipline of body, speech, and mind, and explains the supreme purifying mantra 'OM TAT SAT'.",
      key_teachings: "Speak words that cause no hurt, that are truthful, pleasant, and beneficial; align your lifestyle with Sattva.",
      slug: "chapter17.html"
    },
    {
      number: 18,
      sanskrit: "मोक्षसंन्यासयोग",
      name: "Moksha Sanyaas Yoga",
      translation: "The Yoga of Ultimate Liberation and Surrender",
      category: "Jnana Yoga",
      verses_count: 78,
      summary: "The grand synthesis of the Bhagavad Gita. Krishna clarifies the difference between Tyaga (renouncing the fruits of work) and Sanyasa. He reviews human psychology through the lens of the Gunas and delivers the ultimate, heart-stirring message of total surrender: 'Sarva-dharman parityajya mam ekam saranam vraja'. Arjuna's doubts vanish; he picks up his Gandiva bow, ready to fulfill his destiny.",
      key_teachings: "Surrender all anxieties unto the Divine; do your righteous duty fearlessly; victory and moral triumph are assured.",
      slug: "chapter18.html"
    }
  ],

  // Famous authentic Verses
  verses: [
    {
      chapter: 1,
      verse: 1,
      ref: "BG 1.1",
      sanskrit: "धृतराष्ट्र उवाच |\nधर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः |\nमामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय || १.१ ||",
      transliteration: "dhṛtarāṣṭra uvāca\ndharma-kṣetre kuru-kṣetre samavetā yuyutsavaḥ\nmāmakāḥ pāṇḍavāś caiva kim akurvata sañjaya",
      word_meanings: "dhṛtarāṣṭraḥ uvāca—King Dhritarashtra said; dharma-kṣetre—on the field of sacred duty; kuru-kṣetre—at Kurukshetra; samavetāḥ—assembled; yuyutsavaḥ—desiring to fight; māmakāḥ—my party (the Kauravas); pāṇḍavāḥ—the sons of Pandu; ca—and; eva—certainly; kim—what; akurvata—did they do; sañjaya—O Sanjaya.",
      translation: "Dhritarashtra said: O Sanjaya, assembled on the sacred field of Kurukshetra, eager for battle, what did my sons and the sons of Pandu do?",
      translation_hi: "धृतराष्ट्र ने कहा: हे संजय! धर्मभूमि कुरुक्षेत्र में युद्ध की इच्छा से एकत्र हुए मेरे पुत्रों तथा पाण्डु के पुत्रों ने क्या किया?",
      commentary: "The Bhagavad Gita opens with the blind king Dhritarashtra asking his minister Sanjaya what happened on the battlefield. His opening words 'Dharma-kshetre Kuru-kshetre' highlight the central theme: life is a sacred battlefield where the divine forces of righteousness (Pandavas) confront the blind egoic tendencies of ignorance and greed (Kauravas)."
    },
    {
      chapter: 2,
      verse: 47,
      ref: "BG 2.47",
      sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन |\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि || २.४७ ||",
      transliteration: "karmaṇy-evādhikāras te mā phaleṣu kadācana\nmā karma-phala-hetur bhūr mā te saṅgo 'stv akarmaṇi",
      word_meanings: "karmaṇi—in prescribed duties; eva—only; adhikāraḥ—right / privilege; te—of yours; mā—never; phaleṣu—in the fruits; kadācana—at any time; mā—never; karma-phala—results of work; hetuḥ—cause / motivation; bhūḥ—be; mā—never; te—your; saṅgaḥ—attachment; astu—let there be; akarmaṇi—in inaction.",
      translation: "You have a right only to perform your prescribed duty, but never to the fruits of action. Never let the fruits of action be your motive, nor let your attachment be to inaction.",
      translation_hi: "तुम्हारा अधिकार केवल कर्म करने में है, उसके फलों में कभी नहीं। इसलिए तुम कर्मों के फल के हेतु मत बनो और तुम्हारी आसक्ति कर्म न करने में भी न हो।",
      commentary: "This is arguably the most famous and psychologically liberating verse in world literature. Anxious overthinking originates when human consciousness fixates on uncertain future outcomes rather than 100% focused excellence in the present moment. By detaching ego from results, you achieve peak performance, inner tranquility, and freedom from burnout."
    },
    {
      chapter: 2,
      verse: 20,
      ref: "BG 2.20",
      sanskrit: "न जायते म्रियते वा कदाचिन्\nनायं भूत्वा भविता वा न भूयः |\nअजो नित्यः शाश्वतोऽयं पुराणो\nन हन्यते हन्यमाने शरीरे || २.२० ||",
      transliteration: "na jāyate mriyate vā kadācin\nnāyaṁ bhūtvā bhavitā vā na bhūyaḥ\najo nityaḥ śāśvato 'yaṁ purāṇo\nna hanyate hanyamāne śarīre",
      word_meanings: "na—never; jāyate—is born; mriyate—dies; vā—or; kadācit—at any time; na—not; ayam—this (soul); bhūtvā—having come into being; bhavitā—will come into being; vā—or; na—not; bhūyaḥ—again; ajaḥ—unborn; nityaḥ—eternal; śāśvataḥ—ever-existing; ayam—this; purāṇaḥ—primeval; na hanyate—is not killed; hanyamāne—when killed; śarīre—the physical body.",
      translation: "The soul is neither born nor does it die at any time. It has not come into being, does not come into being, and will not come into being. It is unborn, eternal, ever-existing, and primeval. It is not slain when the body is slain.",
      translation_hi: "आत्मा किसी काल में भी न जन्मता है और न मरता है। यह न उत्पन्न होकर फिर होने वाला ही है। क्योंकि यह अजन्मा, नित्य, शाश्वत और पुरातन है; शरीर के मारे जाने पर भी यह नहीं मारा जाता।",
      commentary: "Lord Krishna removes the fear of death and grief over loss. Our core reality is pure, immortal consciousness (Atman). Just as a person changes worn-out clothes for new garments, the soul merely sheds worn-out physical bodies."
    },
    {
      chapter: 4,
      verse: 7,
      ref: "BG 4.7",
      sanskrit: "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत |\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् || ४.७ ||",
      transliteration: "yadā yadā hi dharmasya glānir bhavati bhārata\nabhyutthānam adharmasya tadātmānaṁ sṛjāmy aham",
      word_meanings: "yadā yadā—whenever and wherever; hi—certainly; dharmasya—of righteousness; glāniḥ—decline / decay; bhavati—manifests; bhārata—O descendant of Bharata; abhyutthānam—uprising / predominance; adharmasya—of unrighteousness; tadā—at that time; ātmānam—Myself; sṛjāmi—manifest / create; aham—I.",
      translation: "Whenever and wherever there is a decline in righteousness, O Arjuna, and an uprising of unrighteousness, at that time I manifest Myself upon earth.",
      translation_hi: "हे भारत! जब-जब धर्म की हानि और अधर्म की वृद्धि होती है, तब-तब मैं अपने रूप को रचता हूँ अर्थात साकार रूप से प्रकट होता हूँ।",
      commentary: "The eternal promise of cosmic balance: the universe does not abandon the righteous. Whenever falsehood threatens to extinguish truth, divine order intervenes to re-establish justice and restore harmony."
    },
    {
      chapter: 6,
      verse: 5,
      ref: "BG 6.5",
      sanskrit: "उद्धरेदात्मनात्मानं नात्मानमवसादयेत् |\nआत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः || ६.५ ||",
      transliteration: "uddhared ātmanātmānaṁ nātmānam avasādayet\nātmaiva hy ātmano bandhur ātmaiva ripur ātmanaḥ",
      word_meanings: "uddharet—one must elevate; ātmanā—by one's own mind; ātmānam—the self; na—never; ātmānam—oneself; avasādayet—degrade / despair; ātmā—mind / self; eva—certainly; hi—indeed; ātmanaḥ—of the self; bandhuḥ—friend; ātmā—mind; eva—certainly; ripuḥ—enemy; ātmanaḥ—of the self.",
      translation: "Elevate yourself through the power of your own mind, and do not degrade yourself. For the mind alone is the friend of the self, and the mind alone is the enemy of the self.",
      translation_hi: "मनुष्य को चाहिए कि वह अपने मन के द्वारा अपना उद्धार करे, अपना पतन न होने दे; क्योंकि मन ही आत्मा का मित्र है और मन ही आत्मा का शत्रु है।",
      commentary: "A cornerstone of cognitive mastery and emotional sovereignty. No external person can harm you as much as an undisciplined mind, and no external benefactor can uplift you more than a calm, disciplined, and purposeful mind."
    },
    {
      chapter: 9,
      verse: 22,
      ref: "BG 9.22",
      sanskrit: "अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते |\nतेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् || ९.२२ ||",
      transliteration: "ananyāś cintayanto māṁ ye janāḥ paryupāsate\nteṣāṁ nityābhiyuktānāṁ yoga-kṣemaṁ vahāmy aham",
      word_meanings: "ananyāḥ—with single-minded focus; cintayantaḥ—contemplating; mām—upon Me; ye—who; janāḥ—people; paryupāsate—worship; teṣām—for them; nitya—constantly; abhiyuktānām—persevering in devotion; yoga—providing what is needed; kṣemam—protecting what they have; vahāmi—carry / bear; aham—I.",
      translation: "To those who always remember Me with focused devotion, meditating upon My transcendental form, I personally supply what they lack and preserve what they already have.",
      translation_hi: "जो अनन्य भक्तजन निरंतर मेरा स्मरण करते हुए निष्काम भाव से मेरी उपासना करते हैं, उन नित्ययुक्त पुरुषों के योग-क्षेम का वहन मैं स्वयं करता हूँ।",
      commentary: "Yoga-kshemam Vahamyaham: God takes full responsibility for the spiritual and material wellbeing of those who live in alignment with higher consciousness, clearing existential anxiety and loneliness."
    },
    {
      chapter: 18,
      verse: 66,
      ref: "BG 18.66",
      sanskrit: "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज |\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः || १८.६६ ||",
      transliteration: "sarva-dharmān parityajya mām ekaṁ śaraṇaṁ vraja\nahaṁ tvāṁ sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ",
      word_meanings: "sarva-dharmān—all varieties of religious duties and obligations; parityajya—relinquishing; mām—unto Me; ekam—only; śaraṇam—refuge / surrender; vraja—go; aham—I; tvām—you; sarva—from all; pāpebhyaḥ—sins and karmic reactions; mokṣayiṣyāmi—will liberate; mā—do not; śucaḥ—grieve / fear.",
      translation: "Abandon all varieties of worldly dogmas and simply surrender unto Me alone. I shall deliver you from all sinful reactions; do not grieve or fear.",
      translation_hi: "सम्पूर्ण धर्मों को अर्थात् सम्पूर्ण कर्तव्य-कर्मों को मुझे समर्पित करके तू केवल मेरी शरण में आ जा। मैं तुझे समस्त पापों से मुक्त कर दूँगा, तू शोक मत कर।",
      commentary: "The ultimate crest-jewel of the Gita: the Charama Shloka. After 18 chapters of detailed philosophical reasoning, Krishna offers the supreme sanctuary: when you surrender the burden of your ego and outcome to the Divine, you step into complete fearlessness and liberation."
    }
  ],

  // Interactive Life Dilemmas (Mood Problem Solver)
  dilemmas: [
    {
      id: "anxiety",
      title: "Feeling Overwhelmed & Anxious",
      icon: "bi-lightning-charge",
      verse_ref: "BG 2.14 & BG 2.47",
      sanskrit_excerpt: "मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः | आगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत ||",
      advice: "Lord Krishna tells Arjuna: Physical sensations, pleasure and pain, praise and blame are fleeting visitors like winter and summer. They come and go. Endure them patiently (Titiksha). When you stop fighting the storm in your mind and focus solely on your immediate actionable step without anxiety over tomorrow's results, mental peace immediately returns.",
      action_step: "Take 3 deep breaths. Write down 1 thing you can control right now and let go of 1 outcome that is out of your hands."
    },
    {
      id: "indecision",
      title: "Stuck in Decision Paralysis",
      icon: "bi-question-diamond",
      verse_ref: "BG 18.63",
      sanskrit_excerpt: "इति ते ज्ञानमाख्यातं गुह्याद्गुह्यतरं मया | विमृश्यैतदशेषेण यथेच्छसि तथा कुरु ||",
      advice: "After giving the most profound discourse in history, Krishna tells Arjuna: 'I have shared the deepest wisdom. Reflect upon it deeply in your intellect, and then act as you wish.' Gita does not force blind obedience. It demands that you elevate your intellect above emotional bias, evaluate duty over convenience, and courageously commit to action.",
      action_step: "Filter your options: Which choice aligns with long-term Dharma (integrity, growth, contribution) rather than short-term comfort? Choose that path."
    },
    {
      id: "motivation",
      title: "Lost Motivation & Procrastination",
      icon: "bi-hourglass-split",
      verse_ref: "BG 3.8",
      sanskrit_excerpt: "नियतं कुरु कर्म त्वं कर्म ज्यायो ह्यकर्मणः | शरीरयात्रापि च ते न प्रसिद्ध्येदकर्मणः ||",
      advice: "Krishna declares: Action is vastly superior to inaction. Even sustaining your physical life is impossible without action. Inaction breeds lethargy (Tamas) and fuels self-doubt. Motivation is not a precondition for action; action is the mother of motivation.",
      action_step: "Follow the 5-Minute Rule: Commit to doing just 5 minutes of your most resisted task right now. Action breaks inertia."
    },
    {
      id: "anger",
      title: "Struggling with Anger & Frustration",
      icon: "bi-fire",
      verse_ref: "BG 2.62-63",
      sanskrit_excerpt: "क्रोधाद्भवति संमोहः संमोहात्स्मृतिविभ्रमः | स्मृतिभ्रंशाद् बुद्धिनाशो बुद्धिनाशात्प्रणश्यति ||",
      advice: "Krishna reveals the psychological descent: Fixating on desires creates attachment; thwarted attachment creates anger; anger breeds delusion; delusion clouds memory; lost memory destroys discriminative intellect (Buddhi); and when intellect is ruined, a person destroys their own life.",
      action_step: "Pause before reacting. Anger is unmet expectation in disguise. Recognize the attachment beneath your anger and choose conscious response over impulsive reaction."
    },
    {
      id: "grief",
      title: "Dealing with Grief & Heartache",
      icon: "bi-heartbreak",
      verse_ref: "BG 2.22",
      sanskrit_excerpt: "वासांसि जीर्णानि यथा विहाय नवानि गृह्णाति नरोऽपराणि | तथा शरीराणि विहाय जीर्णान्यन्यानि संयाति नवानि देही ||",
      advice: "Just as a person casts off old garments and puts on new ones, the eternal soul sheds worn-out bodies and assumes new forms. What was loved in another person was their eternal spirit, which can never be harmed, burned, or destroyed. Their essence lives on in divine eternity.",
      action_step: "Honor your feelings without being consumed by them. Send silent prayers of love and gratitude to the soul that touched your life."
    },
    {
      id: "fear",
      title: "Paralyzed by Fear of Failure",
      icon: "bi-shield-exclamation",
      verse_ref: "BG 2.48",
      sanskrit_excerpt: "योगस्थः कुरु कर्माणि सङ्गं त्यक्त्वा धनञ्जय | सिद्ध्यसिद्ध्योः समो भूत्वा समत्वं योग उच्यते ||",
      advice: "Perform your duties remaining steadfast in Yoga, giving up attachment to success or failure. Equanimity of mind (Samatvam) in triumph and defeat is what true Yoga is called. When failure ceases to define your identity, fear dissolves into freedom.",
      action_step: "Redefine failure: it is merely data and experience. When you give your 100% effort as an offering, there is no true failure."
    }
  ],

  // Wisdom Quotes Database
  quotes: [
    {
      text: "You have a right to perform your prescribed duty, but never to the fruits of action.",
      source: "Bhagavad Gita 2.47",
      category: "Duty & Action"
    },
    {
      text: "The mind is restless and difficult to restrain, but it may be subdued by regular practice and detachment.",
      source: "Bhagavad Gita 6.35",
      category: "Mind & Focus"
    },
    {
      text: "A person can rise through the efforts of his own mind; or draw himself down, in the same manner. Because each person is his own friend or enemy.",
      source: "Bhagavad Gita 6.5",
      category: "Self-Mastery"
    },
    {
      text: "When meditation is mastered, the mind is unwavering like the flame of a lamp in a windless place.",
      source: "Bhagavad Gita 6.19",
      category: "Inner Peace"
    },
    {
      text: "Whenever dharma declines and the purpose of life is forgotten, I manifest myself on earth to protect the righteous and restore truth.",
      source: "Bhagavad Gita 4.7-8",
      category: "Dharma"
    },
    {
      text: "There is neither this world, nor the world beyond, nor happiness for the one who constantly doubts.",
      source: "Bhagavad Gita 4.40",
      category: "Faith & Courage"
    },
    {
      text: "He who has no attachments can truly love others, for his love is pure and divine.",
      source: "Bhagavad Gita 12.13",
      category: "Love & Devotion"
    },
    {
      text: "It is better to live your own destiny imperfectly than to live an imitation of somebody else's life with perfection.",
      source: "Bhagavad Gita 3.35",
      category: "Life Purpose"
    },
    {
      text: "Calmness, gentleness, silence, self-restraint, and purity: these are the disciplines of the mind.",
      source: "Bhagavad Gita 17.16",
      category: "Mind & Focus"
    },
    {
      text: "Whatever action a great person performs, common men follow. Whatever standards they set, the world follows.",
      source: "Bhagavad Gita 3.21",
      category: "Leadership"
    },
    {
      text: "The soul is neither born, nor does it die; it is eternal, indestructible, and beyond time.",
      source: "Bhagavad Gita 2.20",
      category: "Self-Mastery"
    },
    {
      text: "Abandon all varieties of worry and simply surrender unto Me. I shall deliver you from all fear and sorrow.",
      source: "Bhagavad Gita 18.66",
      category: "Inner Peace"
    }
  ],

  // Gita AI Intelligent Response Engine
  aiQA: [
    {
      keywords: ["anxious", "anxiety", "stress", "worried", "panic", "overthinking", "nervous", "tension"],
      response: `**Radhey Radhey. Peace be with your mind.**

In Bhagavad Gita (2.14 & 2.47), Lord Krishna counsels Arjuna on mastering anxiety:

> *"mātrā-sparśās tu kaunteya śītoṣṇa-sukha-duḥkha-dāḥ... karmaṇy evādhikāras te mā phaleṣu kadācana"*

**1. Recognize the nature of anxious thoughts:**
Anxiety arises when your attention leaves the **present task** and obsesses over an uncertain **future outcome**. Krishna reminds us that we hold ownership only over our present action (Karma), never over future results (Phala).

**2. Krishna's Practical Prescription:**
- **Detached Focus (Nishkama Karma):** Pour your heart into what you can do *right this moment*—study, work, breathe, or prepare.
- **Titiksha (Endurance):** Observe physical sensations without catastrophic stories. Just as seasons change from winter to summer, this anxious wave will naturally pass.
- **Surrender Outcomes (BG 18.66):** Say to yourself: *"I have performed my honest effort; the universe will handle the result."*`
    },
    {
      keywords: ["karma", "what is karma", "fruits of action", "work", "nishkama"],
      response: `**The Sacred Science of Karma in the Gita:**

In Chapters 2 and 3, Lord Krishna outlines three distinct categories of work:
1. **Karma:** Righteous duty performed in harmony with universal cosmic order (Dharma).
2. **Vikarma:** Harmful or selfish action performed against moral order, leading to suffering.
3. **Akarma (Nishkama Karma):** Selfless action executed with zero selfish ego or anxiety over fruits. This frees one completely from karmic bondage!

> *"yoga-sthaḥ kuru karmāṇi saṅgaṁ tyaktvā dhanañjaya"* (BG 2.48)
*(Perform your duty with an equanimous mind, casting off attachment to success or failure. This equanimity is true Yoga!)*

When you treat your work as an offering to society and the Divine rather than merely a transaction for reward, stress disappears and excellence flourishes.`
    },
    {
      keywords: ["death", "grief", "lost", "died", "loss", "mourning", "soul", "atman"],
      response: `**On the Immortality of the Soul and Healing Grief:**

When Arjuna wept for the impending loss of his loved ones, Lord Krishna gently reminded him of the supreme metaphysical reality (BG 2.20 & 2.22):

> *"na jāyate mriyate vā kadācin... vāsāṁsi jīrṇāni yathā vihāya navāni gṛhṇāti"*
*(The soul is never born, nor does it ever die. Just as a traveler casts off worn garments and dons fresh ones, the immortal soul puts on new bodies.)*

- The physical body is temporary, made of earth, water, fire, air, and space.
- The conscious soul (Atman) is imperishable, untouched by fire, weapon, water, or wind.
- The deep love and spiritual connection you shared with your departed loved one is eternal. Honor their memory by living a life of courage, compassion, and dharma.`
    },
    {
      keywords: ["anger", "angry", "rage", "frustrated", "irritated", "temper"],
      response: `**Lord Krishna's Blueprint to Conquer Anger (BG 2.62-63):**

Krishna traces the exact psychological anatomy of anger:
1. **Contemplation (Dhyana):** You dwell upon an object or expectation.
2. **Attachment (Sanga):** Desire grows for that expectation to be fulfilled.
3. **Thwarted Desire (Kama):** When reality does not match your rigid expectation, **Krodha (Anger)** erupts!
4. **Delusion & Ruin:** Anger clouds memory, which destroys your rational intellect (Buddhi), leading to self-destruction.

**The Remedy:**
- **Insert a 10-second gap:** Never send a message or make a decision while in the grip of anger.
- **Inspect your hidden expectation:** Ask yourself, *"What entitlement or demand did I place on this person or situation?"*
- Practice **Kshama (forgiveness)**—not for the other person's sake, but to protect your own mental sanctuary.`
    },
    {
      keywords: ["purpose", "meaning", "svadharma", "career", "destiny", "calling"],
      response: `**Discovering Your Svadharma (Unique Life Purpose):**

In Bhagavad Gita (3.35 and 18.47), Krishna delivers a liberating truth:

> *"śreyān sva-dharmo viguṇaḥ para-dharmāt sv-anuṣṭhitāt"*
*(It is far superior to perform your own natural duty (Svadharma) imperfectly, than to attempt another person's duty with artificial perfection!)*

**How to find your Svadharma:**
1. **Natural Aptitude (Svabhava):** What activities energize you, match your inherent nature, and serve others?
2. **Avoid Imitation:** Society often pushes us to pursue status symbols or careers that belong to others' natures. Krishna urges authenticity.
3. **Dedicated Offering:** When you utilize your authentic gifts for the welfare of the world (Lokasamgraha), your daily career becomes your spiritual practice.`
    },
    {
      keywords: ["meditation", "focus", "mind", "concentrate", "distraction", "dhyana"],
      response: `**Mastering the Restless Mind (Bhagavad Gita Chapter 6):**

Arjuna asked Krishna: *"The mind is as restless, turbulent, obstinate, and difficult to restrain as the raging wind!"* (BG 6.34).

Krishna responded with practical optimism (BG 6.35):
> *"asaṁśayaṁ mahā-bāho mano durnigrahaṁ calam\nabhyāsena tu kaunteya vairāgyeṇa ca gṛhyate"*

The mind CAN be conquered through two twin pillars:
1. **Abhyasa (Persistent Practice):** Whenever the mind wanders off to social media, daydreaming, or worries, gently notice it without self-judgment and bring it back to your breath or task. Repeat this a hundred times daily.
2. **Vairagya (Detachment):** Recognize that ephemeral notifications, fleeting gossip, and immediate sensory pleasures do not bring lasting contentment.
3. **Moderation (Yukta-ahara-viharasya):** Keep balance in sleep, recreation, diet, and physical movement.`
    }
  ]
};

// Export to window
if (typeof window !== 'undefined') {
  window.GITA_DATA = GITA_DATA;
}
