# build-pages.ps1 - Generates all complete chapter and secondary pages for Bhagavad Gita Official Portal

$chapters = @(
  @{
    Num = 1
    Sanskrit = "अर्जुनविषादयोग"
    Name = "Arjuna Visada Yoga"
    Translation = "The Yoga of Arjuna's Despair"
    Category = "Karma Yoga"
    Verses = 47
    Summary = "On the sacred battlefield of Kurukshetra, observing both armies ready to clash, Arjuna is overcome by overwhelming sorrow, attachment, and moral confusion. He drops his Gandiva bow and surrenders to grief."
    KeyTeaching = "Human confusion and emotional collapse occur when personal attachment overrides universal duty. It marks the humble beginning of true spiritual inquiry."
    SampleVerses = @(
      @{ V = 1; Sanskrit = "धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः | मामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय ||"; Text = "Dhritarashtra said: O Sanjaya, assembled together on the holy field of Kurukshetra, eager for battle, what did my sons and the sons of Pandu do?" },
      @{ V = 2; Sanskrit = "दृष्ट्वा तु पाण्डवानीकं व्यूढं दुर्योधनस्तदा | आचार्यमुपसङ्गम्य राजा वचनमब्रवीत् ||"; Text = "Sanjaya said: Having seen the army of the Pandavas drawn up in battle array, King Duryodhana approached his teacher, Drona, and spoke these words." },
      @{ V = 3; Sanskrit = "पश्यैतां पाण्डुपुत्राणामाचार्य महतीं चमूम् | व्यूढां द्रुपदपुत्रेण तव शिष्येण धीमता ||"; Text = "Behold, O Teacher! This mighty army of the sons of Pandu, arrayed by the son of Drupada, your wise disciple." },
      @{ V = 4; Sanskrit = "अत्र शूरा महेष्वासा भीमार्जुनसमा युधि | युयुधानो विराटश्च द्रुपदश्च महारथः ||"; Text = "Here are heroes, mighty archers, equal in battle to Bhima and Arjuna: Yuyudhana, Virata, and the great warrior Drupada." },
      @{ V = 15; Sanskrit = "पाञ्चजन्यं हृषीकेशो देवदत्तं धनञ्जयः | पौण्ड्रं दध्मौ महाशङ्खं भीमकर्मा वृकोदरः ||"; Text = "Lord Krishna blew His sacred conch Panchajanya; Arjuna blew the Devadatta; and Bhima, the doer of formidable deeds, blew his mighty conch Paundra." },
      @{ V = 28; Sanskrit = "दृष्ट्वेमं स्वजनं कृष्ण युयुत्सुं समुपस्थितम् | सीदन्ति मम गात्राणि मुखं च परिशुष्यति ||"; Text = "Arjuna said: Seeing my kinsmen arrayed and eager for war, O Krishna, my limbs fail and my mouth is parched." },
      @{ V = 47; Sanskrit = "एवमुक्त्वार्जुनः सङ्ख्ये रथोपस्थ उपाविशत् | विसृज्य सशरं चापं शोकसंविग्नमानसः ||"; Text = "Having spoken thus upon the battlefield, Arjuna cast aside his bow and arrows, and sat down in the chariot, his mind overwhelmed with grief." }
    )
  },
  @{
    Num = 2
    Sanskrit = "सांख्ययोग"
    Name = "Sankhya Yoga"
    Translation = "The Yoga of Analytical Knowledge"
    Category = "Karma Yoga"
    Verses = 72
    Summary = "Lord Krishna delivers the ultimate master summary of the Gita. He reveals the eternal, indestructible nature of the soul (Atman), introduces the path of selfless duty (Nishkama Karma), and describes the qualities of a Sthitaprajna (person of unshakable wisdom)."
    KeyTeaching = "The soul never dies; only the physical body is shed. Focus 100% on right action without agonizing over the fruits of your labor."
    SampleVerses = @(
      @{ V = 11; Sanskrit = "अशोच्यानन्वशोचस्त्वं प्रज्ञावादांश्च भाषसे | गतासूनगतासूंश्च नानुशोचन्ति पण्डिताः ||"; Text = "The Blessed Lord said: While speaking learned words, you mourn for what is not worthy of grief. The wise mourn neither for the living nor for the dead." },
      @{ V = 14; Sanskrit = "मात्रास्पर्शास्तु कौन्तेय शीतोष्णसुखदुःखदाः | आगमापायिनोऽनित्यास्तांस्तितिक्षस्व भारत ||"; Text = "Contacts of the senses with their objects give rise to cold and heat, pleasure and pain. They are fleeting; learn to endure them with equanimity, O Arjuna." },
      @{ V = 20; Sanskrit = "न जायते म्रियते वा कदाचिन् नायं भूत्वा भविता वा न भूयः | अजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे ||"; Text = "The soul is never born, nor does it die at any time. Unborn, eternal, ever-existing, and primeval, it is not slain when the body is slain." },
      @{ V = 22; Sanskrit = "वासांसि जीर्णानि यथा विहाय नवानि गृह्णाति नरोऽपराणि | तथा शरीराणि विहाय जीर्णान्यन्यानि संयाति नवानि देही ||"; Text = "As a person casts off worn-out garments and puts on new ones, likewise the embodied soul casts off worn-out bodies and enters into new ones." },
      @{ V = 47; Sanskrit = "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन | मा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ||"; Text = "You have a right to perform your prescribed duty, but never to the fruits of action. Never let fruits be your motive, nor be attached to inaction." },
      @{ V = 56; Sanskrit = "दुःखेष्वनुद्विग्नमनाः सुखेषु विगतस्पृहः | वीतरागभयक्रोधः स्थितधीर्मुनिरुच्यते ||"; Text = "One whose mind is unperturbed by adversity, who does not crave pleasure, and who is free from attachment, fear, and anger, is a sage of steady wisdom." },
      @{ V = 70; Sanskrit = "आपूर्यमाणमचलप्रतिष्ठं समुद्रमापः प्रविशन्ति यद्वत् | तद्वत्कामा यं प्रविशन्ति सर्वे स शान्तिमाप्नोति न कामकामी ||"; Text = "As the ocean remains calm and undisturbed while waters from all rivers pour into it, so the person into whom all desires flow without agitation attains peace." }
    )
  },
  @{
    Num = 3
    Sanskrit = "कर्मयोग"
    Name = "Karma Yoga"
    Translation = "The Yoga of Selfless Action"
    Category = "Karma Yoga"
    Verses = 43
    Summary = "Krishna explains that inaction is impossible for any living creature. True renunciation is not running away from responsibility, but performing work as a sacred offering for the welfare of the world (Lokasamgraha), free from selfish desire."
    KeyTeaching = "Action done without selfish attachment purifies the heart. Lead by righteous example; conquer desire and anger, the eternal inner thieves."
    SampleVerses = @(
      @{ V = 8; Sanskrit = "नियतं कुरु कर्म त्वं कर्म ज्यायो ह्यकर्मणः | शरीरयात्रापि च ते न प्रसिद्ध्येदकर्मणः ||"; Text = "Perform your obligatory duties, for action is indeed superior to inaction. Even the maintenance of your physical body would be impossible without action." },
      @{ V = 19; Sanskrit = "तस्मादसक्तः सततं कार्यं कर्म समाचर | असक्तो ह्याचरन्कर्म परमाप्नोति पूरुषः ||"; Text = "Therefore, always perform your prescribed duty efficiently without attachment, for by doing duty without attachment, one attains the Supreme." },
      @{ V = 21; Sanskrit = "यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः | स यत्प्रमाणं कुरुते लोकस्तदनुवर्तते ||"; Text = "Whatever action a noble person performs, common men follow. Whatever standards they establish by their example, the world emulates." },
      @{ V = 35; Sanskrit = "श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात् | स्वधर्मे निधनं श्रेयः परधर्मो भयावहः ||"; Text = "It is far better to perform one's own natural duty (Svadharma) even if imperfectly, than to attempt another's duty with artificial perfection." },
      @{ V = 43; Sanskrit = "एवं बुद्धेः परं बुद्ध्वा संस्तभ्यात्मानमात्मना | जहि शत्रुं महाबाहो कामरूपं दुरासदम् ||"; Text = "Thus knowing the Self to be higher than the intellect, steady the mind by the higher self, and conquer this formidable enemy known as lust/craving." }
    )
  },
  @{
    Num = 4
    Sanskrit = "ज्ञानकर्मसंन्यासयोग"
    Name = "Jnana Karma Sanyasa Yoga"
    Translation = "The Yoga of Knowledge and the Disciplines of Action"
    Category = "Karma Yoga"
    Verses = 42
    Summary = "Krishna reveals the divine history of Gita's wisdom, the purpose of divine avatars ('Yada Yada Hi Dharmasya'), the nature of action in inaction, and how spiritual knowledge burns all karmic reactions to ashes."
    KeyTeaching = "Divine truth protects the world. Transcendental knowledge acts like a blazing fire that purifies all accumulated karmas."
    SampleVerses = @(
      @{ V = 7; Sanskrit = "यदा यदा हि धर्मस्य ग्लानिर्भवति भारत | अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ||"; Text = "Whenever and wherever there is a decline in righteousness, O Arjuna, and an uprising of unrighteousness, at that time I manifest Myself upon earth." },
      @{ V = 8; Sanskrit = "परित्राणाय साधूनां विनाशाय च दुष्कृताम् | धर्मसंस्थापनार्थाय सम्भवामि युगे युगे ||"; Text = "To protect the righteous, annihilate the miscreants, and re-establish the eternal principles of dharma, I appear millenium after millenium." },
      @{ V = 18; Sanskrit = "कर्मण्यकर्म यः पश्येदकर्मणि च कर्म यः | स बुद्धिमान्मनुष्येषु स युक्तः कृत्स्नकर्मकृत् ||"; Text = "One who sees inaction in action, and action in inaction, is truly wise among humans and is established in Yoga." },
      @{ V = 38; Sanskrit = "न हि ज्ञानेन सदृशं पवित्रमिह विद्यते | तत्स्वयं योगसंसिद्धः कालेनात्मनि विन्दति ||"; Text = "Certainly there is nothing in this world as purifying as transcendental knowledge. One perfected in Yoga discovers this knowledge in the self in due time." }
    )
  },
  @{
    Num = 5
    Sanskrit = "कर्मसंन्यासयोग"
    Name = "Karma Sanyasa Yoga"
    Translation = "The Yoga of Renunciation of Action"
    Category = "Karma Yoga"
    Verses = 29
    Summary = "Krishna compares the path of external renunciation (Sanyasa) with selfless engaged action (Karma Yoga), demonstrating that Karma Yoga is safer and faster. Like a lotus leaf untouched by the water it rests in, the detached worker remains pure."
    KeyTeaching = "Remain in the world without being of the world. Treat pleasure and pain, friends and enemies with equal serenity."
    SampleVerses = @(
      @{ V = 10; Sanskrit = "ब्रह्मण्याधाय कर्माणि सङ्गं त्यक्त्वा करोति यः | लिप्यते न स पापेन पद्मपत्रमिवाम्भसा ||"; Text = "One who performs duties dedicating them to God, abandoning attachment, is untainted by sin, just as a lotus leaf remains untouched by water." },
      @{ V = 18; Sanskrit = "विद्याविनयसम्पन्ने ब्राह्मणे गवि हस्तिनि | शुनि चैव श्वपाके च पण्डिताः समदर्शिनः ||"; Text = "The truly wise, with eyes of spiritual sight, see with equal vision a humble scholar, a cow, an elephant, a dog, and an outcast." },
      @{ V = 28; Sanskrit = "यतेन्द्रियमनोबुद्धिर्मुनिर्मोक्षपरायणः | विगतेच्छाभयक्रोधो यः सदा मुक्त एव सः ||"; Text = "A sage who has subdued senses, mind, and intellect, whose supreme goal is liberation, free from desire, fear, and anger, is liberated forever." }
    )
  },
  @{
    Num = 6
    Sanskrit = "ध्यानयोग"
    Name = "Dhyana Yoga"
    Translation = "The Yoga of Meditation"
    Category = "Karma Yoga"
    Verses = 47
    Summary = "A master manual on meditation and mental discipline. Krishna explains that the mind can be one's greatest friend or worst enemy. He details posture, breath moderation, overcoming wandering thoughts, and promises that spiritual progress is never lost."
    KeyTeaching = "Conquer the restless mind through consistent practice (Abhyasa) and non-attachment (Vairagya). No sincere effort on this path is ever wasted."
    SampleVerses = @(
      @{ V = 5; Sanskrit = "उद्धरेदात्मनात्मानं नात्मानमवसादयेत् | आत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ||"; Text = "Elevate yourself through your own mind, and do not degrade yourself. For the mind alone is the friend of the self, and the mind alone is the enemy." },
      @{ V = 6; Sanskrit = "बन्धुरात्मात्मनस्तस्य येनात्मैवात्मना जितः | अनात्मनस्तु शत्रुत्वे वर्तेतात्मैव शत्रुवत् ||"; Text = "For one who has conquered the mind, the mind is the best of friends; but for one who fails to do so, the mind remains the greatest enemy." },
      @{ V = 19; Sanskrit = "यथा दीपो निवातस्थो नेङ्गते सोपमा स्मृता | योगिनो यतचित्तस्य युञ्जतो योगमात्मनः ||"; Text = "As a flame in a windless place does not flicker, such is the analogy for a yogi of disciplined mind engaged in meditation on the Self." },
      @{ V = 35; Sanskrit = "असंशयं महाबाहो मनो दुर्निग्रहं चलम् | अभ्यासेन तु कौन्तेय वैराग्येण च गृह्यते ||"; Text = "Undoubtedly, O mighty-armed Arjuna, the mind is restless and hard to restrain; but it can be mastered through practice and detachment." }
    )
  },
  @{
    Num = 7
    Sanskrit = "ज्ञानविज्ञानयोग"
    Name = "Gyaan Vigyana Yoga"
    Translation = "The Yoga of Knowledge and Realization"
    Category = "Bhakti Yoga"
    Verses = 30
    Summary = "Krishna unveils His material and spiritual energies holding all universes like pearls upon a string. He explains the illusion of Maya and the four kinds of pious persons who surrender to Him."
    KeyTeaching = "God is the life force within all existence—the taste in water, the radiance in the sun, and the pure wisdom in the intelligent."
    SampleVerses = @(
      @{ V = 7; Sanskrit = "मत्तः परतरं नान्यत्किञ्चिदस्ति धनञ्जय | मयि सर्वमिदं प्रोतं सूत्रे मणिगणा इव ||"; Text = "There is nothing whatsoever superior to Me, O Arjuna. Everything in this cosmos is strung on Me like pearls upon a thread." },
      @{ V = 14; Sanskrit = "दैवी ह्येषा गुणमयी मम माया दुरत्यया | मामेव ये प्रपद्यन्ते मायामेतां तरन्ति ते ||"; Text = "This divine energy of Mine consisting of the three gunas (Maya) is difficult to overcome. But those who surrender unto Me easily cross beyond it." },
      @{ V = 16; Sanskrit = "चतुर्विधा भजन्ते मां जनाः सुकृतिनोऽर्जुन | आर्तो जिज्ञासुरर्थार्थी ज्ञानी च भरतर्षभ ||"; Text = "Four kinds of virtuous people worship Me, O Arjuna: the distressed, the seeker of knowledge, the seeker of wealth, and the person of wisdom." }
    )
  },
  @{
    Num = 8
    Sanskrit = "अक्षरब्रह्मयोग"
    Name = "Akshara Brahma Yoga"
    Translation = "The Yoga of the Imperishable Absolute"
    Category = "Bhakti Yoga"
    Verses = 28
    Summary = "Krishna explains the cosmic cycles of creation and dissolution, and the profound importance of the final thought at the moment of death in determining the soul's next destination."
    KeyTeaching = "Constant daily remembrance of divine truth shapes your final thought and guarantees liberation from the cycle of rebirth."
    SampleVerses = @(
      @{ V = 5; Sanskrit = "अन्तकाले च मामेव स्मरन्मुक्त्वा कलेवरम् | यः प्रयाति स मद्भावं याति नास्त्यत्र संशयः ||"; Text = "Whoever leaves the body remembering Me alone at the time of death attains My divine nature; of this there is no doubt." },
      @{ V = 7; Sanskrit = "तस्मात्सर्वेषु कालेषु मामनुस्मर युध्य च | मय्यर्पितमनोबुद्धिर्मामेवैष्यस्यसंशयम् ||"; Text = "Therefore, at all times remember Me and fight your righteous battle. With mind and intellect dedicated to Me, you will surely reach Me." }
    )
  },
  @{
    Num = 9
    Sanskrit = "राजविद्याराजगुह्ययोग"
    Name = "Raja Vidya Raja Guhya Yoga"
    Translation = "The Yoga of Sovereign Knowledge and Sovereign Secret"
    Category = "Bhakti Yoga"
    Verses = 34
    Summary = "The royal secret of devotion: Krishna reveals His omnipresence in the cosmos. He promises that whoever offers even a leaf, flower, fruit, or water with pure love is joyfully received, and promises to preserve what His devotees possess."
    KeyTeaching = "God requires no elaborate ritual—only pure love. 'Yoga-kshemam Vahamyaham' guarantees divine protection to the surrendered seeker."
    SampleVerses = @(
      @{ V = 22; Sanskrit = "अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते | तेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् ||"; Text = "To those who always remember Me with focused devotion, I personally supply what they lack and protect what they have." },
      @{ V = 26; Sanskrit = "पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति | तदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ||"; Text = "Whoever offers Me with devotion a leaf, a flower, a fruit, or water—that offering of love from a pure heart I accept." },
      @{ V = 27; Sanskrit = "यत्करोषि यदश्नासि यज्जुहोषि ददासि यत् | यत्तपस्यसि कौन्तेय तत्कुरुष्व मदर्पणम् ||"; Text = "Whatever you do, whatever you eat, whatever you offer or give away, whatever austerities you perform—do that as an offering unto Me." }
    )
  },
  @{
    Num = 10
    Sanskrit = "विभूतियोग"
    Name = "Vibhooti Yoga"
    Translation = "The Yoga of Divine Glories"
    Category = "Bhakti Yoga"
    Verses = 42
    Summary = "Krishna describes His infinite manifestations: of lights He is the Sun, of waters the Ganges, of sound the sacred Om, and the silence of confidential things. All grandeur is but a spark of His splendor."
    KeyTeaching = "Recognize the divine fingerprint in all majesty, beauty, intelligence, and power across the cosmos."
    SampleVerses = @(
      @{ V = 20; Sanskrit = "अहमात्मा गुडाकेश सर्वभूताशयस्थितः | अहमादिश्च मध्यं च भूतानामन्त एव च ||"; Text = "I am the Self, O Arjuna, seated in the hearts of all living beings. I am the beginning, the middle, and the end of all entities." },
      @{ V = 41; Sanskrit = "यद्यद्विभूतिमत्सत्त्वं श्रीमदूर्जितमेव वा | तत्तदेवावगच्छ त्वं मम तेजोऽंशसम्भवम् ||"; Text = "Whatever entity is glorious, prosperous, or powerful, understand that it originates from merely a fragment of My splendor." }
    )
  },
  @{
    Num = 11
    Sanskrit = "विश्वरूपदर्शनयोग"
    Name = "Vishwaroopa Darshana Yoga"
    Translation = "The Vision of the Cosmic Universal Form"
    Category = "Bhakti Yoga"
    Verses = 55
    Summary = "Krishna grants Arjuna divine spiritual eyes to behold His infinite cosmic universal form. Arjuna sees all galaxies, gods, and time itself devouring warriors. Humbled and trembling with awe, Arjuna bows and asks Krishna to resume His gentle human form."
    KeyTeaching = "God encompasses both creation and dissolution; time (Kala) is all-powerful; surrender with reverence and profound humility."
    SampleVerses = @(
      @{ V = 12; Sanskrit = "दिवि सूर्यसहस्रस्य भवेद्युगपदुत्थिता | यदि भाः सदृशी सा स्याद्भासस्तस्य महात्मनः ||"; Text = "If a thousand suns were to blaze forth simultaneously in the sky, their radiance might resemble the glory of that Supreme Being." },
      @{ V = 32; Sanskrit = "कालोऽस्मि लोकक्षयकृत्प्रवृद्धो लोकान्समाहर्तुमिह प्रवृत्ततः ||"; Text = "I am Time, the great destroyer of worlds, emerged to annihilate. Even without your participation, none of these opposing warriors shall survive." }
    )
  },
  @{
    Num = 12
    Sanskrit = "भक्तियोग"
    Name = "Bhakti Yoga"
    Translation = "The Yoga of Devotion"
    Category = "Bhakti Yoga"
    Verses = 20
    Summary = "Krishna details the path of devotion and presents the 35 divine virtues of a true devotee: one who is free from malice, compassionate, patient, forgiving, and unaffected by praise or blame."
    KeyTeaching = "Cultivate equanimity and universal goodwill; the devotee who sees God in all and bears no ill-will is exceedingly dear to the Divine."
    SampleVerses = @(
      @{ V = 13; Sanskrit = "अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च | निर्ममो निरहङ्कारः समदुःखसुखः क्षमी ||"; Text = "One who bears no ill-will toward any living creature, who is friendly and compassionate, free from possessiveness and ego, equal in sorrow and joy, forgiving..." },
      @{ V = 14; Sanskrit = "सन्तुष्टः सततं योगी यतात्मा दृढनिश्चयः | मय्यर्पितमनोबुद्धिर्यो मद्भक्तः स मे प्रियः ||"; Text = "...ever content, steady in meditation, self-controlled and resolute, with mind and intellect dedicated to Me—such a devotee is very dear to Me." }
    )
  },
  @{
    Num = 13
    Sanskrit = "क्षेत्रक्षेत्रज्ञविभागयोग"
    Name = "Ksetra Ksetrajna Vibhaaga Yoga"
    Translation = "The Yoga of the Field and Knower of the Field"
    Category = "Jnana Yoga"
    Verses = 35
    Summary = "Krishna differentiates between Kshetra (the physical body, senses, desires, mind—the temporary field of experience) and Kshetrajna (the immortal conscious soul—the knower of the field)."
    KeyTeaching = "You are not your body, moods, or titles; you are the eternal conscious witness residing within the temple of the body."
    SampleVerses = @(
      @{ V = 1; Sanskrit = "इदं शरीरं कौन्तेय क्षेत्रमित्यभिधीयते | एतद्यो वेत्ति तं प्राहुः क्षेत्रज्ञ इति तद्विदः ||"; Text = "This physical body, O Arjuna, is known as the field (Kshetra), and whoever knows it is called the knower of the field (Kshetrajna) by the wise." },
      @{ V = 28; Sanskrit = "समं पश्यन्हि सर्वत्र समवस्थितमीश्वरम् | न हिनस्त्यात्मनात्मानं ततो याति परां गतिम् ||"; Text = "Seeing the Supreme Lord dwelling equally everywhere in all beings, one does not degrade oneself by the mind, and reaches the supreme goal." }
    )
  },
  @{
    Num = 14
    Sanskrit = "गुणत्रयविभागयोग"
    Name = "Gunatraya Vibhaga Yoga"
    Translation = "The Yoga of the Three Modes of Material Nature"
    Category = "Jnana Yoga"
    Verses = 27
    Summary = "A masterclass in psychological physics: the three cosmic modes (Gunas)—Sattva (clarity/purity), Rajas (passion/greed), and Tamas (inertia/delusion). Krishna reveals how to rise above all three."
    KeyTeaching = "Understand how the Gunas pull your subconscious strings; rise from lethargy to productive passion, from passion to pure wisdom, and transcend nature."
    SampleVerses = @(
      @{ V = 6; Sanskrit = "तत्र सत्त्वं निर्मलत्वात्प्रकाशकमनामयम् | सुखसङ्गेन बध्नाति ज्ञानसङ्गेन चानघ ||"; Text = "Of these, Sattva, being luminous and free from disease due to its purity, binds through attachment to happiness and knowledge." },
      @{ V = 26; Sanskrit = "मां च योऽव्यभिचारेण भक्तियोगेन सेवते | स गुणान्समतीत्यैतान्ब्रह्मभूयाय कल्पते ||"; Text = "One who serves Me with unswerving devotion transcends these three modes of nature and becomes eligible for realization of the Absolute." }
    )
  },
  @{
    Num = 15
    Sanskrit = "पुरुषोत्तमयोग"
    Name = "Purushottama Yoga"
    Translation = "The Yoga of the Supreme Divine Personality"
    Category = "Jnana Yoga"
    Verses = 20
    Summary = "Using the allegory of the inverted Ashvattha (Banyan) tree of material existence, Krishna teaches how to sever attachment with the axe of wisdom and reveals the Supreme Divine Being (Purushottama)."
    KeyTeaching = "Sever tangled worldly cravings; remember the divine light that illuminates the sun, moon, and fire originates from the Supreme Soul."
    SampleVerses = @(
      @{ V = 1; Sanskrit = "ऊर्ध्वमूलमधःशाखमश्वत्थं प्राहुरव्ययम् | छन्दांसि यस्य पर्णानि यस्तं वेद स वेदवित् ||"; Text = "They speak of the imperishable Ashvattha tree with roots above and branches below, whose leaves are the Vedic hymns. One who knows it knows the Vedas." },
      @{ V = 15; Sanskrit = "सर्वस्य चाहं हृदि सन्निविष्टो मत्तः स्मृतिर्ज्ञानमपोहनं च ||"; Text = "I am seated in the hearts of all living beings; from Me originate memory, knowledge, and their loss as well." }
    )
  },
  @{
    Num = 16
    Sanskrit = "दैवासुरसम्पद्विभागयोग"
    Name = "Daivasura Sampad Vibhaga Yoga"
    Translation = "The Yoga of Divine and Demonic Natures"
    Category = "Jnana Yoga"
    Verses = 24
    Summary = "Krishna outlines 26 divine virtues (fearlessness, purity, charity, non-violence, truthfulness) and warns against the three triple gates to self-destruction: Lust, Anger, and Greed."
    KeyTeaching = "Nurture divine traits; close the triple gates of lust, anger, and greed which degrade the soul and ruin peace of mind."
    SampleVerses = @(
      @{ V = 1; Sanskrit = "अभयं सत्त्वसंशुद्धिर्ज्ञानयोगव्यवस्थितिः | दानं दमश्च यज्ञश्च स्वाध्यायस्तप आर्जवम् ||"; Text = "Fearlessness, purity of heart, steadfastness in knowledge and yoga, charity, self-control, sacrifice, study of scriptures, austerity, and uprightness..." },
      @{ V = 21; Sanskrit = "त्रिविधं नरकस्येदं द्वारं नाशनमात्मनः | कामः क्रोधस्तथा लोभस्तस्मादेतत्त्रयं त्यजेत् ||"; Text = "Three are the gates of self-ruin leading downward to hell: lust, anger, and greed. Therefore, one must abandon these three." }
    )
  },
  @{
    Num = 17
    Sanskrit = "श्रद्धात्रयविभागयोग"
    Name = "Sraddhatraya Vibhaga Yoga"
    Translation = "The Yoga of the Three Divisions of Faith"
    Category = "Jnana Yoga"
    Verses = 28
    Summary = "Faith, food, worship, charity, and speech reflect the three Gunas. Krishna teaches the discipline of speech (words that cause no offense and are true) and the sacred purifier 'OM TAT SAT'."
    KeyTeaching = "Speak words that heal rather than hurt; infuse your actions, charity, and diet with Sattva (goodness)."
    SampleVerses = @(
      @{ V = 15; Sanskrit = "अनुद्वेगकरं वाक्यं सत्यं प्रियहितं च यत् | स्वाध्यायाभ्यसनं चैव वाङ्मयं तप उच्यते ||"; Text = "Speech that causes no agitation, that is truthful, pleasant, and beneficial, combined with regular study of sacred literature, is called austerity of speech." },
      @{ V = 23; Sanskrit = "ॐ तत्सदिति निर्देशो ब्रह्मणस्त्रिविधः स्मृतः ||"; Text = "OM TAT SAT has been declared as the threefold symbolic designation of the Supreme Ultimate Reality." }
    )
  },
  @{
    Num = 18
    Sanskrit = "मोक्षसंन्यासयोग"
    Name = "Moksha Sanyaas Yoga"
    Translation = "The Yoga of Ultimate Liberation and Surrender"
    Category = "Jnana Yoga"
    Verses = 78
    Summary = "The grand synthesis of the Bhagavad Gita. Krishna reveals the final secret: total loving surrender to the Divine ('Sarva-dharman parityajya mam ekam saranam vraja'). Arjuna picks up his bow, all doubt banished."
    KeyTeaching = "Surrender the burden of ego and fear to the Divine; arise and perform your noble duty fearlessly. Moral victory is guaranteed."
    SampleVerses = @(
      @{ V = 47; Sanskrit = "श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात् | स्वभावनियतं कर्म कुर्वन्नाप्नोति किल्बिषम् ||"; Text = "Better is one's own natural duty though imperfect, than another's duty well-performed. One who does duty ordained by nature incurs no sin." },
      @{ V = 63; Sanskrit = "इति ते ज्ञानमाख्यातं गुह्याद्गुह्यतरं मया | विमृश्यैतदशेषेण यथेच्छसि तथा कुरु ||"; Text = "Thus have I explained to you wisdom that is more secret than all secrets. Deliberate upon it thoroughly, and then act as you wish." },
      @{ V = 66; Sanskrit = "सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज | अहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ||"; Text = "Abandon all varieties of worldly dogmas and simply surrender unto Me alone. I will liberate you from all sins; do not grieve." },
      @{ V = 78; Sanskrit = "यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः | तत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम ||"; Text = "Wherever there is Krishna, the Lord of Yoga, and wherever there is Arjuna, the wielder of the bow, there will surely be fortune, victory, prosperity, and righteousness." }
    )
  }
)

function Generate-ChapterHtml($ch) {
  $num = $ch.Num
  $prevNum = if ($num -gt 1) { $num - 1 } else { 18 }
  $nextNum = if ($num -lt 18) { $num + 1 } else { 1 }
  $prevLink = "chapter$prevNum.html"
  $nextLink = "chapter$nextNum.html"

  $versesRows = ""
  foreach ($v in $ch.SampleVerses) {
    $vNum = $v.V
    $versesRows += @"
      <div class="verse-item-interactive" id="verse-$vNum" onclick="speakText('$([System.Web.HttpUtility]::JavaScriptStringEncode($v.Text))')">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <div class="d-flex align-items-center gap-2">
            <span class="verse-label">VERSE $vNum</span>
            <span class="badge bg-warning-subtle text-dark border">BG $num.$vNum</span>
          </div>
          <div class="d-flex gap-1">
            <button class="btn btn-sm btn-outline-warning text-dark" onclick="event.stopPropagation(); speakText('$([System.Web.HttpUtility]::JavaScriptStringEncode($v.Text))')" title="Listen Audio">
              <i class="bi bi-volume-up"></i>
            </button>
            <button class="btn btn-sm btn-outline-secondary" onclick="event.stopPropagation(); shareVerse('Bhagavad Gita $num.$vNum', '$([System.Web.HttpUtility]::JavaScriptStringEncode($v.Text))')" title="Share">
              <i class="bi bi-share"></i>
            </button>
            $(if ($num -eq 1 -and $vNum -eq 1) { "<a href='ch1detail.html' class='btn btn-sm btn-saffron text-white ms-1' onclick='event.stopPropagation()'>Full Study <i class='bi bi-arrow-right'></i></a>" } else { "" })
          </div>
        </div>
        <p class="sanskrit-text text-orange fs-5 mb-2">$($v.Sanskrit)</p>
        <p class="mb-0 text-dark">$($v.Text)</p>
      </div>
"@
  }

  $html = @"
<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Chapter $($num): $($ch.Name) — Bhagavad Gita</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" />
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css" rel="stylesheet" />
  <link rel="stylesheet" href="assets/css/style.css" />
</head>
<body>

  <!-- Top Announcement Bar -->
  <div class="py-1 px-3 bg-dark text-white d-flex justify-content-between align-items-center flex-wrap small">
    <div class="d-flex align-items-center gap-2">
      <span class="badge bg-warning text-dark fw-bold">ॐ श्रीपरमात्मने नमः</span>
      <span class="d-none d-md-inline text-light">Chapter $($num): $($ch.Sanskrit)</span>
    </div>
    <div class="d-flex align-items-center gap-3">
      <button class="btn btn-sm btn-outline-warning py-0 px-2 ambient-sound-toggle">
        <i class="bi bi-music-note-beamed"></i> Play Om Drone
      </button>
      <button class="btn btn-sm text-white py-0 px-2 theme-toggle-btn" title="Toggle Dark/Light Mode">
        <i class="bi bi-moon-stars-fill theme-toggle-icon"></i>
      </button>
    </div>
  </div>

  <!-- Main Navbar -->
  <nav class="navbar navbar-expand-xl custom-navbar sticky-top">
    <div class="container-fluid px-lg-4">
      <a class="navbar-brand" href="index.html">
        <span class="om-icon">ॐ</span>
        <span>Bhagavad Gita</span>
      </a>

      <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse justify-content-between" id="mainNavbar">
        <ul class="navbar-nav mb-2 mb-xl-0">
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle active" href="chapters.html" id="chaptersDropdown" data-bs-toggle="dropdown">
              <i class="bi bi-book"></i>
              <span>Chapters</span>
            </a>
            <ul class="dropdown-menu navbar-chapters-dropdown shadow-lg border-0" style="max-height: 400px; overflow-y: auto; min-width: 280px;"></ul>
          </li>
          <li class="nav-item"><a class="nav-link" href="chapters.html"><i class="bi bi-grid-3x3-gap"></i><span>All Chapters</span></a></li>
          <li class="nav-item"><a class="nav-link" href="quote.html"><i class="bi bi-quote"></i><span>Quotes</span></a></li>
          <li class="nav-item"><a class="nav-link" href="aboutGita.html"><i class="bi bi-info-circle"></i><span>About Gita</span></a></li>
          <li class="nav-item"><a class="nav-link" href="GitaAi.html"><i class="bi bi-stars text-warning"></i><span>Gita AI</span><span class="badge-ai-pill">AI</span></a></li>
          <li class="nav-item"><a class="nav-link" href="Donate.html"><i class="bi bi-heart-fill text-danger"></i><span>Donate</span></a></li>
        </ul>

        <div class="navbar-controls-right">
          <div class="navbar-search-wrapper">
            <i class="bi bi-search search-icon-inside"></i>
            <input class="form-control global-search-input" type="search" placeholder="Search verses or topics..." readonly style="cursor: pointer;" />
          </div>
          <a href="GitaAi.html" class="btn-ask-krishna">
            <i class="bi bi-chat-quote-fill"></i>
            <span>Ask Krishna</span>
          </a>
        </div>
      </div>
    </div>
  </nav>

  <!-- Breadcrumbs & Quick Prev/Next -->
  <div class="container my-3">
    <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 small">
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb mb-0">
          <li class="breadcrumb-item"><a href="index.html" class="text-orange text-decoration-none">Home</a></li>
          <li class="breadcrumb-item"><a href="chapters.html" class="text-orange text-decoration-none">Chapters</a></li>
          <li class="breadcrumb-item active" aria-current="page">Chapter $num</li>
        </ol>
      </nav>
      <div class="d-flex gap-2">
        <a href="$prevLink" class="btn btn-sm btn-outline-secondary"><i class="bi bi-chevron-left"></i> Chapter $prevNum</a>
        <a href="$nextLink" class="btn btn-sm btn-outline-secondary">Chapter $nextNum <i class="bi bi-chevron-right"></i></a>
      </div>
    </div>
  </div>

  <!-- Chapter Header Banner -->
  <div class="container my-4">
    <div class="p-4 p-md-5 rounded-4 border bg-card shadow-sm position-relative overflow-hidden">
      <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
        <span class="badge bg-warning text-dark fw-bold fs-6 px-3 py-2">CHAPTER $num</span>
        <span class="badge bg-dark fs-6 px-3 py-2">$($ch.Category) • $($ch.Verses) Verses</span>
      </div>

      <h1 class="display-5 fw-bold mb-1">$($ch.Name)</h1>
      <h3 class="sanskrit-text text-orange mb-3">$($ch.Sanskrit) — $($ch.Translation)</h3>
      <p class="fs-5 text-secondary lh-base mb-4">$($ch.Summary)</p>

      <div class="p-3 bg-light rounded-3 border-start border-warning border-4 mb-3">
        <strong>Core Spiritual Essence:</strong> $($ch.KeyTeaching)
      </div>

      <div class="d-flex flex-wrap gap-2 align-items-center mt-3">
        <button class="btn btn-saffron" onclick="speakText('$([System.Web.HttpUtility]::JavaScriptStringEncode($ch.Summary))')">
          <i class="bi bi-volume-up-fill me-1"></i> Listen Chapter Summary
        </button>
        <a href="GitaAi.html?q=Explain%20Chapter%20$num%20of%20Bhagavad%20Gita" class="btn btn-outline-dark">
          <i class="bi bi-chat-quote me-1"></i> Ask Gita AI About Chapter $num
        </a>
      </div>
    </div>
  </div>

  <!-- Verses Section -->
  <div class="container my-5">
    <div class="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4 border-bottom pb-3">
      <div>
        <h3 class="fw-bold mb-0">Prominent Shlokas & Verses</h3>
        <p class="text-secondary small mb-0">Click any shloka to listen to pronunciation and reflection</p>
      </div>

      <div class="d-flex align-items-center gap-2">
        <input type="text" id="verseFilterInput" class="form-control form-control-sm" placeholder="Filter verse number..." style="width: 170px;" oninput="filterVerses()" />
      </div>
    </div>

    <!-- Verses List -->
    <div id="chapterVersesContainer">
      $versesRows
    </div>

    <!-- Bottom Navigation -->
    <div class="d-flex justify-content-between align-items-center my-5 pt-3 border-top">
      <a href="$prevLink" class="btn btn-outline-dark"><i class="bi bi-arrow-left me-1"></i> Previous: Chapter $prevNum</a>
      <a href="chapters.html" class="btn btn-outline-secondary"><i class="bi bi-grid me-1"></i> All 18 Chapters</a>
      <a href="$nextLink" class="btn btn-saffron text-white">Next: Chapter $nextNum <i class="bi bi-arrow-right ms-1"></i></a>
    </div>
  </div>

  <!-- Global Search Modal -->
  <div class="modal fade" id="searchModal" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered modal-lg">
      <div class="modal-content shadow-lg border-0 rounded-4">
        <div class="modal-header border-bottom px-4 pt-4">
          <div class="input-group">
            <span class="input-group-text bg-white border-0 fs-5"><i class="bi bi-search text-orange"></i></span>
            <input type="text" class="form-control border-0 fs-5" id="modalSearchField" placeholder="Search..." />
          </div>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body p-4" style="max-height: 480px; overflow-y: auto;">
          <div id="searchResultsList"></div>
        </div>
      </div>
    </div>
  </div>

  <!-- Footer -->
  <footer class="site-footer">
    <div class="container text-center small text-secondary">
      <div class="mb-3">
        <a href="index.html" class="mx-2 text-secondary">Home</a>
        <a href="chapters.html" class="mx-2 text-secondary">Chapters</a>
        <a href="quote.html" class="mx-2 text-secondary">Quotes</a>
        <a href="aboutGita.html" class="mx-2 text-secondary">About</a>
        <a href="GitaAi.html" class="mx-2 text-secondary">Gita AI</a>
        <a href="Donate.html" class="mx-2 text-secondary">Donate</a>
        <a href="contact.html" class="mx-2 text-secondary">Contact</a>
      </div>
      <div>&copy; 2026 Ved Vyas Foundation. Dedicated to Sanatana Dharma. All rights reserved.</div>
    </div>
  </footer>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="assets/js/gita-data.js"></script>
  <script src="assets/js/main.js"></script>
  <script>
    function filterVerses() {
      const q = document.getElementById('verseFilterInput').value.trim().toLowerCase();
      const items = document.querySelectorAll('#chapterVersesContainer .verse-item-interactive');
      items.forEach(item => {
        const text = item.innerText.toLowerCase();
        item.style.display = text.includes(q) ? 'block' : 'none';
      });
    }
  </script>
</body>
</html>
"@
  return $html
}

# Generate chapter1.html to chapter18.html
Add-Type -AssemblyName System.Web
foreach ($c in $chapters) {
  $filePath = "chapter$($c.Num).html"
  $content = Generate-ChapterHtml $c
  Set-Content -Path $filePath -Value $content -Encoding UTF8
  Write-Host "Generated $filePath"
}

Write-Host "All 18 Chapter HTML pages successfully compiled!"
