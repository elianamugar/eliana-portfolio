export type Screenplay = {
  title: string;
  year: number;
  format: "Feature" | "Short" | "Pilot";
  genre: string;
  status: "Completed" | "In Review" | "In Development" | "Concept" | "Archived" | "Produced";
  section: "features" | "development" | "early" | "shorts" | "archive";
  requestAvailable: boolean;
  pages?: number;
  logline?: string;
  tagline?: string;
  themes?: string[];
  accolades?: string[];
  poster?: string;
  filmUrl?: string;
};

export const screenplayEmail = "emuggins7@gmail.com";
export const screenplays: Screenplay[] = [
  {
    "title": "Vagabonds",
    "year": 2025,
    "format": "Feature",
    "genre": "Drama",
    "status": "In Review",
    "section": "features",
    "requestAvailable": true,
    "pages": 113,
    "logline": "In a quiet English town, a solitary American military officer and a directionless bartender find unexpected companionship, challenging the routines that shelter them from their pasts and the futures they fear pursuing.",
    "tagline": "Life is messy and beautiful.",
    "themes": [
      "Alienation",
      "Dreams",
      "Self-Determination"
    ]
  },
  {
    "title": "She's Got A Way",
    "year": 2025,
    "format": "Feature",
    "genre": "Romance, Comedy",
    "status": "Completed",
    "section": "features",
    "requestAvailable": true,
    "pages": 95,
    "logline": "As her wedding approaches, a successful actress falls for her fiancé's estranged sister, forcing her to question whether the life she's always wanted is the one she truly wants to live.",
    "tagline": "Are love triangles always this messy?",
    "themes": [
      "Love",
      "Uncertainty about the future"
    ]
  },
  {
    "title": "SMOKESCREEN",
    "year": 2026,
    "format": "Feature",
    "genre": "Historical Fiction, Romance",
    "status": "In Review",
    "section": "features",
    "requestAvailable": true,
    "pages": 131,
    "logline": "In Regency England, a young woman raised as the male heir to her family's estate must navigate the marriage mart, where an unexpected romance forces her to reckon with the cost of living on her own terms.",
    "themes": [
    "Self-Determination",
    "Gender and Social Performance",
    "Love and Duty",
    "Mortality",
    "Historical Erasure"
    ]
  },
  {
    "title": "Ayahuasca / Vortex",
    "year": 2024,
    "format": "Feature",
    "genre": "Drama, Romance, Road Trip Adventure",
    "status": "Completed",
    "section": "features",
    "requestAvailable": true,
    "pages": 103,
    "logline": "Two estranged friends embark on a road trip, confronting the fallout that drove them apart.",
    "tagline": "Tell your friends you love them before it's too late.",
    "themes": [
      "Friendship",
      "Grief",
      "Feeling lost in your 20s"
    ]
  },
  {
    "title": "Chalk Lines",
    "year": 2025,
    "format": "Feature",
    "genre": "Coming-of-Age, Romantic Drama, Surrealism",
    "status": "In Development",
    "section": "development",
    "requestAvailable": true,
    "logline": "Reunited at their youth soccer coach's funeral, three former teammates share a night of drinking and a dream that forces their former captain to confront two tangled romances from their past.",
    "tagline": "The solution to the present is the past.",
    "themes": [
      "Nostalgia",
      "Feeling lost in your 20s"
    ]
  },
  {
    "title": "The Backup",
    "year": 2026,
    "format": "Feature",
    "genre": "Sci-Fi, Drama",
    "status": "In Development",
    "section": "development",
    "requestAvailable": true,
    "logline": "After a catastrophic space mission, a reluctant backup astronaut is persuaded to venture into the unknown, only to discover that the ambition she's spent her life denying may have been her own all along.",
    "themes": [
      "Legacy",
      "Greatness",
      "Existentialism",
      "Nihilism"
    ]
  },
  {
    "title": "Slim Pickings",
    "year": 2025,
    "format": "Feature",
    "genre": "Suspense, Thriller",
    "status": "In Development",
    "section": "development",
    "requestAvailable": true,
    "logline": "A PhD student investigating the nature of authority becomes obsessed with a miracle-working doctor who claims to cure endometriosis, threatening her closest relationship as she draws dangerously close to the man she's determined to expose.",
    "tagline": "Women's lives are in the hands of a man.",
    "themes": [
      "Justice",
      "Women's health"
    ]
  },
  {
    "title": "Lone Angel",
    "year": 2025,
    "format": "Feature",
    "genre": "Crime, Thriller, Neo-Noir",
    "status": "In Development",
    "section": "development",
    "requestAvailable": true,
    "logline": "A successful businesswoman struggling to suppress her vigilante instincts finds her carefully constructed life at risk when a young protégée takes an unexpected interest in her, threatening to expose the secrets both women are hiding.",
    "tagline": "Leave it to the judge to decide.",
    "themes": [
      "Vengeance",
      "Justice",
      "Corruption",
      "Self-determination"
    ]
  },
  {
    "title": "The Disappearance of Shirley Temple",
    "year": 2026,
    "format": "Feature",
    "genre": "Romance, Drama, Sci-Fi",
    "status": "In Development",
    "section": "development",
    "requestAvailable": true,
    "logline": "The women in Shirley's family are cursed to forget their true loves. But when Patricia enters her life, Shirley seems to remember enough to marry hers.",
    "tagline": "The best-kept secrets are the ones we keep from ourselves.",
    "themes": [
      "Memory loss",
      "Absurdism"
    ]
  },
  {
    "title": "CONFESSION",
    "year": 2026,
    "format": "Feature",
    "genre": "Drama, Suspense",
    "status": "In Development",
    "section": "early",
    "requestAvailable": true,
    "logline": "Forced back into clandestine work, a priest finds his faith tested and his grip on reality slipping."
  },
  {
    "title": "SNOWMOBILE",
    "year": 2026,
    "format": "Short",
    "genre": "Romance, Comedy",
    "status": "In Development",
    "section": "early",
    "requestAvailable": true,
    "logline": "After a messy breakup, a revenge plot involving two best friends and an ex's best friend snowballs into an unexpected romantic entanglement."
  },
  {
    "title": "PLAYIN' JANE",
    "year": 2026,
    "format": "Short",
    "genre": "Comedy",
    "status": "In Development",
    "section": "early",
    "requestAvailable": true,
    "logline": "At a Victoria's Secret staffed by model-like employees, an unconventional new hire becomes the store's most sought-after commodity."
  },
  {
    "title": "The Fix",
    "year": 2025,
    "format": "Short",
    "genre": "Suspense, Psychological Drama",
    "status": "Concept",
    "section": "early",
    "requestAvailable": true,
    "logline": "A rising soccer star goes to desperate lengths to keep her secret addiction out of the press.",
    "tagline": "Everyone has their vices.",
    "themes": [
      "Addiction",
      "Public Image",
      "Corruption",
      "Hustle culture"
    ]
  },
  {
    "title": "POWDER KEG",
    "year": 2026,
    "format": "Short",
    "genre": "Drama, Thriller",
    "status": "Completed",
    "section": "shorts",
    "requestAvailable": true,
    "pages": 12,
    "logline": "After her brother dies, a rising corporate employee attempts to request bereavement leave, only for an unexpected promotion to turn her day into an escalating workplace absurdity.",
    "tagline": "Just let it out.",
    "themes": [
      "Grief",
      "Suppressed emotions",
      "Chaos",
      "Hustle culture",
      "Absurdism"
    ]
  },
  {
    "title": "AT THE INTERSECTION",
    "year": 2025,
    "format": "Short",
    "genre": "Suspense, Medical Drama",
    "status": "Completed",
    "section": "shorts",
    "requestAvailable": true,
    "pages": 8,
    "logline": "An organ donor carrying the very organ a doctor's daughter needs to survive is mistakenly believed to be clinically dead.",
    "tagline": "How far are you willing to go to save your child?",
    "themes": [
      "Mortality"
    ]
  },
  {
    "title": "POLY",
    "year": 2025,
    "format": "Short",
    "genre": "Drama, Comedy",
    "status": "Completed",
    "section": "shorts",
    "requestAvailable": true,
    "pages": 10,
    "logline": "Fresh from defending his dissertation, a newly minted PhD meets his girlfriend for dinner—and her girlfriend.",
    "tagline": "Unconventional love is in.",
    "themes": [
      "Miscommunication",
      "Compatibility"
    ]
  },
  {
    "title": "The Pit",
    "year": 2025,
    "format": "Short",
    "genre": "Comedy",
    "status": "Completed",
    "section": "shorts",
    "requestAvailable": true,
    "pages": 3,
    "logline": "On game day, a group of friends discovers one of them has an unusual passion for avocado pits.",
    "tagline": "Some people just have their quirks.",
    "themes": [
      "Trauma"
    ]
  },
  {
    "title": "ABC",
    "year": 2024,
    "format": "Short",
    "genre": "Comedy",
    "status": "Produced",
    "section": "shorts",
    "requestAvailable": true,
    "pages": 6,
    "logline": "Two buddies settle in for a bro sesh, until a girl comes along to ruin the vibe.",
    "tagline": "Pals before gals.",
    "themes": [
      "Friendship",
      "Love"
    ],
    "filmUrl": "https://youtu.be/zSIcZ2CrjiQ"
  },
  {
    "title": "The Art of Being Alone / Teddy's Day Off",
    "year": 2022,
    "format": "Short",
    "genre": "Mafia",
    "status": "Produced",
    "section": "shorts",
    "requestAvailable": true,
    "pages": 9,
    "logline": "A mob capo's quiet Wednesday evening off is interrupted by two guests: one invited, the other decidedly not.",
    "tagline": "Never mess with a man's day off.",
    "filmUrl": "https://www.youtube.com/watch?v=c4YHmkP7lcA"
  },
  {
    "title": "A Casual Interview",
    "year": 2022,
    "format": "Short",
    "genre": "Comedy",
    "status": "Completed",
    "section": "shorts",
    "requestAvailable": true,
    "pages": 5,
    "logline": "A cult recruiter interviews a job seeker who insists they're the perfect fit for the organization.",
    "tagline": "Maybe ask better questions."
  },
  {
    "title": "Anomaly",
    "year": 2020,
    "format": "Short",
    "genre": "Sci-Fi",
    "status": "Completed",
    "section": "shorts",
    "requestAvailable": true,
    "pages": 20,
    "logline": "A brother tries to break free from an exploitative agency and save his time-warping sister.",
    "tagline": "It's a race against time."
  },
  {
    "title": "Les deux",
    "year": 2020,
    "format": "Short",
    "genre": "Adaptation, Drama",
    "status": "Completed",
    "section": "shorts",
    "requestAvailable": true,
    "pages": 8,
    "logline": "Two fishing companions find a way to break the surface tension of forbidden love, in an adaptation of Guy de Maupassant's Deux amis."
  },
  {
    "title": "Sir Postman",
    "year": 2020,
    "format": "Short",
    "genre": "Absurdist, Magical-Realism",
    "status": "Completed",
    "section": "shorts",
    "requestAvailable": true,
    "pages": 9,
    "logline": "A mailman and a sanitation worker cross paths and clash over a Cartier box."
  },
  {
    "title": "Blue",
    "year": 2020,
    "format": "Short",
    "genre": "Animation, Drama",
    "status": "Completed",
    "section": "shorts",
    "requestAvailable": true,
    "pages": 2,
    "logline": "Red tries to cheer up Blue."
  },
  {
    "title": "Fork in the Road",
    "year": 2024,
    "format": "Feature",
    "genre": "Romance, Drama",
    "status": "Archived",
    "section": "archive",
    "requestAvailable": true,
    "logline": "At a university friend's wedding, a veteran turned physics teacher reflects on the life he might have lived as a painter.",
    "tagline": "Taking the road less traveled by makes all the difference.",
    "themes": [
      "Regret",
      "Memory",
      "Nostalgia"
    ]
  },
  {
    "title": "Truth Serum / Starkfield",
    "year": 2023,
    "format": "Feature",
    "genre": "Sci-Fi, Suspense",
    "status": "Archived",
    "section": "archive",
    "requestAvailable": true,
    "logline": "When a new over-the-counter recreational drug hits the market, an incoming graduate student uncovers sinister truths at his own farewell party.",
    "tagline": "Honesty is the best policy.",
    "themes": [
      "Unreliable narrator",
      "Truth",
      "Love",
      "Secrets"
    ]
  },
  {
    "title": "Sam, the Man I Am",
    "year": 2022,
    "format": "Feature",
    "genre": "Comedy, Mockumentary",
    "status": "Archived",
    "section": "archive",
    "requestAvailable": true,
    "logline": "Three slack-busters take on a high-stakes case involving one of the biggest players in the dream leagues: Whole Foods.",
    "tagline": "They're always DTF.",
    "themes": [
      "Identity",
      "Hustle culture"
    ]
  },
  {
    "title": "Limitations",
    "year": 2019,
    "format": "Feature",
    "genre": "Sci-Fi",
    "status": "Archived",
    "section": "archive",
    "requestAvailable": true,
    "logline": "A young prodigy is recruited by an exploitative company for the first mission to settle Mars.",
    "themes": [
      "Immigration",
      "Alienation"
    ]
  }
];
