export interface GuideReference {
  label: string;
  href: string;
}

export interface GuideEvidence {
  title: string;
  reference: GuideReference;
  arabic?: string;
  meaning: string;
  note?: string;
}

export interface GuideQuestion {
  question: string;
  answer: string;
}

export interface GuideSection {
  id: string;
  title: string;
  intro?: string;
  points?: { title: string; text: string }[];
  evidence?: GuideEvidence[];
  questions?: GuideQuestion[];
  references?: GuideReference[];
  conclusion?: string;
}

export interface GuideStep {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  sections: GuideSection[];
}

const quran = (verse: string): GuideReference => ({
  label: "Quran " + verse,
  href: "https://quran.com/" + verse.replace(":", "/").replace("–", "-"),
});

const bible = (passage: string): GuideReference => ({
  label: passage,
  href: "https://www.biblegateway.com/passage/?search=" + encodeURIComponent(passage) + "&version=WEB",
});

export const welcomeVerse: GuideEvidence = {
  title: "An invitation to examine",
  reference: quran("27:64"),
  arabic: "قُلْ هَاتُوا بُرْهَانَكُمْ إِن كُنتُمْ صَادِقِينَ",
  meaning: "Bring your evidence, if you are truthful.",
};

export const coreGuide: GuideStep[] = [
  {
    id: "welcome",
    title: "What is Islam?",
    shortTitle: "Welcome",
    description: "An introduction to Islam for anyone asking what Muslims believe, why they believe it, and what it means to live as a Muslim.",
    sections: [],
  },
  {
    id: "basics",
    title: "Islam in 60 seconds",
    shortTitle: "The basics",
    description: "Islam teaches that the Creator is one, that He has given human beings guidance through messengers, and that our choices matter. Allah is the Arabic word for God.",
    sections: [
      {
        id: "beliefs",
        title: "Six articles of faith",
        intro: "Muslims believe in six foundations described in the hadith of Jibril.",
        points: [
          { title: "Allah", text: "The one Creator, without partner, offspring or equal." },
          { title: "Angels", text: "Created beings who carry out God's commands." },
          { title: "Revelation", text: "God sent scriptures to His messengers, including the Torah, Psalms, Gospel and Quran." },
          { title: "Messengers", text: "Among them are Adam, Noah, Abraham, Moses, Jesus and Muhammad ﷺ." },
          { title: "The Last Day", text: "Life continues after death through resurrection, accountability and God's judgment." },
          { title: "Divine decree", text: "God's knowledge and wisdom encompass creation, while people are accountable for their choices." },
        ],
        references: [{ label: "Hadith of Jibril (Sahih Muslim 8a)", href: "https://sunnah.com/muslim:8a" }, quran("2:285")],
      },
      {
        id: "practice",
        title: "The five pillars",
        intro: "These acts of worship shape everyday Muslim life.",
        points: [
          { title: "Shahada", text: "Bearing witness that only Allah deserves worship and that Muhammad ﷺ is His messenger." },
          { title: "Salah", text: "Five daily prayers, a regular opportunity to turn toward God." },
          { title: "Zakat", text: "An obligatory contribution from qualifying wealth to eligible recipients." },
          { title: "Sawm", text: "Fasting during Ramadan from dawn until sunset, with exemptions for those who cannot fast." },
          { title: "Hajj", text: "Pilgrimage to Makkah once in a lifetime for those with the means and ability." },
        ],
        references: [{ label: "Sahih al-Bukhari 8", href: "https://sunnah.com/bukhari:8" }],
      },
      {
        id: "jesus",
        title: "Where do Jesus and Mary fit in?",
        intro: "Muslims honor Jesus as the Messiah and a messenger of God, born miraculously to Mary. Mary has a chapter of the Quran named after her. Islam affirms their importance while teaching that worship belongs to God alone.",
        evidence: [{
          title: "The prophets",
          reference: quran("2:136"),
          meaning: "Muslims are instructed to affirm the revelations given to Abraham, Moses, Jesus and the other prophets, submitting to the same God.",
        }],
        questions: [{
          question: "Is Islam a separate message from Abraham's faith?",
          answer: "Islam understands itself as the continuation of the prophetic call to worship one God. Different messengers brought laws for their communities, while their central call remained the same.",
        }],
      },
    ],
  },
  {
    id: "god",
    title: "Is there a God?",
    shortTitle: "God and reason",
    description: "Before considering a religion, there is a more basic question: what explains our existence? These arguments invite reflection rather than asking you to assume the conclusion.",
    sections: [
      {
        id: "origin",
        title: "Why does the universe exist?",
        intro: "The observable universe has a history. Cosmology describes its expansion from an early hot, dense state. The philosophical question of why anything exists is distinct from the scientific description of how the universe developed.",
        points: [
          { title: "The causal question", text: "Things that begin to exist call for an explanation. Nothingness, understood as the absence of anything at all, has no properties or power to create." },
          { title: "A contingent universe", text: "The things we encounter depend on conditions beyond themselves. If reality as a whole is contingent, an ultimate explanation cannot be merely another dependent thing." },
          { title: "The conclusion", text: "Theists argue that existence ultimately depends on a necessary, uncreated reality. The remaining questions concern the nature of that reality." },
        ],
        evidence: [
          { title: "The question of creation", reference: quran("52:35–36"), arabic: "أَمْ خُلِقُوا مِنْ غَيْرِ شَيْءٍ أَمْ هُمُ الْخَالِقُونَ ۝ أَمْ خَلَقُوا السَّمَاوَاتِ وَالْأَرْضَ بَل لَّا يُوقِنُونَ", meaning: "Were they created from nothing, did they create themselves, or did they create the heavens and the earth?", note: "The verses ask the reader to examine the alternatives." },
          { title: "The heavens and earth", reference: quran("21:30"), meaning: "The verse describes the heavens and earth as joined and then separated, and connects living things to water.", note: "Some Muslims see a resonance with modern cosmology. The verse can be considered alongside its classical interpretations without turning it into a modern physics textbook." },
          { title: "The heavens", reference: quran("51:47"), meaning: "The Quran speaks of the heavens as constructed by God's power and uses language associated with vastness or expansion.", note: "English translations and traditional explanations differ in how they render the final Arabic expression." },
        ],
        questions: [
          { question: "If everything has a cause, who created God?", answer: "The argument concerns things that begin to exist or depend on something else. God is understood as the uncreated, necessary source of existence. Whether that account is adequate is the philosophical question." },
          { question: "Could the universe arise through quantum physics?", answer: "Physical accounts can propose earlier states or laws. They do not by themselves establish why those laws or states exist. Cosmology and metaphysics approach that question in different ways." },
        ],
        references: [{ label: "NASA: The Big Bang", href: "https://science.nasa.gov/universe/the-big-bang/" }],
      },
      {
        id: "order",
        title: "Why is the universe intelligible?",
        intro: "The laws of nature permit stars, stable matter, chemistry and living organisms. Fine-tuning arguments ask why the conditions needed for complex life hold at all.",
        points: [
          { title: "Physical conditions", text: "The relationships among gravitational, electromagnetic and nuclear interactions affect the formation of stars and elements." },
          { title: "Intelligibility", text: "Mathematical descriptions of nature are remarkably successful. Why rational minds can understand a lawful universe is itself a philosophical question." },
          { title: "An explanation", text: "A purposeful Creator is one proposed explanation. Other views appeal to necessity, selection effects, a multiverse or facts with no further explanation." },
        ],
        evidence: [
          { title: "Order in creation", reference: quran("67:3–4"), meaning: "The Quran invites the observer to look repeatedly at the heavens and reflect on their order." },
          { title: "Measure", reference: quran("25:2"), meaning: "Everything in creation is brought into being with its measure and determination." },
          { title: "The sky", reference: quran("21:32–33"), meaning: "The verses describe a protected sky and the ordered courses of the sun and moon.", note: "For a Muslim reader, these are signs inviting reflection on creation." },
        ],
        questions: [{ question: "Would a multiverse explain this?", answer: "A multiverse could give an account of why observers find themselves in life-permitting conditions. Theists ask what explains the larger system and its laws. Neither question is settled by asserting that alternatives are impossible." }],
      },
      {
        id: "human",
        title: "Consciousness, conscience and purpose",
        intro: "The question is not only about distant galaxies. Our experience of being aware, reasoning, recognizing moral obligations and searching for meaning is part of the evidence people consider.",
        points: [
          { title: "Consciousness", text: "Neuroscience can investigate the relationship between the brain and experience. The nature of subjective awareness remains a philosophical problem." },
          { title: "Reason", text: "We rely on our ability to distinguish valid reasoning from a useful habit or instinct. Theistic accounts see reason as fitting a world created with knowledge and wisdom." },
          { title: "Moral responsibility", text: "A moral judgment is more than a description of what people enjoy or dislike. Different philosophical traditions offer competing accounts of what gives moral duties their authority." },
          { title: "Fitrah", text: "Islam describes an innate disposition toward recognizing God. Life, experiences and reflection influence how people understand that disposition." },
        ],
        evidence: [
          { title: "The soul", reference: quran("91:7–8"), arabic: "وَنَفْسٍ وَمَا سَوَّاهَا ۝ فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا", meaning: "The soul is formed with an awareness of wrongdoing and righteousness." },
          { title: "Human nature", reference: quran("30:30"), meaning: "The Quran directs people toward the natural disposition in which God created humanity." },
        ],
        questions: [{ question: "Does evolution explain conscience?", answer: "Evolution can help explain the origin of certain social instincts. Whether an account of how moral feelings arose also establishes which moral claims are true is another question." }],
      },
      {
        id: "oneness",
        title: "Who is God in Islam?",
        intro: "Tawhid is the foundation of Islam: God is one, perfect, self-sufficient and unlike creation. The Creator is not dependent on the universe, and no created being shares His divinity.",
        evidence: [
          { title: "Surah al-Ikhlas", reference: quran("112"), arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", meaning: "God is one and self-sufficient. He has neither parent nor child, and nothing is equal to Him." },
          { title: "Beyond likeness", reference: quran("42:11"), meaning: "Nothing is comparable to God, who hears and sees all." },
          { title: "Mercy", reference: quran("39:53"), meaning: "Those who have wronged themselves are called to return to God without despairing of His mercy." },
        ],
        questions: [{ question: "Why would God need us to worship?", answer: "Islam teaches that God has no needs. Worship benefits us by helping us remember our purpose, correct our conduct and express gratitude." }],
        conclusion: "These lines of reasoning are invitations to consider a Creator who is independent, knowing and worthy of worship.",
      },
    ],
  },
  {
    id: "revelation",
    title: "Did He speak?",
    shortTitle: "Revelation",
    description: "If there is a Creator, what reason do we have to think He has communicated with us? Islam asks us to examine the Quran and the life of the messenger who delivered it.",
    sections: [
      {
        id: "messengers",
        title: "Why revelation?",
        intro: "Reason can help people consider the existence of God. Questions such as how to worship Him, what happens after death, and what He asks of us are the domain of revelation.",
        points: [
          { title: "A consistent message", text: "The Quran identifies the worship of one God and accountability as the shared foundation of the prophets." },
          { title: "Examine the claim", text: "Consider the message's coherence, the messenger's life, the history of transmission and the evidence offered for divine revelation." },
        ],
        evidence: [{ title: "A messenger to every people", reference: quran("16:36"), meaning: "God sent messengers among the nations calling people to worship Him and avoid false objects of worship." }],
        questions: [{ question: "Why isn't reason alone enough?", answer: "Reason is essential to evaluating claims, but it cannot independently reveal God's commands or what He promises beyond this life. This is why Muslims regard revelation as necessary." }],
      },
      {
        id: "challenge",
        title: "The Quran's invitation to examine it",
        intro: "The Quran speaks in its own recognizable form of Arabic, and its literary challenge is part of the Muslim case for revelation. Its language, recitation, structure and effect on listeners are studied by believers and scholars.",
        evidence: [
          { title: "A chapter like it", reference: quran("2:23"), meaning: "Those who doubt the revelation are invited to produce a comparable chapter." },
          { title: "The whole Quran", reference: quran("17:88"), meaning: "The Quran challenges humanity and the jinn to produce something comparable to it." },
        ],
        questions: [{ question: "Isn't literary judgment subjective?", answer: "Literary evaluation inevitably involves judgment, language and cultural knowledge. Muslims regard the challenge as part of a wider cumulative case, and encourage readers to study the Arabic and hear its recitation rather than rely on a slogan." }],
        references: [{ label: "Listen to Surah ar-Rahman", href: "https://quran.com/55" }],
      },
      {
        id: "prophet",
        title: "Muhammad ﷺ and the first revelation",
        intro: "Muslims regard Muhammad ﷺ as the final messenger. The first revelation came in Makkah when he was about forty, and the Quran was conveyed over the remaining years of his life.",
        points: [
          { title: "c. 570", text: "Born in Makkah, he was orphaned when young." },
          { title: "c. 610", text: "He received the first revelation in the cave of Hira." },
          { title: "622", text: "Following years of opposition, he migrated to Madinah." },
          { title: "632", text: "He passed away in Madinah, having delivered the message." },
        ],
        evidence: [{ title: "His life before revelation", reference: quran("29:48"), meaning: "The Quran describes Muhammad ﷺ as having neither previously recited a scripture nor written one." }],
        questions: [{ question: "Could he have been inventing the message?", answer: "Muslims consider his conduct, his response to the first revelation, the opposition he faced and his life after gaining authority. These are reasons to examine sincerity alongside the Quran itself." }],
        references: [{ label: "The first revelation (Sahih al-Bukhari 3)", href: "https://sunnah.com/bukhari:3" }, { label: "His family's simple life (Sahih al-Bukhari 2567)", href: "https://sunnah.com/bukhari:2567" }],
      },
      {
        id: "evidence",
        title: "The Quran and historical evidence",
        intro: "Muslims also study passages whose meaning can be compared with events and historical records. Several examples offer a starting point for independent reading.",
        evidence: [
          { title: "The Roman victory", reference: quran("30:2–4"), meaning: "After the defeat of the Romans, the opening of Surah ar-Rum predicts that they will prevail within a few years.", note: "Muslims connect this to the Byzantine recovery during the war with Persia under Heraclius. Dating and interpretation are part of evaluating the argument." },
          { title: "Abu Lahab", reference: quran("111"), meaning: "The chapter condemns Abu Lahab, one of the Prophet's opponents.", note: "Muslims read his continued opposition until his death as an example of the Quran's confidence about his fate." },
          { title: "Joseph and Moses", reference: quran("12:54"), meaning: "The ruler in Joseph's account is called a king. In the accounts of Moses, the ruler is called Pharaoh.", note: "The difference is sometimes discussed in relation to Egyptian royal terminology. The chronology of the historical figures is debated, so the textual distinction should be examined carefully." },
          { title: "Pharaoh's body", reference: quran("10:92"), meaning: "The verse describes Pharaoh's body being preserved as a sign for those who come later.", note: "Identifying a particular historical Pharaoh is a separate and debated matter." },
        ],
        questions: [{ question: "What if these readings reflect hindsight?", answer: "That is a fair question. Compare the wording, context, traditional commentary, chronology and available historical evidence. A strong argument should be able to withstand scrutiny without overstating what we know." }],
      },
      {
        id: "preservation",
        title: "How the Quran was transmitted",
        intro: "Preservation matters if a text claims to contain guidance for later generations. Muslims have transmitted the Quran both orally and in writing from the earliest community.",
        points: [
          { title: "Recitation and writing", text: "The companions memorized passages, used them in prayer and recorded their revelation." },
          { title: "Early compilation", text: "Islamic historical accounts describe collecting the text and distributing standardized written copies under the caliph Uthman." },
          { title: "Early manuscripts", text: "Manuscripts such as the Birmingham Quran preserve portions of a very early Quranic text for comparison." },
          { title: "Living transmission", text: "Formal recitation traditions and memorization continue in Muslim communities throughout the world." },
        ],
        evidence: [{ title: "The promise of preservation", reference: quran("15:9"), arabic: "إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ", meaning: "God declares that He revealed the reminder and will preserve it." }],
        questions: [{ question: "What about the different Quranic readings?", answer: "The qira'at are recognized traditions of recitation. They include differences in vocalization and, in some places, wording. Their history and the early standardization of the written text are openly studied within Islamic scholarship." }],
        references: [{ label: "University of Birmingham Quran manuscript", href: "https://www.birmingham.ac.uk/facilities/cadbury/birmingham-quran-mingana-collection/birmingham-quran" }, { label: "Collection of the Quran (Sahih al-Bukhari 4987)", href: "https://sunnah.com/bukhari:4987" }],
      },
    ],
  },
  {
    id: "verdict",
    title: "Your verdict",
    shortTitle: "Your verdict",
    description: "The Muslim case brings together belief in one Creator, the need for guidance, the Quran and the life of Muhammad ﷺ. Take the time to weigh the arguments and ask about the parts you find difficult.",
    sections: [
      {
        id: "why-islam",
        title: "Why Muslims believe",
        points: [
          { title: "One Creator", text: "The world, human experience and reason invite reflection on the source of existence." },
          { title: "One message", text: "The prophets called people to worship God and live with accountability." },
          { title: "The Quran", text: "Muslims see its message, literary character, transmission and historical setting as reasons to accept it as revelation." },
          { title: "A way of life", text: "Islam connects belief to worship, responsibility, compassion and the choices of everyday life." },
        ],
        evidence: [{ title: "Abraham's faith", reference: quran("3:67"), meaning: "The Quran describes Abraham as devoted to God alone, neither assigning him to a later religious community nor associating him with polytheism." }],
      },
      {
        id: "questions",
        title: "Questions worth asking",
        questions: [
          { question: "Does Islam encourage violence?", answer: "The Quran prohibits aggression (2:190) and distinguishes murder from lawful justice (5:32). Islamic teachings on war have a substantial legal and ethical tradition. Neither a violent act committed by a Muslim nor a single isolated verse captures that tradition." },
          { question: "What does Islam say about women?", answer: "Men and women are addressed as morally responsible people with equal access to God's reward (33:35). The Quran sets out rights and duties in family and social life. Questions about their application deserve careful study and the voices of Muslim women themselves." },
          { question: "Why does suffering exist?", answer: "Islam understands this life as a test and promises ultimate justice. It does not provide a simple explanation for every tragedy. Muslims are called to relieve suffering, act justly and place their hope in God's wisdom and mercy." },
          { question: "Is faith opposed to evidence?", answer: "The Quran repeatedly asks people to examine, reflect and seek knowledge. Islamic faith involves conviction and trust, informed by reasoning and revelation." },
          { question: "Does Islam conflict with science?", answer: "Science studies the natural world. Muslims generally understand creation as worthy of inquiry and reflection (3:190–191). There are differing Muslim views on particular scientific and interpretive questions." },
          { question: "What if I am still not convinced?", answer: "You can keep reading, ask questions, and speak to Muslims without needing to make any commitment. The Quran states that there is no compulsion in religion (2:256)." },
        ],
        references: [quran("2:190"), quran("5:32"), quran("33:35"), quran("67:2"), quran("17:36"), quran("2:256")],
      },
    ],
  },
];

export const scriptureGuide: GuideStep[] = [
  {
    id: "s-why",
    title: "Why examine earlier scriptures?",
    shortTitle: "Why examine them",
    description: "Islam affirms that God gave revelation to earlier messengers. Muslims also believe that the original messages and the surviving texts are not identical in every respect.",
    sections: [{
      id: "shared-revelation",
      title: "A shared prophetic tradition",
      intro: "The Quran says earlier scriptures contain indications of a later messenger. Muslim readers have studied biblical passages in that light for centuries.",
      evidence: [
        { title: "The earlier scriptures", reference: quran("7:157"), meaning: "The Quran describes the people who follow the messenger whom they find described in the Torah and Gospel." },
        { title: "Jesus and a coming messenger", reference: quran("61:6"), meaning: "The Quran recounts Jesus announcing a messenger who would come after him, named Ahmad." },
      ],
      questions: [{ question: "Why consult a text if Muslims believe it has been altered?", answer: "Muslims understand that earlier revelation contained truth, and that surviving texts may still preserve elements of it. Comparisons should be read in context and acknowledge the interpretations of the communities that preserve those scriptures." }],
      conclusion: "Read each passage for yourself. These are Muslim interpretations of shared texts, and Jewish and Christian readers often understand them differently.",
    }],
  },
  {
    id: "s-abraham",
    title: "Abraham and the promise to Ishmael",
    shortTitle: "Abraham and Ishmael",
    description: "Abraham is central to Judaism, Christianity and Islam. Looking at the accounts of his family helps explain why Muslims connect the coming of Muhammad ﷺ to the line of Ishmael.",
    sections: [{
      id: "ishmael",
      title: "Abraham's two sons",
      evidence: [
        { title: "A promise to Ishmael", reference: bible("Genesis 17:20–21"), meaning: "Genesis says Ishmael will be blessed and become a great nation, while the covenant is established with Isaac." },
        { title: "The nations", reference: bible("Genesis 12:3"), meaning: "The promise to Abraham extends to the families of the earth." },
        { title: "A prayer for a messenger", reference: quran("2:127–129"), meaning: "The Quran recounts Abraham and Ishmael raising the House and asking God to send a messenger among their descendants." },
      ],
      questions: [{ question: "Doesn't Genesis locate the covenant in Isaac's line?", answer: "Yes. Muslims understand the explicit blessing of Ishmael as compatible with that covenant. The passage does not by itself name Muhammad; the argument depends on reading it together with other texts." }],
    }],
  },
  {
    id: "s-moses",
    title: "A messenger like Moses",
    shortTitle: "Like Moses",
    description: "Muslim scholars have compared the promise in Deuteronomy of a prophet like Moses with the life and mission of Muhammad ﷺ.",
    sections: [{
      id: "mosaic-prophet",
      title: "Deuteronomy 18",
      evidence: [{ title: "The promise", reference: bible("Deuteronomy 18:15–19"), meaning: "Moses describes a prophet whom God will raise up, with God's words given to that prophet to convey." }],
      points: [
        { title: "A law and a community", text: "Muslims compare the leadership, migration and revealed law in the lives of Moses and Muhammad ﷺ." },
        { title: "Their relatives", text: "Muslim interpretations connect the language of brothers or kindred with the descendants of Ishmael." },
        { title: "The words of God", text: "The Quran is understood in Islam as God's speech communicated through the messenger." },
      ],
      questions: [{ question: "Doesn't the New Testament apply this to Jesus?", answer: "Acts 3:22 reads the passage in relation to Jesus, while Jewish interpretations generally place it within the prophetic tradition of Israel. The Muslim reading emphasizes the parallels with Muhammad and understands the kinship language differently." }],
      references: [bible("Acts 3:22"), quran("53:3–4")],
    }],
  },
  {
    id: "s-advocate",
    title: "The Advocate in John's Gospel",
    shortTitle: "The Advocate",
    description: "John records Jesus promising a coming Advocate or Counselor. Some Muslim scholars have read these passages as pointing toward Muhammad ﷺ.",
    sections: [{
      id: "counselor",
      title: "The promised guide",
      evidence: [
        { title: "Another Advocate", reference: bible("John 14:16–17"), meaning: "Jesus speaks of another Advocate and describes the Spirit of truth." },
        { title: "Speaking what he hears", reference: bible("John 16:7–14"), meaning: "The passage describes a coming guide who speaks what he hears, leads toward truth and glorifies Jesus." },
      ],
      points: [
        { title: "Continuity", text: "Muslims connect the guidance of a later messenger to the Quran's account of Jesus announcing Ahmad." },
        { title: "Revelation", text: "The description of speaking what is heard is compared with the Quran's account of revealed speech." },
        { title: "Honoring Jesus", text: "The Quran affirms Jesus's prophetic mission, his miraculous birth and Mary's honor." },
      ],
      questions: [{ question: "Isn't John referring to the Holy Spirit?", answer: "That is the established Christian interpretation, supported by John's language about the Spirit and the New Testament account of Pentecost. The Muslim comparison is a different reading and should be assessed with the full context in mind." }],
      references: [quran("61:6"), bible("Acts 2")],
    }],
  },
  {
    id: "s-isaiah",
    title: "Two passages in Isaiah",
    shortTitle: "Isaiah",
    description: "Muslim writers sometimes compare Isaiah's imagery of a book and a servant who brings justice with features of the Prophet's life and mission.",
    sections: [{
      id: "isaiah-passages",
      title: "Reading the parallels",
      evidence: [
        { title: "The book", reference: bible("Isaiah 29:11–12"), meaning: "Isaiah uses the image of a sealed book that cannot be read by either a learned or an unlearned recipient.", note: "Some Muslims connect this imagery with the first revelation to Muhammad ﷺ, who was asked to recite." },
        { title: "The servant", reference: bible("Isaiah 42:1–11"), meaning: "The passage describes God's servant bringing justice and calls the wilderness, including Kedar, to praise God.", note: "The connection to Arabian descendants of Ishmael is part of the Muslim reading." },
      ],
      questions: [{ question: "How are these passages usually understood?", answer: "Isaiah 29 concerns Jerusalem in its literary context. Christians connect Isaiah 42 with Jesus through Matthew 12, while Jewish readings often identify the servant with Israel. Parallels with Islam are interpretive arguments, not explicit names in the text." }],
      references: [bible("Matthew 12:17–21"), quran("96:1–5")],
    }],
  },
  {
    id: "s-study",
    title: "Further study",
    shortTitle: "Further study",
    description: "Some comparisons are stronger than others. Where a claim depends on a disputed translation, language or dating, it is worth acknowledging that uncertainty.",
    sections: [{
      id: "other-traditions",
      title: "What requires more care?",
      points: [
        { title: "Song of Songs", text: "The Hebrew expression in 5:16 has been compared to the Arabic name Muhammad. In context it describes the beloved's desirability. A resemblance in sounds is insufficient to establish a prophecy." },
        { title: "Other religious traditions", text: "Some writers find possible parallels in Hindu or other scriptures. These claims require reliable translations, historical context and attention to how the traditions themselves interpret their texts." },
      ],
      references: [bible("Song of Songs 5:16"), quran("14:4")],
      conclusion: "Respecting the evidence means distinguishing clear textual statements, reasonable parallels and speculative claims.",
    }],
  },
  {
    id: "s-summary",
    title: "Putting the comparisons together",
    shortTitle: "Summary",
    description: "The earlier-scripture module is an invitation to read the texts closely and consider Muslim interpretations alongside the other readings.",
    sections: [{
      id: "scripture-summary",
      title: "What the comparisons explore",
      points: [
        { title: "Abraham's family", text: "The promises concerning Abraham, Isaac and Ishmael." },
        { title: "Prophethood", text: "The language in Deuteronomy describing a prophet like Moses." },
        { title: "Continued guidance", text: "Jesus's promised Advocate as discussed in the Gospel of John." },
        { title: "The servant and the book", text: "The parallels some Muslim readers identify in Isaiah." },
      ],
      references: [bible("Genesis 17:20–21"), bible("Deuteronomy 18:15–19"), bible("John 16:7–14"), bible("Isaiah 42:1–11"), quran("7:157")],
      conclusion: "These comparisons can contribute to a wider discussion of Islam, but the central questions remain the oneness of God, revelation and Muhammad's ﷺ prophethood.",
    }],
  },
];

export const guideTracks = [
  { id: "core", label: "The case for Islam", steps: coreGuide },
  { id: "scripture", label: "Earlier scriptures", steps: scriptureGuide },
] as const;
