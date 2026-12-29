import { englishTranslations, hindiTranslations, languageTwoHindiTranslations } from './ctetTranslations.js'

const subjectDefinitions = [
  {
    title: 'Child Development and Pedagogy',
    slug: 'child-development',
    items: [
      ['Development', 'Which statement best describes child development?', ['It is a continuous, multidimensional process.', 'It refers only to physical growth.', 'It is identical for every child.', 'It ends when formal schooling begins.'], 'Development includes interrelated physical, cognitive, social and emotional changes over time.'],
      ['Growth and development', 'How does growth differ from development?', ['Growth usually means measurable physical change; development is broader.', 'Growth means learning; development means only physical change.', 'The two terms always mean exactly the same thing.', 'Development is measured only by height and weight.'], 'Growth often refers to quantitative physical change, while development includes broader changes in abilities and behaviour.'],
      ['Individual differences', 'How should a teacher respond to individual differences?', ['Use varied supports while maintaining meaningful learning goals.', 'Teach every learner at exactly the same pace.', 'Treat differences as evidence that some cannot learn.', 'Compare learners publicly to make them work alike.'], 'Learners vary in experience, pace and interests; responsive teaching supports participation without lowering expectations.'],
      ['Heredity and environment', 'Which statement about heredity and environment is most accurate?', ['Development reflects their interaction.', 'Only heredity influences development.', 'Only school influences development.', 'They never affect one another.'], 'Development is shaped by interactions between biological characteristics and lived experiences.'],
      ['Readiness', 'How should a teacher use the idea of readiness?', ['Observe current understanding and support the next attainable step.', 'Require mastery at the same age for everyone.', 'Wait for maturation and offer no learning experiences.', 'Use age alone to decide what a learner can understand.'], 'Readiness is supported by observing current learning and providing appropriate experiences and support.'],
      ['Constructivism', 'According to constructivism, how do children learn?', ['They actively build and revise understanding through experience.', 'They receive complete knowledge passively.', 'They learn only by memorising explanations.', 'They develop without interacting with their surroundings.'], 'Constructivist approaches view learners as active participants who build ideas through experience.'],
      ['Piaget and cognitive development', 'What is a suitable teaching implication of Piaget’s account of development?', ['Use concrete experiences when abstract reasoning is emerging.', 'Assume same-age learners reason identically.', 'Avoid hands-on materials.', 'Teach abstract rules before learners explore examples.'], 'Concrete experiences can support reasoning as learners develop more abstract ways of thinking.'],
      ['Zone of proximal development', 'What does the zone of proximal development describe?', ['Tasks manageable with guidance but not yet independently.', 'Tasks already mastered without support.', 'Tasks impossible even with assistance.', 'A fixed measure of intelligence.'], 'It concerns learning just beyond independent performance that becomes possible with appropriate support.'],
      ['Scaffolding', 'Which action is an example of scaffolding?', ['Give temporary prompts and withdraw them as independence grows.', 'Always provide the answer.', 'Keep support unchanged after mastery.', 'Remove all guidance before an unfamiliar task.'], 'Scaffolding is responsive temporary support that is reduced as competence develops.'],
      ['Play-based learning', 'Why is purposeful play valuable in early learning?', ['It supports exploration, communication and active learning.', 'It is useful only as a reward.', 'It prevents social development.', 'It should replace all teacher interaction.'], 'Well-planned play can support exploration, language, social interaction and concept development.'],
      ['Intrinsic motivation', 'Which practice is most likely to support intrinsic motivation?', ['Offer meaningful choices and encourage curiosity.', 'Use public ranking as the main incentive.', 'Make every task depend on a prize.', 'Treat mistakes as proof of low ability.'], 'Choice, curiosity and attention to learning progress encourage engagement for the value of learning itself.'],
      ['Errors in learning', 'How should a teacher interpret a learner’s error?', ['As evidence about current thinking and a chance to guide learning.', 'As proof of inability.', 'As a reason to stop similar attempts.', 'As something to correct without finding its cause.'], 'Errors can reveal reasoning and guide constructive feedback and next steps.'],
      ['Formative assessment', 'What is the main purpose of formative assessment?', ['Gather evidence during learning and adjust teaching and feedback.', 'Rank learners publicly at term end.', 'Replace teaching with frequent tests.', 'Record marks without using them.'], 'Formative assessment informs feedback and instructional decisions while learning is taking place.'],
      ['Inclusive education', 'Which practice best supports inclusive education?', ['Reduce barriers and provide appropriate support in a shared learning environment.', 'Separate learners whenever they need support.', 'Expect learners to adapt to inaccessible materials.', 'Require one fixed response format.'], 'Inclusion identifies and reduces barriers so learners can participate meaningfully with support.'],
      ['Classroom accommodations', 'What is the purpose of an appropriate accommodation?', ['Provide access without changing the skill being assessed.', 'Give an unfair advantage.', 'Remove all learning expectations.', 'Replace instruction with diagnosis.'], 'An accommodation changes access or participation while preserving the intended learning goal.'],
      ['Learner strengths', 'How can awareness of varied learner strengths inform teaching?', ['Offer varied ways to engage with ideas and demonstrate learning.', 'Assign each learner one permanent type.', 'Teach only through the majority’s preferred mode.', 'Use categories to limit subject choices.'], 'Varied approaches widen participation; strengths should not become fixed labels or limits.'],
      ['Social development', 'Which classroom approach supports positive social development?', ['Structure cooperation that practises listening and resolving differences.', 'Reward only outperforming peers.', 'Discourage learner discussion.', 'Let conflict continue without reflection.'], 'Purposeful cooperation supports communication, perspective-taking and shared responsibility.'],
      ['Gender-sensitive teaching', 'Which practice is gender-sensitive?', ['Use inclusive examples and equal opportunities to participate.', 'Assign roles using gender stereotypes.', 'Assume interests from gender.', 'Present one gender in limited roles.'], 'Gender-sensitive teaching challenges stereotypes and supports equitable participation.'],
      ['Language and thought', 'What should a teacher keep in mind about language and thought?', ['Known languages can support thinking, communication and learning.', 'Thinking is possible only in the textbook language.', 'Home language has no role in learning.', 'Language and cognitive development are unrelated.'], 'Language supports thinking and communication, and familiar languages can aid conceptual learning.'],
      ['Child-centred pedagogy', 'What is characteristic of child-centred pedagogy?', ['Build on learners’ questions, experiences and active participation.', 'Have learners only copy teacher notes.', 'Ignore prior knowledge.', 'Require identical methods and responses.'], 'Child-centred teaching uses learner experience and participation for purposeful learning.'],
    ],
  },
  {
    title: 'Language I (Hindi)',
    slug: 'language-i-hindi',
    items: [
      ['भाषा अर्जन', 'भाषा अर्जन के बारे में कौन-सा कथन सही है?', ['बच्चे सार्थक संवाद और अनुभवों से भाषा के नियम सीखते हैं।', 'भाषा केवल व्याकरण रटने से अर्जित होती है।', 'सुनने और बोलने का कोई योगदान नहीं होता।', 'सभी बच्चे एक ही गति से भाषा सीखते हैं।'], 'सार्थक संवाद, सुनना, बोलना और अनुभव भाषा विकास में सहायक होते हैं।'],
      ['बहुभाषिकता', 'बहुभाषिक कक्षा में शिक्षक की उपयुक्त भूमिका क्या है?', ['बच्चों की ज्ञात भाषाओं को सीखने का संसाधन मानना।', 'घर की भाषा बोलने पर दंड देना।', 'केवल एक भाषा को मान्यता देना।', 'भाषाओं की तुलना रोकना।'], 'ज्ञात भाषाओं को संसाधन मानने से बच्चे पूर्वज्ञान और नई सीख के बीच संबंध बना सकते हैं।'],
      ['मातृभाषा', 'नई भाषा सीखते समय मातृभाषा कैसे सहायक हो सकती है?', ['परिचित शब्दों और विचारों से अर्थ समझने में मदद करके।', 'नई भाषा सीखना हमेशा असंभव बनाकर।', 'हर स्थिति में पूरी तरह रोककर।', 'केवल उच्चारण की गलतियाँ बढ़ाकर।'], 'परिचित भाषा नए अर्थों से जुड़ने का आधार बन सकती है।'],
      ['सुनने का कौशल', 'सुनने के कौशल का आकलन करने के लिए कौन-सी गतिविधि उपयुक्त है?', ['कहानी सुनकर मुख्य विचार बताना।', 'बिना सुने अनुच्छेद की नकल करना।', 'केवल वर्णमाला लिखना।', 'शब्दों की वर्तनी रटना।'], 'विद्यार्थी सुनकर अर्थ, मुख्य विचार या विशेष जानकारी ग्रहण करता है।'],
      ['बोलने का कौशल', 'बोलने का कौशल विकसित करने के लिए शिक्षक क्या करे?', ['जोड़ी में बातचीत और विचार व्यक्त करने के अवसर दे।', 'केवल चुपचाप लिखवाए।', 'हर उत्तर पहले याद करवाए।', 'गलती पर बोलना रोक दे।'], 'संवाद के अवसर बोलने में प्रवाह और आत्मविश्वास बढ़ाते हैं।'],
      ['पठन-बोध', 'पठन-बोध का मुख्य उद्देश्य क्या है?', ['पाठ का अर्थ समझना और उससे जानकारी या निष्कर्ष पाना।', 'केवल तेज आवाज़ में पढ़ना।', 'सभी वाक्य याद करना।', 'विराम-चिह्न गिनना।'], 'पठन-बोध पाठ से अर्थ, जानकारी और निहित विचार समझने की प्रक्रिया है।'],
      ['सस्वर पठन', 'सस्वर पठन का एक उचित उपयोग क्या है?', ['प्रवाह, विराम और अभिव्यक्ति का अभ्यास करना।', 'केवल गति मापना।', 'बिना समझे तेज पढ़ना।', 'मौन पठन समाप्त करना।'], 'सस्वर पठन प्रवाह और अभिव्यक्ति के अभ्यास में उपयोगी है, पर बोध का विकल्प नहीं।'],
      ['मौन पठन', 'मौन पठन से किस कौशल का अभ्यास होता है?', ['स्वयं पढ़कर अर्थ ग्रहण करना।', 'केवल उच्चारण सुनना।', 'शब्दों को बोलकर दोहराना।', 'लिखावट की गति बढ़ाना।'], 'मौन पठन पाठक को स्वयं अर्थ समझने और पढ़ने की गति नियंत्रित करने देता है।'],
      ['संदर्भ से शब्दार्थ', 'अपरिचित शब्द का अर्थ समझने में कौन-सी रणनीति सहायक है?', ['आस-पास के वाक्यों और प्रसंग से संकेत लेना।', 'अर्थ जाने बिना पूरा पाठ छोड़ना।', 'हर बार केवल शब्दकोश की नकल करना।', 'वाक्य पढ़े बिना शब्द लिखना।'], 'संदर्भ पाठक को अपरिचित शब्द का संभावित अर्थ समझने में मदद करता है।'],
      ['व्याकरण का शिक्षण', 'व्याकरण सिखाने का अधिक अर्थपूर्ण तरीका कौन-सा है?', ['पाठ और संवाद में व्याकरणिक रूपों का प्रयोग पहचानना।', 'केवल नियमों की सूची रटवाना।', 'व्याकरण को अर्थ से अलग रखना।', 'नियम याद होने तक भाषा प्रयोग रोकना।'], 'संदर्भ में व्याकरण सीखने से रूप और अर्थपूर्ण प्रयोग का संबंध स्पष्ट होता है।'],
      ['लेखन प्रक्रिया', 'प्रक्रिया-आधारित लेखन का उचित क्रम कौन-सा है?', ['विचार जुटाना, प्रारूप लिखना, प्रतिक्रिया लेना और संशोधन करना।', 'केवल अंतिम प्रति लिखना।', 'पहले अंक देना और बाद में विषय चुनना।', 'दूसरों की सामग्री की नकल करना।'], 'योजना, प्रारूप, प्रतिक्रिया और संशोधन लेखन के उपयोगी चरण हैं।'],
      ['लेखन पर प्रतिक्रिया', 'विद्यार्थी के लेखन पर कैसी प्रतिक्रिया उपयोगी है?', ['ऐसे विशिष्ट सुझाव देना जिनसे वह अपने विचार सुधार सके।', 'केवल गलतियों की संख्या बताना।', 'बिना समझाए निशान लगाना।', 'दूसरे विद्यार्थी से तुलना करना।'], 'विशिष्ट रचनात्मक प्रतिक्रिया विद्यार्थी को अगला सुधार कदम समझाती है।'],
      ['भाषा की त्रुटियाँ', 'भाषा सीखते समय हुई त्रुटियों को शिक्षक कैसे देखे?', ['सीखने के संकेत के रूप में जिनसे अगला शिक्षण तय हो।', 'जानबूझकर अवज्ञा के रूप में।', 'स्थायी अक्षमता के प्रमाण के रूप में।', 'ऐसी बात जिसे कभी चर्चा न करें।'], 'त्रुटियों का विश्लेषण वर्तमान समझ दिखाता है और उपयुक्त प्रतिक्रिया तय करने में मदद करता है।'],
      ['भाषा आकलन', 'भाषा सीखने के दौरान आकलन का कौन-सा उपयोग उपयुक्त है?', ['पढ़ने, लिखने और बोलने के कार्यों से प्रगति जानना।', 'केवल वर्ष के अंत में परीक्षा लेना।', 'साफ लिखावट को ही भाषा दक्षता मानना।', 'परिणामों को शिक्षण से अलग रखना।'], 'विभिन्न भाषा-कौशलों के नियमित साक्ष्य से प्रगति और अगली आवश्यकता समझी जा सकती है।'],
      ['उपचारात्मक शिक्षण', 'उपचारात्मक भाषा शिक्षण से पहले शिक्षक को क्या करना चाहिए?', ['विद्यार्थी के कार्यों का विश्लेषण कर कठिनाई पहचानना।', 'बिना जाँच पूरी कक्षा को वही अभ्यास देना।', 'विद्यार्थी को पाठ्यक्रम से हटाना।', 'गलत उत्तर बिना चर्चा मिटाना।'], 'लक्षित सहायता के लिए कठिनाई और उसके संभावित कारण को समझना आवश्यक है।'],
      ['पठन सामग्री', 'प्रभावी भाषा-पठन सामग्री कैसी होनी चाहिए?', ['विद्यार्थियों की आयु, रुचि, अनुभव और स्तर के अनुकूल।', 'केवल कठिन शब्दों से भरी।', 'अनुभवों से पूरी तरह असंबंधित।', 'बिना उद्देश्य हर कक्षा में दोहराई गई।'], 'उपयुक्त सामग्री विद्यार्थी के स्तर और अनुभव से जुड़कर अर्थपूर्ण पठन को प्रोत्साहित करती है।'],
      ['कक्षा-पुस्तकालय', 'कक्षा-पुस्तकालय का भाषा शिक्षण में क्या योगदान है?', ['विविध पुस्तकों के चयन और नियमित पठन के अवसर देना।', 'पाठ्य-पुस्तक को पूरी तरह प्रतिबंधित करना।', 'केवल परीक्षा के दिन उपयोगी होना।', 'पुस्तकों को बंद रखना।'], 'विविध सामग्री और स्वतंत्र पठन की आदत भाषा सीखने को समृद्ध करती है।'],
      ['कविता शिक्षण', 'कविता पढ़ाते समय कौन-सा तरीका उचित है?', ['लय, कल्पना और भाव पर चर्चा के साथ कविता का आनंद लेना।', 'कविता को केवल गद्य में बदलना।', 'हर पंक्ति बिना बातचीत रटवाना।', 'कविता को भाषा कक्षा से बाहर रखना।'], 'लय, कल्पना, ध्वनि और भाव पर चर्चा भाषा अनुभव को समृद्ध करती है।'],
      ['संप्रेषणात्मक शिक्षण', 'संप्रेषणात्मक भाषा शिक्षण का प्रमुख लक्ष्य क्या है?', ['वास्तविक परिस्थितियों में भाषा का अर्थपूर्ण उपयोग।', 'केवल व्याकरण के नियम याद करना।', 'बिना श्रोता शब्दों की सूची लिखना।', 'भाषा का प्रयोग परीक्षा तक सीमित रखना।'], 'संप्रेषणात्मक दृष्टिकोण भाषा का उपयोग अर्थ साझा करने और संवाद के लिए करता है।'],
      ['समावेशी भाषा कक्षा', 'समावेशी भाषा कक्षा में शिक्षक को क्या करना चाहिए?', ['विविध भाषाई पृष्ठभूमि का सम्मान कर सभी को अवसर देना।', 'बोलियों का उपहास करना।', 'केवल एक उच्चारण स्वीकारना।', 'कम बोलने वालों को गतिविधियों से हटाना।'], 'सम्मानजनक वातावरण विविध पृष्ठभूमि के विद्यार्थियों को सीखने में शामिल करता है।'],
    ],
  },
  {
    title: 'Language II (English)',
    slug: 'language-ii-english',
    items: [
      ['Second-language acquisition', 'Which practice supports second-language acquisition?', ['Provide meaningful exposure and chances to communicate.', 'Require rule memorisation before learners hear the language.', 'Correct every utterance before learners finish.', 'Avoid interaction until fluency.'], 'Meaningful input and supported communication help learners develop a second language.'],
      ['Communicative language teaching', 'What is a central goal of communicative language teaching?', ['Using language appropriately to convey and understand meaning.', 'Memorising isolated grammar rules only.', 'Avoiding pair interaction.', 'Speaking only when every sentence is error-free.'], 'Communicative teaching develops meaningful language use in context.'],
      ['Comprehensible input', 'What makes language input useful to a learner?', ['It is understandable with support and extends current knowledge.', 'It contains unfamiliar language without context.', 'It avoids visual or situational clues.', 'It is always beyond the learner’s level.'], 'Context, visuals and suitable challenge can make input understandable and support development.'],
      ['Pair work', 'How can structured pair work support English learning?', ['It increases opportunities to listen, speak and negotiate meaning.', 'It guarantees learners make no errors.', 'It replaces lesson planning.', 'It limits language use to one learner.'], 'Pair tasks give more learners active opportunities to use and understand language.'],
      ['Reading comprehension', 'What does reading comprehension involve?', ['Constructing meaning using text information and relevant prior knowledge.', 'Pronouncing every word without interpretation.', 'Memorising page layout.', 'Counting sentences only.'], 'Comprehension connects text details and ideas with relevant knowledge.'],
      ['Skimming', 'When is skimming an appropriate reading strategy?', ['When a reader needs the general idea quickly.', 'When locating one exact date only.', 'When analysing every word in depth.', 'When practising handwriting.'], 'Skimming quickly identifies a text’s general idea or organisation.'],
      ['Scanning', 'When should a reader scan a text?', ['When looking for specific information such as a name or number.', 'When analysing every argument deeply.', 'When practising spoken fluency.', 'When identifying a poem’s rhythm only.'], 'Scanning locates specific information without reading every part closely.'],
      ['Extensive reading', 'What is the purpose of extensive reading?', ['Read accessible material for meaning, interest and fluency.', 'Translate every word in a short passage.', 'Memorise one text for a test.', 'Practise isolated pronunciation drills only.'], 'Sustained reading of accessible texts builds fluency and positive reading habits.'],
      ['Phonics', 'What does phonics instruction help learners understand?', ['Relationships between speech sounds and written letters or patterns.', 'Every word’s meaning without context.', 'How to plan a paragraph.', 'Conversation turn-taking.'], 'Phonics draws attention to links between sounds and written representations.'],
      ['Vocabulary in context', 'How should a learner approach an unfamiliar word in a passage?', ['Use context and word parts to infer meaning, then check it.', 'Assume the first guess is always correct.', 'Skip every sentence with a new word.', 'Memorise a translation without considering the sentence.'], 'Context and word structure provide clues; checking helps confirm the inference.'],
      ['Grammar in context', 'Which approach makes grammar learning more meaningful?', ['Notice and practise forms in texts and purposeful communication.', 'Memorise terminology without using it.', 'Use only unrelated example sentences.', 'Avoid grammar even when it supports meaning.'], 'Grammar in context connects forms with the meanings and purposes of language.'],
      ['Process writing', 'What is an important feature of process writing?', ['Plan, draft, receive feedback and revise.', 'Submit the first draft without review.', 'Copy a text written by the teacher.', 'Focus only on spelling before choosing an idea.'], 'Process writing gives learners opportunities to plan and improve through feedback and revision.'],
      ['Fluency and accuracy', 'How should a teacher balance fluency and accuracy in speaking?', ['Allow sustained communication and give focused feedback at suitable moments.', 'Interrupt every sentence to correct every error.', 'Ignore whether listeners understand.', 'Assess only speed.'], 'Learners need communication opportunities alongside appropriate attention to accurate, understandable language.'],
      ['Listening for gist', 'What does listening for gist require?', ['Understanding the overall topic or main message.', 'Writing down every spoken word.', 'Identifying the speaker’s accent only.', 'Repeating sounds without meaning.'], 'Listening for gist focuses on general meaning rather than every detail.'],
      ['Listening for specific information', 'Which task practises listening for specific information?', ['Hear an announcement and identify its time and location.', 'Describe only a story’s mood.', 'Read silently and underline verbs.', 'Speak freely about a familiar topic.'], 'Finding a time and location requires attention to particular details.'],
      ['Learner errors', 'What is a constructive response to a recurring learner error?', ['Identify the pattern and provide focused practice and feedback.', 'Treat it as carelessness without checking understanding.', 'Stop the learner from using English.', 'Correct publicly without explanation each time.'], 'Error patterns can reveal gaps in understanding and guide specific instruction.'],
      ['Formative language assessment', 'Which is an example of formative assessment in English?', ['Use a speaking task to identify what feedback learners need next.', 'Give a final exam without feedback.', 'Use attendance to measure reading comprehension.', 'Rank learners without examining their language work.'], 'Formative assessment gathers evidence during learning to guide feedback and teaching.'],
      ['Differentiated instruction', 'How can a teacher differentiate a language task?', ['Vary scaffolds or text complexity while keeping a shared learning goal.', 'Give some learners no language-learning opportunity.', 'Use an unrelated goal for each learner.', 'Assume everyone needs identical support.'], 'Differentiation adjusts support and access while keeping purposeful goals.'],
      ['Authentic texts', 'Why might a teacher use an authentic text in an English lesson?', ['It can show language used for real purposes and audiences.', 'It removes the need to check suitability.', 'It guarantees every word will be familiar.', 'It is useful only if it has no new language.'], 'Authentic texts connect classroom work with real language contexts when suitably supported.'],
      ['Feedback on speaking', 'Which feedback is most helpful after a learner speaks?', ['Respond to meaning and give actionable language suggestions.', 'Ignore the message and list every minor error.', 'Compare the learner with a fluent adult.', 'Say only that the answer was bad.'], 'Focused feedback recognises communication and gives a manageable next step.'],
    ],
  },
  {
    title: 'Mathematics',
    slug: 'mathematics',
    items: [
      ['Constructivist learning', 'How does a constructivist mathematics classroom support learning?', ['Learners explore problems and connect ideas with prior understanding.', 'Learners copy procedures without meaning.', 'The teacher gives every solution first.', 'Only one memorised method is accepted.'], 'Learners develop understanding by connecting prior knowledge, exploration and reflection.'],
      ['Place value', 'Which activity best develops place-value understanding?', ['Use bundles or a chart to show how position changes a digit’s value.', 'Memorise number names without examples.', 'Teach digits as having the same value everywhere.', 'Copy numerals only.'], 'Representations make the positional value of digits visible.'],
      ['Zero as a placeholder', 'What does zero do in the number 405?', ['It marks an empty tens place and preserves other digit values.', 'It means the number has no value.', 'It makes 4 represent four tens.', 'It can be removed without changing the number.'], 'Zero distinguishes 405 from 45 by marking an empty position.'],
      ['Fractions', 'Which model can help learners understand a fraction as part of a whole?', ['Divide a whole into equal parts and represent selected parts.', 'Use unequal pieces as equivalent fractions.', 'Teach only the numerator.', 'Avoid visual representations.'], 'A fraction model should show equal parts of a defined whole.'],
      ['Equivalent fractions', 'What makes two fractions equivalent?', ['They represent the same quantity with different numerators and denominators.', 'They always have the same numerator.', 'They use different-sized wholes.', 'Their denominators must always differ.'], 'Equivalent fractions name the same value.'],
      ['Problem solving', 'What is productive when a learner is stuck on a word problem?', ['Identify information, represent the situation and consider a strategy.', 'Guess an operation from one keyword.', 'Copy a classmate’s answer.', 'Avoid checking the problem.'], 'Representing the situation helps a learner select and check a strategy.'],
      ['Multiple strategies', 'Why should learners compare different ways to solve a problem?', ['To reason about relationships and evaluate strategies.', 'To prove only the fastest learner understands.', 'To make reasoning unnecessary.', 'To prevent explanation.'], 'Comparing strategies develops reasoning and connections between methods.'],
      ['Mathematical errors', 'What should a teacher do when many learners make the same calculation error?', ['Examine their work to find a misconception and address it.', 'Repeat the instruction louder.', 'Mark answers wrong and move on.', 'Assume learners did not try.'], 'Shared error patterns can point to a misconception that teaching should address.'],
      ['Mathematical communication', 'Which activity supports mathematical communication?', ['Ask learners to explain why a representation or strategy works.', 'Require unexplained answers every time.', 'Discourage diagrams.', 'Accept copying as reasoning.'], 'Explanations and representations help learners clarify mathematical ideas.'],
      ['Assessment of reasoning', 'Which assessment gives useful evidence of mathematical reasoning?', ['Ask learners to solve and explain using a representation.', 'Check only neatness of the final number.', 'Count how quickly a formula is copied.', 'Use attendance as evidence of problem solving.'], 'A solution with an explanation reveals more about reasoning than a final answer alone.'],
      ['Manipulatives', 'What is an appropriate use of mathematical manipulatives?', ['Connect concrete actions with drawings, symbols and ideas.', 'Use objects as decoration only.', 'Prevent learners from representing their work.', 'Assume handling objects teaches every concept automatically.'], 'Manipulatives are useful when connected to representations and mathematical language.'],
      ['Geometry', 'Which task supports spatial reasoning?', ['Describe, compare and compose shapes using their properties.', 'Memorise shape names without seeing shapes.', 'Teach geometry only through arithmetic.', 'Avoid discussing orientation.'], 'Working with properties, composition and orientation supports spatial reasoning.'],
      ['Measurement', 'How should measurement concepts be introduced?', ['Compare attributes and use suitable non-standard and standard units.', 'Begin with conversions before understanding the attribute.', 'Compare numbers from inconsistent units.', 'Memorise unit names only.'], 'Learners should understand the attribute and unit iteration before conversion procedures.'],
      ['Patterns', 'What does exploring a pattern help learners develop?', ['The ability to identify relationships and predict what comes next.', 'A way to avoid number operations.', 'The belief every sequence has one possible rule.', 'Memorised terms without examples.'], 'Pattern work supports generalising relationships, describing rules and making predictions.'],
      ['Estimation', 'Why is estimation useful around a calculation?', ['It helps judge whether an answer is reasonable.', 'It replaces exact calculation in every situation.', 'It guarantees an exact answer.', 'It is unrelated to number sense.'], 'Estimation develops number sense and checks the reasonableness of results.'],
      ['Mathematics anxiety', 'How can a teacher help reduce mathematics anxiety?', ['Discuss mistakes as part of learning in a supportive setting.', 'Use speed contests as the only practice.', 'Say ability cannot change.', 'Display the lowest scores publicly.'], 'A safe classroom, constructive feedback and reasoning opportunities support participation.'],
      ['Inclusive mathematics', 'Which approach supports access to mathematics for diverse learners?', ['Offer clear representations and varied ways to engage with an idea.', 'Remove challenging ideas from some learners’ work.', 'Use only timed calculations.', 'Assume one explanation fits everyone.'], 'Multiple representations and flexible participation improve access to shared concepts.'],
      ['Mathematical vocabulary', 'How can a teacher support mathematical vocabulary?', ['Connect terms to examples, diagrams and learner explanations.', 'Copy definitions without applying them.', 'Avoid mathematical terms.', 'Mark language errors without discussing meaning.'], 'Connecting vocabulary to examples and explanations makes mathematical language meaningful.'],
      ['Mathematical inquiry', 'What is the teacher’s role during mathematical inquiry?', ['Pose questions and guide learners to test and explain ideas.', 'Give the method before exploration.', 'Avoid asking for reasons.', 'Accept every claim without evidence.'], 'Inquiry guides exploration and asks learners to support conclusions with reasoning.'],
      ['Real-life contexts', 'Why use familiar contexts in mathematics problems?', ['They connect mathematical ideas to situations learners understand.', 'They make reasoning unnecessary.', 'They guarantee identical experiences.', 'They should replace abstract representations entirely.'], 'Relevant contexts can provide meaning while mathematical ideas remain central.'],
    ],
  },
  {
    title: 'Environmental Studies',
    slug: 'environmental-studies',
    items: [
      ['Integrated EVS', 'Why is Environmental Studies often taught as an integrated subject?', ['It connects natural, social and cultural aspects of surroundings.', 'It studies only plants and animals.', 'It separates people from the environment.', 'It is a list of unrelated definitions.'], 'EVS links natural, social and cultural environments and their relationships.'],
      ['Prior experience', 'How should an EVS lesson use children’s prior experiences?', ['Connect their observations with new questions and ideas.', 'Assume every child has identical experiences.', 'Ignore local knowledge.', 'Treat observations as irrelevant.'], 'Learners’ experiences can begin inquiry, comparison and new understanding.'],
      ['Observation', 'What is a useful way to develop observation skills?', ['Notice, record and compare features of objects or events.', 'Give the conclusion before examination.', 'Ask only for a copied definition.', 'Discourage questions about observations.'], 'Careful observation and recording help learners gather and compare evidence.'],
      ['Field visits', 'How can a teacher make an EVS field visit educational?', ['Set an observation purpose and discuss what learners notice.', 'Go outside with no focus or follow-up.', 'Memorise a list before seeing the site.', 'Avoid connecting observations to class learning.'], 'A purposeful visit includes preparation, focused observation and reflection.'],
      ['Inquiry-based EVS', 'Which activity reflects inquiry-based EVS teaching?', ['Ask a question, gather observations and discuss evidence-based explanations.', 'Copy a conclusion before exploring.', 'Discourage predictions.', 'Memorise facts without evidence.'], 'Inquiry involves questioning, gathering evidence and considering explanations.'],
      ['Family diversity', 'How should EVS teaching represent families?', ['Acknowledge varied structures, roles and experiences.', 'Present one structure as normal.', 'Require private disclosures.', 'Exclude family differences from examples.'], 'Respectful EVS recognises diversity without privileging one family form.'],
      ['Food and nutrition', 'Which activity can build understanding about food and nutrition?', ['Discuss varied local foods and how they contribute to a balanced diet.', 'Label familiar foods bad without context.', 'Memorise food names only.', 'Assume every household has equal food access.'], 'Local foods and balanced choices connect nutrition with children’s contexts.'],
      ['Water conservation', 'Which action best supports water conservation?', ['Identify water use and reduce avoidable waste.', 'Leave taps running.', 'Treat clean water as unlimited.', 'Discuss water only in a textbook.'], 'Practical steps connect conservation ideas with everyday choices.'],
      ['Water cycle', 'What is important in understanding the water cycle?', ['Water changes state and moves through evaporation and condensation.', 'Water disappears permanently during evaporation.', 'Rain forms without water vapour.', 'The cycle occurs only in oceans.'], 'The cycle involves ongoing movement and changes of state, including evaporation and condensation.'],
      ['Shelter', 'What can learners investigate when studying shelter?', ['How climate, materials and needs influence different homes.', 'One house design correct for every place.', 'How to rank families by home size.', 'Why local materials should not be discussed.'], 'Homes reflect environmental conditions, materials, culture and household needs.'],
      ['Travel and transport', 'Which question encourages meaningful EVS learning about transport?', ['How do people choose travel and what effects do choices have?', 'Which vehicle is best in every context?', 'How can vehicle names be memorised without comparison?', 'Why leave local transport out of study?'], 'Comparing transport choices and effects connects daily life with social and environmental learning.'],
      ['Maps and spatial awareness', 'How can map skills be introduced?', ['Relate simple maps and symbols to familiar routes and places.', 'Begin with complex conventions without examples.', 'Treat a map as a picture with no spatial information.', 'Memorise symbols before seeing a map.'], 'Familiar routes help learners connect symbols and directions with spatial relationships.'],
      ['Biodiversity', 'Why is biodiversity important in EVS?', ['Different forms of life contribute to ecosystems and their balance.', 'All living things have identical roles.', 'Only large animals count.', 'Biodiversity has no relation to habitats.'], 'Biodiversity includes the variety of life and relationships supporting ecosystems.'],
      ['Pollution', 'Which approach helps learners understand pollution?', ['Investigate local sources, effects and possible ways to reduce them.', 'Memorise types without causes.', 'Blame individuals without discussing solutions.', 'Assume it affects only distant places.'], 'Local causes, impacts and responses make pollution concrete for inquiry.'],
      ['Waste management', 'Which practice supports responsible waste management at school?', ['Reduce waste and sort reusable or recyclable materials appropriately.', 'Mix all waste and leave it in class.', 'Use more disposables.', 'Assume all materials recycle the same way.'], 'Waste reduction and suitable separation support responsible handling of materials.'],
      ['EVS project work', 'What makes an EVS project meaningful?', ['Investigate a question, gather information and share findings.', 'Decorate a chart without researching.', 'Have the teacher complete it.', 'Use no learning question.'], 'A meaningful project involves investigation, evidence, participation and communication.'],
      ['Class discussion', 'How can discussion support EVS learning?', ['Compare observations and consider explanations respectfully.', 'Only the teacher may speak.', 'Discourage questions.', 'Accept the first suggestion without evidence.'], 'Discussion lets learners compare evidence, explain ideas and listen to perspectives.'],
      ['EVS assessment', 'Which assessment method can reveal EVS understanding?', ['Explain an observation or use evidence from an activity.', 'Assess decoration only.', 'Use attendance as the sole measure.', 'Test recall unrelated to goals.'], 'Explanations and records show how learners understand environmental ideas and inquiry.'],
      ['Local environment', 'Why use the local environment as an EVS resource?', ['It offers familiar examples for observation and wider connections.', 'It guarantees identical prior knowledge.', 'It removes the need to reflect.', 'It is useful only without a textbook.'], 'Local surroundings provide accessible examples for investigation and broader learning.'],
      ['Inclusive EVS activities', 'How can an outdoor activity be made more inclusive?', ['Plan accessible participation options and support for varied needs.', 'Exclude learners who need a different route.', 'Assume everyone can do the same task unaided.', 'Avoid planning for access.'], 'Flexible participation and advance planning help more learners engage safely.'],
    ],
  },
  {
    title: 'Science and Social Studies Pedagogy',
    slug: 'science-social-studies-pedagogy',
    items: [
      ['Scientific inquiry', 'Which sequence best represents scientific inquiry?', ['Pose a question, gather evidence, consider explanations and share findings.', 'Memorise a conclusion before seeking evidence.', 'Accept a claim because it is on a worksheet.', 'Never revise an explanation.'], 'Inquiry uses questions and evidence to develop, test and communicate explanations.'],
      ['Fair testing', 'In a fair test of how light affects plant growth, what should learners do?', ['Change light exposure while keeping other conditions similar.', 'Change light, water and soil together.', 'Use different plants and one observation.', 'Decide the result before observing.'], 'A fair test changes the investigated factor while controlling relevant conditions.'],
      ['Predictions', 'What is a useful role for a prediction in an investigation?', ['State an expected outcome to compare with observations.', 'Guarantee the result.', 'Replace evidence collection.', 'Prevent revising ideas.'], 'A prediction makes an expectation explicit for comparison with evidence.'],
      ['Observation and inference', 'Which statement distinguishes observation from inference?', ['An observation records what is noticed; an inference interprets it.', 'Observation is always a guess.', 'They are interchangeable terms.', 'An inference needs no evidence.'], 'Observations describe evidence; inferences interpret that evidence.'],
      ['Hands-on science', 'Why include hands-on activities in science teaching?', ['They let learners observe phenomena and connect evidence with ideas.', 'They remove the need for discussion.', 'They replace planning and safety.', 'They are only entertainment.'], 'Practical activities support understanding when paired with discussion, explanation and safety.'],
      ['Science misconceptions', 'How should a teacher respond to a common science misconception?', ['Elicit ideas and use evidence to reconsider them.', 'Ignore the idea.', 'Give the answer without exploring reasoning.', 'Treat it as misconduct.'], 'Initial ideas help teachers plan evidence and discussion for conceptual change.'],
      ['Science process skills', 'Which is an example of a science process skill?', ['Classify objects by a property and explain the grouping rule.', 'Copy a paragraph without examining it.', 'Memorise a diagram only.', 'Choose without giving a reason.'], 'Classification involves noticing properties, organising evidence and explaining a grouping.'],
      ['Evidence-based explanations', 'What should learners use to support a science explanation?', ['Relevant observations or data from an investigation.', 'An unsupported opinion.', 'A conclusion chosen in advance.', 'An unrelated fact.'], 'Evidence-based explanations connect claims to relevant observations or data.'],
      ['Science assessment', 'Which task best assesses scientific reasoning?', ['Explain how evidence supports a conclusion.', 'Name the experiment only.', 'Assess drawing neatness only.', 'List materials only.'], 'Explaining the link between evidence and conclusions reveals scientific reasoning.'],
      ['Social studies inquiry', 'How can a social studies teacher encourage inquiry?', ['Ask questions and examine sources from different perspectives.', 'Present every interpretation as unquestionable.', 'Avoid discussing different experiences.', 'List dates without meaning.'], 'Social studies inquiry involves questions, evidence and interpretation of perspectives.'],
      ['Historical sources', 'How should learners use a historical source?', ['Consider who created it, when, why and what it can show.', 'Assume every source is complete and unbiased.', 'Use it without identifying its origin.', 'Treat it as proof of every claim.'], 'Source analysis considers origin, purpose, context and limitations.'],
      ['Chronology', 'What does a timeline help learners understand?', ['The sequence and relative timing of events.', 'Every cause of an event.', 'Geographic features only.', 'The reliability of every source.'], 'Timelines organise events chronologically and support comparisons of sequence and duration.'],
      ['Maps in social studies', 'Which outcome is supported by interpreting a map?', ['Understanding spatial relationships, locations and geographic patterns.', 'Explaining every historical cause.', 'Measuring reading fluency.', 'Authenticating a written source.'], 'Maps represent spatial information and geographic patterns.'],
      ['Democratic participation', 'Which classroom practice can model democratic participation?', ['Agree on discussion norms and listen to reasoned views.', 'Allow one viewpoint only.', 'Make decisions without explanation.', 'Treat disagreement as unacceptable.'], 'Respectful discussion and reasoned participation model democratic practices.'],
      ['Diversity', 'How should social studies materials present cultural diversity?', ['Include varied perspectives and avoid stereotypes.', 'Describe every group member as identical.', 'Use one community as the standard.', 'Ignore how identity shapes experience.'], 'Balanced materials represent diverse experiences without stereotyping communities.'],
      ['Gender and society', 'Which question encourages critical study of gender?', ['How do roles and opportunities vary, and what factors shape them?', 'Which occupations belong naturally to one gender?', 'Why avoid questioning stereotypes?', 'How can unequal participation be ignored?'], 'Critical inquiry examines social expectations rather than treating stereotypes as facts.'],
      ['Discussion and debate', 'What is a productive purpose of classroom debate?', ['Use evidence to examine different views respectfully.', 'Choose a winner without reasons.', 'Encourage personal attacks.', 'Replace evidence with confidence.'], 'Structured debate develops reasoned argument, evidence use and respectful engagement.'],
      ['Field visits', 'How can a field visit strengthen social studies learning?', ['Connect questions with observations of places or community life.', 'Replace preparation and follow-up.', 'Observe without a purpose.', 'Use the visit only as a break.'], 'A planned visit links questions and observations with later reflection.'],
      ['Interdisciplinary connections', 'Why connect science and social studies?', ['Issues often involve natural processes and human decisions.', 'The subjects have no useful connections.', 'Every lesson must teach all subjects.', 'Connections remove the need for evidence.'], 'Interdisciplinary links clarify complex issues while preserving subject knowledge and methods.'],
      ['Inclusive social studies', 'Which approach supports inclusive social studies participation?', ['Use varied sources and formats without requiring personal disclosure.', 'Ask learners to represent an entire community.', 'Use only one response format.', 'Exclude views differing from the textbook.'], 'Multiple sources and response options support participation and respect varied experiences.'],
    ],
  },
]

const promptFrames = {
  en: [
    (prompt) => prompt,
    (prompt) => `Choose the most appropriate answer: ${prompt}`,
    (prompt) => `Select the option that best answers this CTET item: ${prompt}`,
    (prompt) => `For teacher-eligibility practice, ${prompt[0].toLowerCase()}${prompt.slice(1)}`,
    (prompt) => `Which response is most accurate? ${prompt}`,
  ],
  hi: [
    (prompt) => prompt,
    (prompt) => `सबसे उपयुक्त उत्तर चुनें: ${prompt}`,
    (prompt) => `इस CTET प्रश्न का सबसे उपयुक्त उत्तर चुनें: ${prompt}`,
    (prompt) => `शिक्षक पात्रता अभ्यास के लिए, ${prompt}`,
    (prompt) => `कौन-सा उत्तर सबसे सटीक है? ${prompt}`,
  ],
}

const rotateOptions = (options, answer) => options.map((_, optionIndex) => (
  options[(optionIndex - answer + options.length) % options.length]
))

function localizeItem(subject, item, itemIndex, language) {
  const [topic, prompt, options, explanation] = item
  const isHindiSource = subject.slug === 'language-i-hindi'
  const translatedItem = isHindiSource
    ? englishTranslations[subject.slug]?.[itemIndex]
    : subject.slug === 'language-ii-english'
      ? languageTwoHindiTranslations[itemIndex]
      : hindiTranslations[subject.slug]?.[itemIndex]
  const source = { topic, prompt, options, explanation }
  const translated = translatedItem
    ? translatedItem.length === 4
      ? { topic: translatedItem[0], prompt: translatedItem[1], options: translatedItem[2], explanation: translatedItem[3] }
      : { topic: '', prompt: translatedItem[0], options: translatedItem[1], explanation: translatedItem[2] }
    : source
  const itemInLanguage = language === 'en'
    ? (isHindiSource ? translated : source)
    : (isHindiSource ? source : translated)

  return {
    prompt: promptFrames[language][0](itemInLanguage.prompt),
    options: itemInLanguage.options,
    explanation: itemInLanguage.topic
      ? `${itemInLanguage.topic}: ${itemInLanguage.explanation}`
      : itemInLanguage.explanation,
  }
}

function formatLocalizedPrompt(prompt, language, variantIndex) {
  return promptFrames[language][variantIndex](prompt)
}

const questions = subjectDefinitions.flatMap((subject) => subject.items.flatMap((item, itemIndex) => (
  promptFrames.en.map((_, variantIndex) => {
    const answer = (itemIndex + variantIndex) % item[2].length
    const english = localizeItem(subject, item, itemIndex, 'en')
    const hindi = localizeItem(subject, item, itemIndex, 'hi')

    return {
      topicId: `ctet-${subject.slug}-${itemIndex + 1}`,
      topic: subject.title,
      level: 'CTET practice',
      prompt: formatLocalizedPrompt(english.prompt, 'en', variantIndex),
      options: rotateOptions(english.options, answer),
      answer,
      explanation: english.explanation,
      translations: {
        en: {
          prompt: formatLocalizedPrompt(english.prompt, 'en', variantIndex),
          options: rotateOptions(english.options, answer),
          explanation: english.explanation,
        },
        hi: {
          prompt: formatLocalizedPrompt(hindi.prompt, 'hi', variantIndex),
          options: rotateOptions(hindi.options, answer),
          explanation: hindi.explanation,
        },
      },
    }
  })
)))

const ctetPreparationPractice = {
  id: 'ctet-preparation-practice',
  title: 'CTET Preparation',
  subtitle: 'CTET Preparation Program',
  courseHref: '/program?p=ctet-preparation',
  questions,
}

export default [ctetPreparationPractice]