
/* =========================================
   XIDATA SONINKÉ VOICE
   DICTIONNAIRE DE PRONONCIATION V5
========================================= */

"use strict";

const SoninkeDictionary = (() => {

  const words = Object.create(null);
  const entries = Object.create(null);

  // Prononciations validées
  const validatedWords = {
    "laxami": "larami"
  };

  // Fiches grammaticales sans prononciation audio
  
const grammaticalEntries = {
  "A.1": {
    type: "Verbe d'état",
    function: "Suffixe attributif",
    english: "Attributive suffix",
    pronunciation: null,
    examples: [
      "A gillo.",
      "A nan gilla."
    ]
  },

  "A.2": {
    type: "Nom",
    function: "Suffixe nominal de singulier",
    english: "Singular nominal suffix",
    pronunciation: null,
    examples: []
  },

  "takkiye": {
    type: "Nom",
    function: "Serment",
    english: "Oath",
    pronunciation: null,
    examples: []
  },

  "A.3": {
    type: "Pronom",
    functions: [
      "Pronom personnel de la troisième personne du singulier : il, elle",
      "Pronom possessif : son, sa, ses",
      "Pronom complément cataphorique et pronom impersonnel"
    ],
    english: "Third person singular pronoun; possessive and impersonal pronoun",
    pronunciation: null,
    examples: [
      {
        soninke: "A daga.",
        french: "Il/elle est parti(e).",
        english: "He/she/it left."
      },
      {
        soninke: "A da a kini a yi.",
        french: "Il le lui a donné.",
        english: "He gave it to him."
      },
      {
        soninke: "N ɲi à mulla nan daga deben ŋa.",
        french: "J'avais voulu aller en ville.",
        english: "I wanted to go to town."
      },
      {
        soninke: "A da a ɲi, n yige.",
        french: "Il s'est trouvé que j'ai mangé.",
        english: "It so happened that I ate."
      }
      
    ]
  },
    "a me wa a di": {
    type: "Adverbe",
    function: "Forme idiomatique : à peu près, peut-être",
    english: "Perhaps (idiomatic)",
    pronunciation: null,
    examples: [
      {
        soninke: "A me w’a di Muusa wa riini lenki.",
        french: "Il se peut que Moussa vienne aujourd’hui.",
        english: "Perhaps Moussa will come today."
      }
    ]
},

    "-aade": {
    type: "Nom",
    function: "Suffixe dérivationnel indiquant l'instrument employé dans une action",
    english: "Instrumental derivational suffix",
    pronunciation: null,
    examples: [
      {
        soninke: "biyaade",
        french: "Fer à marquer",
        english: "Branding iron"
      },
      {
        soninke: "boyaade",
        french: "Drap, couvre-lit",
        english: "Bedspread"
      },
      {
        soninke: "geresaade",
        french: "Ancre",
        english: "Anchor"
      },
      {
        soninke: "naxaadusitaade",
        french: "Ceinture",
        english: "Belt"
      },
      {
        soninke: "sigaade",
        french: "Marque de ponctuation",
        english: "Punctuation mark"
      },
      {
        soninke: "xurubaade",
        french: "Spatule",
        english: "Large spoon"
      }
    ]
},

  "-aana": {
  type: "Nom",
  function: "Suffixe de nominalisation agentive",
  english: "Nominalizing agentival suffix",
  pronunciation: null,
  examples: [
    {
      soninke: "soxo -aana → soxaana",
      french: "cultiver → cultivateur",
      english: "cultivate → cultivator"
    }
  ]
},
  "arayindaana": {
  type: "Nom",
  function: "Conseiller",
  english: "Counselor",
  pronunciation: null,
  examples: [
    {
      soninke: "Arayindaana sirun wa o jamaanen yinmanken maxa.",
      french: "Notre président de la république a des bons conseillers.",
      english: "Our president has good counselors."
    }
  ]
},

"baarindaana": {
  type: "Nom",
  function: "Libérateur",
  english: "Liberator, redeemer",
  pronunciation: null
},

"baasundaana": {
  type: "Nom",
  function: "Celui qui offre un plat à un hôte",
  english: "Person responsible for honoring a guest with a special meal",
  pronunciation: null
},

"bexebexundaana": {
  type: "Nom",
  function: "Opposant, personne menaçante",
  english: "Opponent, menacing person",
  pronunciation: null
},

"boxotindaana": {
  type: "Nom",
  function: "Enleveur",
  english: "Remover, puller",
  pronunciation: null
},

"bundanwuttaana": {
  type: "Nom",
  function: "Guerrier, soldat",
  english: "Warrior, soldier",
  pronunciation: null
},

"consonlindaana": {
  type: "Nom",
  function: "Espion",
  english: "Spy",
  pronunciation: null
},

"faasandaana": {
  type: "Nom",
  function: "Celui qui défend quelqu'un",
  english: "Defender, protector, one who defends or protects another",
  pronunciation: null,
  examples: [
    {
      soninke: "Faasandaanon gabon wa leminun maxa.",
      french: "Les enfants ont beaucoup de défenseurs.",
      english: "The children have lots of protectors."
    }
  ]
},

"fatamosaana": {
  type: "Nom",
  function: "Cordonnier",
  english: "Leather worker",
  pronunciation: null
},

"fayaana": {
  type: "Nom",
  function: "Voleur",
  english: "Thief",
  pronunciation: null
},

  "gaayindaana": {
  type: "Nom",
  function: "Celui qui puise",
  english: "One who draws water",
  pronunciation: null,
  examples: [
    {
      soninke: "N ga dangini, n da gaayindaano sikki ŋari geden xannen ŋa.",
      french: "Quand je passais, j'ai vu trois personnes au bord du puits qui puisaient.",
      english: "As I was passing I saw three people drawing water at the edge of the well."
    }
  ]
},

"gajanŋaana": {
  type: "Nom",
  function: "Combattant, guerrier",
  english: "Warrior, fighter",
  pronunciation: null,
  examples: [
    {
      soninke: "Tonŋun ga na koni gajanŋaanon do me naxa, gajanŋen wa ɲemene.",
      french: "Quand la vérité sera dite entre les querelleurs, la querelle finira.",
      english: "When the truth is pronounced between fighters, the conflict ceases."
    }
  ]
},

"gansindaana": {
  type: "Nom",
  function: "Annonceur, héraut au mariage ou à un baptême",
  english: "Announcer, herald at a marriage or naming ceremony",
  pronunciation: null
},

"gemundindaana": {
  type: "Nom",
  function: "Réconciliateur, médiateur",
  english: "Mediator",
  pronunciation: null,
  examples: [
    {
      soninke: "Debe yogo wa no, a soron ga bara gemundindaano yogonu danŋa.",
      french: "Il y a un village dont les habitants n'ont pas accepté la médiation de certains réconciliateurs.",
      english: "There is a certain village whose inhabitants refused to receive the mediators."
    }
  ]
},

"genmaano": {
  type: "Nom",
  function: "Cortège nuptial",
  english: "Marriage procession",
  pronunciation: null
},

"gondangoora": {
  type: "Nom",
  function: "Petit enfant",
  english: "Little child, toddler",
  pronunciation: null,
  examples: [
    {
      soninke: "Gondangoora ra nta waqa gondamen ŋa.",
      french: "Le petit enfant ne peut pas enjamber le pilon.",
      english: "The toddler can't step over the pestle."
    }
  ]
},

"gorindaana": {
  type: "Nom",
  function: "Pêcheur à la ligne",
  english: "Fisherman using a pole",
  pronunciation: null
},

"gurujandaana": {
  type: "Nom",
  function: "Destructeur, celui qui défait",
  english: "Destroyer, destructor, disrupter",
  pronunciation: null,
  examples: [
    {
      soninke: "O nan maxa ɲa gurujandaano yi kapun noxon ŋa !",
      french: "Ne soyons pas des désunisseurs au sein des communautés !",
      english: "We should not be disruptive in our communities."
    }
  ]
},

"hiijaana": {
  type: "Nom",
  function: "Pèlerin",
  english: "Pilgrim",
  pronunciation: null
},

"jeenaana": {
  type: "Nom",
  function: "Prostitué",
  english: "Prostitute",
  pronunciation: null
},

  "jogondaana": {
  type: "Nom",
  function: "Décorateur",
  english: "Decorator",
  pronunciation: null
},

"karindaana": {
  type: "Nom",
  function: "Tueur, assassin",
  english: "Killer",
  pronunciation: null
},

"kiitaana": {
  type: "Nom",
  function: "Juge",
  english: "Judge",
  pronunciation: null
},

"korotindaana": {
  type: "Nom",
  function: "Féticheur",
  english: "Fetishist",
  pronunciation: null
},

"kuyindaana": {
  type: "Nom",
  function: "Celui qui fait des cadeaux",
  english: "Gift-giver",
  pronunciation: null,
  examples: [
    {
      soninke: "Jaarun na i kuyindaanon ya mulla.",
      french: "Les griots adorent ceux qui leur font des cadeaux.",
      english: "Traditional singers like gift-givers."
    }
  ]
},

"legaana": {
  type: "Nom",
  function: "Danseur, danseuse",
  english: "Dancer",
  pronunciation: null,
  examples: []
},

"neegaana": {
  type: "Nom",
  function: "Ce qui respire",
  english: "That which breathes",
  pronunciation: null
},

"regaana": {
  type: "Nom",
  function: "Danseur, danseuse",
  english: "Dancer",
  pronunciation: null
},

"sadaxakiɲandaana": {
  type: "Nom",
  function: "Prêtre",
  english: "Priest",
  pronunciation: null
},

"sadaxindaana": {
  type: "Nom",
  function: "Sacrificateur",
  english: "Sacrificer",
  pronunciation: null
},

  "safandaana": {
  type: "Nom",
  function: "Écrivain",
  english: "Writer",
  pronunciation: null
},

"tangandaana": {
  type: "Nom",
  function: "Protecteur, gardien",
  english: "Protector, guardian",
  pronunciation: null
},

"tuwaana": {
  type: "Nom",
  function: "Savant",
  english: "Scholar, knowledgeable person",
  pronunciation: null
},

"wurundaana": {
  type: "Nom",
  function: "Conducteur, chauffeur ; fileuse",
  english: "Conductor, driver, chauffeur; spinner",
  pronunciation: null
},

"xaɲaana": {
  type: "Nom",
  function: "Chasseur",
  english: "Hunter",
  pronunciation: null
},

"xaranŋundaana": {
  type: "Nom",
  function: "Maître, enseignant, professeur",
  english: "Teacher, professor",
  pronunciation: null
},

    "-aaxu": {
    type: "Nom / Verbe",
    function: "1. Suffixe nominal abstrait ; 2. VERBER",
    english: "1. Abstract nominal suffix; 2. VERB",
    pronunciation: null,
    examples: [
      {
        soninke: "kome + aaxu → komaaxu",
        french: "esclave + ABST → esclavage",
        english: "slave + ABST → slavery"
      },
      {
        soninke: "xana + aaxu → xanaaxu",
        french: "ami + ABST → amitié",
        english: "friend + ABST → friendship"
      }
    ]
  },

    "alisilaamaaxu": {
    type: "Nom",
    function: "Islam",
    english: "Islam",
    pronunciation: null,
    examples: [
      {
        soninke: "Alisilaamen gabe ma alisilaamaaxun faamu.",
        french: "Beaucoup de musulmans n'ont pas compris l'islam.",
        english: "Many Muslims do not understand Islam."
      }
    ]
  },

  "darontaaxu": {
    type: "Nom",
    function: "Honneur, dignité, fierté, humilité, respect",
    english: "Honor, respect, dignity, pride, humility",
    pronunciation: null,
    examples: [
      {
        soninke: "An ga na mukke bisimilla na a liŋun ɲa a danŋa, an da dorontaaxu ɲa a da.",
        french: "Si tu accueilles un étranger en lui faisant sa volonté, tu lui as rendu honneur.",
        english: "If you welcome a visitor and please him, you have respected him."
      }
    ]
  },

  "dorontaaxu": {
    type: "Nom",
    function: "Respect",
    english: "Respect",
    pronunciation: null,
    examples: []
  },

  "dudoxotontaaxu": {
    type: "Nom",
    function: "Courage",
    english: "Courage, effort",
    pronunciation: null,
    examples: [
      {
        soninke: "Tuwaaxun ra nta kitene dudoxotontaaxu falle.",
        french: "La connaissance ne s'acquière pas sans le courage.",
        english: "Knowledge is not obtained without effort."
      }
    ]
  },

  "dukoyintaaxu": {
    type: "Nom",
    function: "Action de se vanter",
    english: "Boasting, bragging",
    pronunciation: null,
    examples: [
      {
        soninke: "Fo be seye ga nta an da an ga na a ɲa ti dukoyintaaxu yi, yaagun ya na a falle.",
        french: "Si tu fais par vantardise ce dont tu n'es pas capable, tu seras dans la honte.",
        english: "That which you can't do, if you do it by means of boasting, you'll be shamed."
      }
    ]
  },

    "dullintaaxu": {
    type: "Nom",
    function: "Être affamé",
    english: "Hunger",
    pronunciation: null,
    examples: [
      {
        soninke: "Soro yogonu dullintaaxu nta i kabana nan dinko.",
        french: "L'état de famine de certaines personnes ne les empêche pas de grossir.",
        english: "Some people's hunger does not keep them from gaining weight."
      }
    ]
  },

  "dunderaaxu": {
    type: "Nom",
    function: "Orgueil",
    english: "Pride",
    pronunciation: null,
    examples: [
      {
        soninke: "Yaxaren dunderaaxun wa kabana na kiine kina.",
        french: "L'orgueil de la femme l'empêche d'avoir un mari.",
        english: "A woman's pride will keep her from getting a husband."
      }
    ]
  },

  "faabanbaanaaxu": {
    type: "Nom",
    function: "Rivalité, opposition",
    english: "Rivalry, opposition",
    pronunciation: null,
    examples: [
      {
        soninke: "Faabanbaanaaxun na yaxarun ya maxa siri diinanta yugun ŋa.",
        french: "Les femmes sont beaucoup plus enclin à la rivalité que les hommes.",
        english: "Women are more prone to rivalry than men."
      }
    ]
  },

  "fesentaaxu": {
    type: "Nom",
    function: "Paresse, oisiveté",
    english: "Laziness, idleness",
    pronunciation: null,
    examples: [
      {
        soninke: "Sere nta xawa fesentaaxun di bire su.",
        french: "On ne doit pas être sans occupation à tout moment",
        english: "People shouldn't be idle all the time"
      }
    ]
  },

  "fisirontaaxu": {
    type: "Nom",
    function: "Bonnes œuvres",
    english: "Good deeds",
    pronunciation: null,
    examples: []
  },

    "fonnanqaaxu": {
    type: "Nom",
    function: "Jeunesse",
    english: "Youth",
    pronunciation: null,
    examples: [
      {
        soninke: "Hari na o ku naabure o fonnanqaaxu di !",
        french: "puissions-nous recevoir la fortune durant notre jeunesse !",
        english: "May we receive wealth in our youth!"
      }
    ]
  },

  "genmenbalaaxu": {
    type: "Nom",
    function: "Mésentente",
    english: "Misunderstanding, misapprehension",
    pronunciation: null,
    examples: [
      {
        soninke: "Teyinnun genmenbalaaxun wa fo toorono i renmun ŋa.",
        french: "La mésentente entre les coépouses a des inconvénients sur l'avenir de leurs enfants.",
        english: "Misunderstanding between co-wives makes life difficult (ruins things) for their children."
      }
    ]
  },

  "janbantaaxu": {
    type: "Nom",
    function: "Traîtrise",
    english: "Treasonous, cheating",
    pronunciation: null,
    examples: [
      {
        soninke: "An ga na fo buren gaaga fo siren ŋa, ken ni janbantaaxun ya yi.",
        french: "Si tu vends une mauvaise chose à la place d'une bonne chose, c'est une traîtrise.",
        english: "If you sell something bad as if it were a good thing, that is cheating."
      }
    ]
  },

  "jinnamancaaxu": {
    type: "Nom",
    function: "Magie",
    english: "Magic",
    pronunciation: null,
    examples: []
  },

  "jonŋaaxu": {
    type: "Nom",
    function: "Bravoure",
    english: "Bravura, hard-workingness",
    pronunciation: null,
    examples: [
      {
        soninke: "He ! A jonŋaaxun ma jope yirigi, hari yeru a da tanpille do bootonu karagi yille kita.",
        french: "Eh ! Sa bravoure n'a pas débuté cette année, même l'année dernière, il a eu jusqu'à 25 sacs de mil.",
        english: "Ee! His hard-workingness has not begun this year, even last year he harvested 25 sacks of millet."
      }
    ]
  },

    "karankarajaaxaaxu": {
    type: "Verbe transitif",
    function: "Faire perdre les enfants à un bas âge",
    english: "Cause one's children to die at a young age",
    pronunciation: null,
    examples: []
  },

  "maaremaaxu": {
    type: "Nom",
    function: "Relation entre les frères, relation entre les ethnies",
    english: "The relation that exists between family members, between members of the same ethnic group, between ethnic groups",
    pronunciation: null,
    examples: []
  },

  "nuxuntaaxu": {
    type: "Nom",
    function: "Grossesse",
    english: "Pregnancy",
    pronunciation: null,
    examples: []
  },

  "ɲengentaaxu": {
    type: "Nom",
    function: "1. Le fait d'être penché, d'être incliné ; 2. L'injustice",
    english: "1. The fact of leaning, the fact of bending; 2. Injustice",
    pronunciation: null,
    examples: [
      {
        soninke: "Ɲengentaaxu nta liŋi Alla da an yaxarun filli do me naxa.",
        french: "Dieu n'aime pas l'injustice entre tes deux femmes.",
        english: "God does not approve of injustice between your two wives."
      }
    ]
  },

  "samuntaaxu": {
    type: "Nom",
    function: "Ignorance",
    english: "Ignorance",
    pronunciation: null,
    examples: []
  },

    "sefenlenmaaxu": {
    type: "Verbe transitif",
    function: "Parler, bavarder",
    english: "Talk, discuss",
    pronunciation: null,
    examples: [
      {
        soninke: "N da a sefellenmaaxu.",
        french: "J'ai parlé avec lui.",
        english: "I talked with him."
      }
    ]
  },

  "safanlenmaaxu": {
    type: "Nom",
    function: "Discussion",
    english: "Discussion",
    pronunciation: null,
    examples: []
  },

  "tuwaaxu": {
    type: "Nom",
    function: "La connaissance, le savoir",
    english: "Knowledge, understanding",
    pronunciation: null,
    examples: []
  },

  "xirisaaxu": {
    type: "Nom / Verbe intransitif",
    function: "1. Vieillesse ; 2. Vieillir (personne)",
    english: "1. Old age; 2. To age (person)",
    pronunciation: null,
    examples: [
      {
        soninke: "Sere be ga tannaxate siine yi, a ma xirisaaxu.",
        french: "Celui qui a 40 ans n'a pas vieilli.",
        english: "A person of 40 years has not aged."
      }
    ]
  },

  "xonnoxotaaxu": {
    type: "Verbe intransitif",
    function: "Être dur avec, être sévère avec",
    english: "To be severe with, to be hard on",
    pronunciation: null,
    examples: []
  },

    "yugaaxu": {
    type: "Nom",
    function: "Virilité",
    english: "Virility",
    pronunciation: null,
    examples: []
  },

    "aaye": {
    type: "Nom",
    function: "1. Verset du Coran ; 2. Eau bénite",
    english: "1. Qur'anic verse; 2. Blessed water",
    pronunciation: null,
    examples: [
      {
        soninke: "Soora yogonu aayen gaben ni.",
        french: "Certains chapitres contiennent beaucoup de versets.",
        english: "Certain chapters contain lots of verses."
      }
    ]
  },

    "aayi": {
    type: "Nom",
    function: "Non",
    english: "No",
    pronunciation: null,
    examples: []
  },

  "ayi": {
    type: "Adverbe",
    function: "Non",
    english: "No",
    pronunciation: null,
    examples: []
  },

    "abada": {
    type: "Adverbe / Nom",
    function: "1. Jamais ; 2. Toujours",
    english: "1. Never; 2. Always, forever",
    pronunciation: null,
    examples: []
  },

    "abadajamu": {
    type: "Interjection",
    function: "Adieu",
    english: "Goodbye",
    pronunciation: null,
    examples: []
  },

    "Abaraani": {
    type: "Nom",
    function: "Hébreu",
    english: "Hebrew",
    pronunciation: null,
    examples: []
  },

    "acaare": {
    type: "Nom",
    function: "Variété de poisson à écaille",
    english: "River fish with scales, 50cm",
    pronunciation: null,
    examples: []
  },

  "Adeni": {
  type: "Nom propre",
  function: "Éden",
  english: "Eden",
  pronunciation: null,
  examples: []
},

  "aken": {
  type: "Pronom",
  function: "Pronom emphatique de la 3e personne du singulier",
  english: "3rd person singular emphatic pronoun",
  pronunciation: null,
  examples: []
},

  "alahaaji": {
  type: "Nom",
  function: "Pèlerin qui a fait le Hadj",
  english: "Pilgrim who has made the Hajj",
  pronunciation: null,
  examples: [
    {
      soninke: "Sere be ga na hiiji Makka ya ni alahaajin ŋa.",
      french: "Celui qui fait le hadj à la Mecque est appelé El hadj.",
      english: "A person who makes the pilgrimage to Mecca is called \"allahaaji\"."
    }
  ]
},

  "Tunkakoota": {
  type: "Nom",
  function: "Dimanche",
  english: "Sunday",
  pronunciation: null,
  examples: []
},

  "Xaɲekoota": {
  type: "Nom",
  function: "Jeudi",
  english: "Thursday",
  pronunciation: null,
  examples: []
},

  "alifaatiya": {
  type: "Nom",
  function: "Première sourate du Coran",
  english: "First chapter of the Qur'an",
  pronunciation: null,
  examples: []
},

  "alihaala": {
  type: "Nom",
  function: "Situation",
  english: "Situation, condition",
  pronunciation: null,
  examples: [
    {
      soninke: "Kanmen alihaalan xoten ni.",
      french: "La situation de la pluie est difficile.",
      english: "The rain situation is bad."
    },
    {
      soninke: "N alihaalan ma ɲa saasa.",
      french: "Ma situation n'est pas bonne en ce moment.",
      english: "My situation is not good right now."
    },
    {
      soninke: "An yinme da in alihaalan wori.",
      french: "Toi-même, tu as vu ma situation.",
      english: "You yourself know my situation."
    },
    {
      soninke: "Ibirahiima, sokken do yillen wa in ten di. An xa ten na kan alihaala di saasa?",
      french: "Abraham, il y a de l'herbe dans mon champ, mais aussi du mil. Quelle est la situation dans ton champ ?",
      english: "Abraham, there are weeds in my field, but also millet. How is it in your field?"
    }
  ]
},

  "Harinaakoota": {
  type: "Nom",
  function: "Vendredi",
  english: "Friday",
  pronunciation: null,
  examples: []
},
"Arnakoota": {
  type: "Nom",
  function: "Vendredi",
  english: "Friday",
  pronunciation: null,
  examples: []
},
"Arakoota": {
  type: "Nom",
  function: "Vendredi",
  english: "Friday",
  pronunciation: null,
  examples: []
},

  "alikaaba": {
  type: "Nom",
  function: "La Kaaba",
  english: "Kaaba",
  pronunciation: null,
  examples: []
},

  "alikaama": {
  type: "Nom",
  function: "Blé",
  english: "Wheat",
  pronunciation: null,
  examples: []
},

  "alimaami": {
  type: "Nom",
  function: "Imam",
  english: "Imam",
  pronunciation: null,
  examples: []
},

  "alikeebu": {
  type: "Nom",
  function: "Étrier",
  english: "Stirrup",
  pronunciation: null,
  examples: [
    {
      soninke: "Alikeebu nta ɲogonxirixen ŋa.",
      french: "La selle de chameau n'a pas d'étrier.",
      english: "A camel saddle has no stirrup."
    },
    {
      soninke: "N neega ni tagen ya yi, a ra wa alikeebun dabarini ti jaxawallen ŋa.",
      french: "Mon oncle est un forgeron, il sait faire l'étrier avec du cuivre jaune.",
      english: "My uncle is a blacksmith, he knows how to make a stirrup from copper."
    }
  ]
},

  "alimankende": {
  type: "Nom",
  function: "Empan (20 à 25 cm)",
  english: "Span of 20 to 25 cm",
  pronunciation: null,
  examples: []
},

  "Alimasiiwu": {
  type: "Nom propre",
  function: "Messie",
  english: "Messiah",
  pronunciation: null,
  examples: []
},

  "alimeti": {
  type: "Nom",
  function: "Allumette",
  english: "Match",
  pronunciation: null,
  examples: []
},

  "alisilaami": {
  type: "Nom",
  function: "Musulman(e)",
  english: "Muslim",
  pronunciation: null,
  examples: []
},

  "alixiyaama": {
  type: "Nom",
  function: "Jour du jugement",
  english: "Judgment day",
  pronunciation: null,
  examples: [
    {
      soninke: "Haqen su nta alixiyaama dukku, yogonu wa tugene duna di yere.",
      french: "Ce ne sont pas tous les crimes qui attendent le jour du jugement, certains se paient dans ce monde ici-bas.",
      english: "Not all crimes await judgment day: some are recompensed in this life."
    }
  ]
},

  "xiyama": {
  type: "Nom",
  function: "Jour du jugement",
  english: "Judgment day",
  pronunciation: null,
  examples: []
},
"laxara": {
  type: "Nom",
  function: "Jour du jugement",
  english: "Judgment day",
  pronunciation: null,
  examples: []
},

  "alixuraane": {
  type: "Nom",
  function: "Coran",
  english: "Qur'an",
  pronunciation: null,
  examples: [
    {
      soninke: "N wa soro tu alixuraane tanganten ga i yinmen di.",
      french: "Je connais des gens qui savent réciter le Coran.",
      english: "I know people who have memorized the Qur'an."
    }
  ]
},

  "xuraane": {
  type: "Nom propre",
  function: "Coran",
  english: "Qur'an",
  pronunciation: null,
  examples: []
},

  "aliyatiime2": {
  type: "Nom",
  function: "Orphelin",
  english: "Orphan",
  pronunciation: null,
  examples: [
    {
      soninke: "O na aliyatiimun deema na i xunbane sirondi.",
      french: "Aidons les orphelins à préparer leur avenir.",
      english: "Let us help the orphans to prepare for the future."
    }
  ]
},

  "yatiime": {
  type: "Nom",
  function: "Orphelin",
  english: "Orphan",
  pronunciation: null,
  examples: []
},

  "aliyatiime1": {
  type: "Nom",
  function: "Orphelin",
  english: "Orphan",
  pronunciation: null,
  examples: []
},

  "haatime": {
  type: "Nom",
  function: "",
  english: "",
  pronunciation: null,
  examples: []
},

  "yaatime": {
  type: "Nom",
  function: "",
  english: "",
  pronunciation: null,
  examples: []
},

  "Alla": {
  type: "Nom propre",
  function: "Dieu",
  english: "God",
  pronunciation: null,
  examples: [
    {
      soninke: "Alla nta bone koyi o ya!",
      french: "Que Dieu ne nous montre pas de malheur.",
      english: "May God not show us evil."
    }
  ]
},

  "allanbatika": {
  type: "Nom",
  function: "Tabernacle, tente de la rencontre",
  english: "Tabernacle",
  pronunciation: null,
  examples: []
},

"allanbatte2": {
  type: "Nom",
  function: "Adoration de Dieu",
  english: "Adoration of God",
  pronunciation: null,
  examples: []
},

"allankanne": {
  type: "Nom",
  function: "Obéissance aux commandements divins",
  english: "Obedience to divine commandments",
  pronunciation: null,
  examples: []
},

"allankille": {
  type: "Nom",
  function: "Voie de la justice divine",
  english: "Path of God",
  pronunciation: null,
  examples: []
},

"allankuye1": {
  type: "Nom",
  function: "Don de Dieu",
  english: "Gift from God",
  pronunciation: null,
  examples: []
},

"allankuye2": {
  type: "Nom",
  function: "Femme donnée en mariage pour des raisons d'ordre religieux",
  english: "Woman given in marriage for religious reasons",
  pronunciation: null,
  examples: []
},

"allanxaranka": {
  type: "Nom",
  function: "Synagogue",
  english: "Synagogue",
  pronunciation: null,
  examples: []
},

"allanxonne1": {
  type: "Nom",
  function: "Mécréant",
  english: "Unbeliever",
  pronunciation: null,
  examples: []
},

"allarageye": {
  type: "Nom",
  function: "Résignation",
  english: "Resignation",
  pronunciation: null,
  examples: []
},

  "allanɲaage": {
  type: "Verbe intransitif",
  function: "Louer Dieu",
  english: "Worship God",
  pronunciation: null,
  examples: []
},

  "allanbattaana": {
  type: "Nom",
  function: "Quelqu'un qui obéit à Dieu",
  english: "Someone who obeys God",
  pronunciation: null,
  examples: []
},

  "allanbatte1": {
  type: "Nom",
  function: "Fait divin",
  english: "Divine truth",
  pronunciation: null,
  examples: []
},

  "allankannaana": {
  type: "Nom",
  function: "Un craignant Dieu, une personne respectueuse de Dieu",
  english: "One who respects and fears God",
  pronunciation: null,
  examples: []
},

  "allankiite": {
  type: "Nom",
  function: "Jugement divin",
  english: "Divine judgment",
  pronunciation: null,
  examples: []
},

  "allankutaana": {
  type: "Nom",
  function: "Quelqu'un qui désobéit à Dieu",
  english: "Someone who disobeys God",
  pronunciation: null,
  examples: []
},

  "allankute": {
  type: "Verbe intransitif",
  function: "Désobéir à Dieu",
  english: "Disobey God",
  pronunciation: null,
  examples: []
},

  "allanɲaageye": {
  type: "Nom",
  function: "Maraboutage, prière",
  english: "Prayer",
  pronunciation: null,
  examples: []
},

  "allanxonne2": {
  type: "Nom",
  function: "Impoli, désobéissant, ennemi de Dieu",
  english: "Impolite, disobedient, enemy of God",
  pronunciation: null,
  examples: [
    {
      soninke: "Ke maxanbaane ni allanxonnen ya yi.",
      french: "Ce jeune homme est désobéissant à Dieu.",
      english: "This young man is disobedient to God."
    }
  ]
},

  "allaragekome": {
  type: "Nom",
  function: "Personne résignée",
  english: "Person resigned to God",
  pronunciation: null,
  examples: []
},

  "alluxuune": {
  type: "Nom",
  function: "Poisson avec la queue en pointe, il atteint 1,50 m",
  english: "Aba aba, river fish with a long pointed tail, can reach 1.5 m",
  pronunciation: null,
  examples: []
},

  "Amoorinu": {
  type: "Nom Propre",
  function: "Amorites",
  english: "Amorites",
  pronunciation: null,
  examples: []
},

  "an": {
  type: "Pronom",
  function: "1. Tu, toi : pronom personnel de la deuxième personne du singulier aux cas sujet, objet et circonstant ; 2. Ta, ton, tes : pronom possessif de la deuxième personne du singulier",
  english: "1. You: second person singular personal pronoun, same form for subject, object and oblique relations; 2. Your: second person possessive pronoun",
  pronunciation: null,
  examples: []
},

  "anbare": {
  type: "Nom",
  function: "Bdellium",
  english: "Amber",
  pronunciation: null,
  examples: []
},

  "anjarayiilu": {
  type: "Nom",
  function: "L'ange Gabriel",
  english: "Gabriel, the angel",
  pronunciation: null,
  examples: []
},

  "jibriilu": {
  type: "Nom",
  function: "L'ange Gabriel",
  english: "Gabriel, the angel",
  pronunciation: null,
  examples: []
},

  "anjobe": {
  type: "Nom",
  function: "Poisson-chien, dents pointues, le haut de la queue est noir, le bas est jaune, 75 cm",
  english: "Dogfish: sharp teeth, upper tail fin is black, lower is yellow, 75 cm",
  pronunciation: null,
  examples: []
},

  "anke": {
  type: "Pronom emphatique",
  function: "Toi",
  english: "You",
  pronunciation: null,
  examples: []
},

  "anken": {
  type: "Pronom emphatique",
  function: "2e personne du singulier emphatique (2sgEMP)",
  english: "2nd person singular emphatic pronoun (2sgEMP)",
  pronunciation: null,
  examples: []
},

  "anmiina": {
  type: "Interjection",
  function: "Amen, « oui, ainsi soit-il »",
  english: "Amen, so be it",
  pronunciation: null,
  examples: []
},

  "annabi": {
  type: "Nom",
  function: "Prophète",
  english: "Prophet",
  pronunciation: null,
  examples: [
    {
      soninke: "Annabi Muusa do Alla ɲi sefene.",
      french: "Le prophète Moïse conversait avec Dieu.",
      english: "The prophet Moses spoke with God."
    }
  ]
},

  "annabinyaqe": {
  type: "Nom",
  function: "Troisième mois lunaire, ascension du prophète",
  english: "Third lunar month, ascension of the prophet",
  pronunciation: null,
  examples: []
},

  "annabinyaqexoxone": {
  type: "Nom",
  function: "Quatrième mois lunaire",
  english: "Fourth lunar month",
  pronunciation: null,
  examples: []
},

  "annabinyinme": {
  type: "Nom",
  function: "Prophète",
  english: "Prophet",
  pronunciation: null,
  examples: [
    {
      soninke: "Muusa do Mahamadu ni annibinyinmun ya yi.",
      french: "Moussa et Mahamadou sont des prophètes.",
      english: "Moses and Mahamadou are prophets."
    }
  ]
},

  "anniya": {
  type: "Verbe transitif",
  function: "Souhaiter",
  english: "Desire, wish",
  pronunciation: null,
  examples: []
},

  "anniye": {
  type: "Nom",
  function: "Désir",
  english: "Plan, desire",
  pronunciation: null,
  examples: []
},

  "hanniye": {
  type: "Nom",
  function: "Souhait, vœu, intention, volonté, plan",
  english: "Wish, desire, intention, plan",
  pronunciation: null,
  examples: [
    {
      soninke: "N ŋanniyen ni ya nan daga bogu in saaranon ŋa o kaara xaso mukke.",
      french: "Mon intention est d'aller rendre visite à mes parents chez nous le mois prochain.",
      english: "My plan is to go visit my parents in our village next month."
    },
    {
      soninke: "Mohamadu hanniyen siren ni.",
      french: "Mohamadu a une bonne volonté.",
      english: "Mohamadu's intentions are good."
    },
    {
      soninke: "O anniyen ni nan daga ya Xaayi koye riye.",
      french: "Notre intention est d'aller à Kayes la semaine prochaine.",
      english: "Our intention is to go to Kayes next week."
    }
  ]
},

  "ŋanniye": {
  type: "Nom",
  function: "Plan",
  english: "Plan",
  pronunciation: null,
  examples: []
},

  "Wandikoota": {
  type: "Nom",
  function: "Mercredi",
  english: "Wednesday",
  pronunciation: null,
  examples: []
},

  "arajo": {
  type: "Nom",
  function: "Radio, poste récepteur",
  english: "Radio",
  pronunciation: null,
  examples: []
},

  "arawanga": {
  type: "Verbe transitif",
  function: "Faire le tour",
  english: "Go around",
  pronunciation: null,
  examples: [
    {
      soninke: "Axa na debe ke arawanga.",
      french: "Vous ferez le tour de la ville.",
      english: "You will go around the city."
    }
  ]
},

  "arayi": {
  type: "Verbe",
  function: "1. Verbe transitif : suggérer, conseiller, proposer ; 2. Être proposé, être conseillé, être suggéré",
  english: "1. Suggest, counsel, propose; 2. Be proposed, be counseled, be suggested",
  pronunciation: null,
  examples: [
    {
      soninke: "Kante da in arayi lenki.",
      french: "Kante m'a conseillé aujourd'hui.",
      english: "Kante counseled me today."
    }
  ]
},

  "arayinde": {
  type: "Nom",
  function: "Conseil, suggestion",
  english: "Counsel, suggestion",
  pronunciation: null,
  examples: [
    {
      soninke: "Yinmanke bure nta arayinden mulla.",
      french: "Un mauvais chef n'aime pas le conseil.",
      english: "A bad leader does not appreciate counsel."
    },
    {
      soninke: "Sere su ga nta arayinde mulla, abada a kaman na sankuyen ya di.",
      french: "Toute personne qui n'aime pas le conseil, cette personne est perpétuellement dans l'erreur.",
      english: "Anyone who does not take counsel is continually in error."
    }
  ]
},

  "ari": {
  type: "Interjection",
  function: "Expletif pour chasser ou renvoyer les ânes, ou pour les faire avancer lorsqu'ils sont attelés",
  english: "Expletive used to chase away a donkey or, when harnessed, to make it move forward",
  pronunciation: null,
  examples: []
},

  "arijanna": {
  type: "Nom",
  function: "Paradis",
  english: "Paradise",
  pronunciation: null,
  examples: [
    {
      soninke: "Alla da arijanna taga i komo sirun ya danŋa.",
      french: "Dieu a créé le paradis pour ses bons serviteurs.",
      english: "God created paradise for his faithful servants."
    }
  ]
},

  "arima": {
  type: "Nom",
  function: "1. Almoravide ; 2. Italien",
  english: "1. Almoravide; 2. People from Italy",
  pronunciation: null,
  examples: []
},

  "asalamaleku": {
  type: "Nom",
  function: "Salutation : que la paix de Dieu soit",
  english: "Greeting: May the peace of God (be with you).",
  pronunciation: null,
  examples: []
},

  "awa": {
  type: "Interjection",
  function: "Expletif pour chasser ou renvoyer les enfants",
  english: "Expletive used to chase away or send children back",
  pronunciation: null,
  examples: []
},

  "bireli": {
  type: "Nom",
  function: "Avril",
  english: "April",
  pronunciation: null,
  examples: []
},

    "awirilinxaso": {
    type: "Nom",
    function: "Mois d'avril",
    english: "April",
    pronunciation: null,
    examples: []
  },

  "axa": {
  type: "Pronom",
  function: "1. Vous : pronom personnel de la deuxième personne du pluriel aux cas objet et circonstant ; 2. Votre, vos : pronom possessif de la deuxième personne du pluriel",
  english: "1. You; second person plural pronoun; 2. Your; second person plural possessive pronoun",
  pronunciation: null,
  examples: []
},

  "axaku": {
  type: "Pronom",
  function: "Vous (emphatique)",
  english: "You (emphatic)",
  pronunciation: null,
  examples: []
},

  "axakun": {
  type: "Pronom emphatique",
  function: "2pEMP",
  english: "2plEMP",
  pronunciation: null,
  examples: []
},

  "aya": {
  type: "Interjection",
  function: "Expletif pour chasser ou renvoyer les petits oiseaux",
  english: "Expletive to chase away small birds",
  pronunciation: null,
  examples: []
},

  "ayiwa": {
  type: "Interjection",
  function: "D'accord, eh bien, dans ce cas..., alors (dans les récits)",
  english: "OK, then, in that case...",
  pronunciation: null,
  examples: []
},

  "faare": {
  type: "Nom",
  function: "Envoyé",
  english: "Messenger",
  pronunciation: null,
  examples: []
},

  "legaana": {
  type: "Verbe intransitif",
  function: "Danser",
  english: "To dance",
  pronunciation: null,
  examples: []
},

  "regaana": {
  type: "Nom",
  function: "Danseur, danseuse",
  english: "Dancer",
  pronunciation: null
},

  
"laxami": {
  type: "Verbe transitif / Nom",
  function: "Raconter, confesser, expliquer ; histoire, récit",
  english: "Tell, confess, explain; story, account",
  pronunciation: "larami",
  examples: [
    {
      soninke: "Kani ga da i jamaanen laxami in da moxo be, an tiini xo in yaaxen wa a yi.",
      french: "La manière dont Kani m'a raconté son pays, on dirait que je le vois.",
      english: "The way that Kani explained to me about her country, you could say that I saw it myself.",
      sense: 1
    },
    {
      soninke: "Kasaara be ga ɲaŋi fanŋen kanma Xaayi, n ra nta a laxamini bawo a ma ɲaŋni in jon di.",
      french: "L'accident qui a eu lieu sur le fleuve à Kayes, je ne peux pas le raconter car il n'est pas arrivé en ma présence.",
      english: "The accident that happened at the river in Kayes, I can't tell you about it because it did not happen in my presence.",
      sense: 1
    },
    {
      soninke: "N ga da Abija laxamin mugu moxo be, i ti hari kiye i wa xenne soron ŋa.",
      french: "La manière dont j'ai entendu l'histoire d'Abidjan, il paraît que même la journée on attaque les gens.",
      english: "The way I heard the account of Abidjan, they say that even in the daytime they attack people.",
      sense: 2
    }
  ]
},

  
};


  function normalizeWord(word) {
    return String(word || "")
      .normalize("NFC")
      .toLocaleLowerCase("und")
      .trim()
      .replace(/\s+/g, " ");
  }

  function addWord(word, pronunciation) {
    const key = normalizeWord(word);

    if (!key || typeof pronunciation !== "string") {
      return false;
    }

    const value = pronunciation.normalize("NFC").trim();

    if (!value) return false;

    words[key] = value;
    return true;
  }

  function addWords(entries) {
    let added = 0;

    if (!entries || typeof entries !== "object") {
      return added;
    }

    Object.entries(entries).forEach(([word, pronunciation]) => {
      if (addWord(word, pronunciation)) added++;
    });

    return added;
  }

  function getPronunciation(word) {
    const key = normalizeWord(word);

    return Object.prototype.hasOwnProperty.call(words, key)
      ? words[key]
      : null;
  }

  function hasWord(word) {
    return getPronunciation(word) !== null;
  }

  function addEntry(word, information) {
    const key = normalizeWord(word);

    if (!key || !information || typeof information !== "object") {
      return false;
    }

    entries[key] = Object.freeze({ ...information });
    return true;
  }

  function getEntry(word) {
    const key = normalizeWord(word);

    return Object.prototype.hasOwnProperty.call(entries, key)
      ? entries[key]
      : null;
  }

  function getAllEntries() {
    return Object.assign({}, entries);
  }

  function getAllWords() {
    return Object.assign({}, words);
  }

  function count() {
    return Object.keys(words).length;
  }

  addWords(validatedWords);

  Object.entries(grammaticalEntries).forEach(([word, information]) => {
    addEntry(word, information);
  });

  return Object.freeze({
    addWord,
    addWords,
    getPronunciation,
    hasWord,
    getAllWords,
    count,
    addEntry,
    getEntry,
    getAllEntries
  });

})();

// Rendre le dictionnaire accessible aux autres fichiers
window.SoninkeDictionary = SoninkeDictionary;
