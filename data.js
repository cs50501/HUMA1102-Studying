
window.DATA = {

    // ==========================================
    // PART 1: LISTENING REPERTOIRE
    // ==========================================
    //
    // video: YouTube video ID, NOT the full URL
    // start: YouTube starting timestamp (seconds)
    // audio: Relative path to MP3 file
    // audioStart: MP3 starting timestamp (seconds)
    // audioEnd: MP3 ending timestamp (seconds)
    //
    // audioEnd = null means end of recording.
    //
    // YouTube and MP3 timestamps are independent.
    // ==========================================

    songs: [

        // ======================================
        // 01 - Arnold Schoenberg
        // ======================================

        {
            id: 1,

            composer: "Arnold Schoenberg",

            title: "Pierrot lunaire, Op. 21 – No. 1: Mondestrunken",

            aliases: {
                composer: [
                    "Schoenberg",
                    "Schönberg",
                    "Arnold Schönberg"
                ],
                title: [
                    "Pierrot Lunaire",
                    "Mondestrunken",
                    "Pierrot Lunaire Op. 21",
                    "Moon Drunk"
                ]
            },

            period: "Early 20th century",
            genre: "Expressionist song cycle",

            hint: "Sprechstimme, atonality and angular chamber ensemble writing",

            video: "O5DNxRG2-ow",
            start: 0,

            audio: "audio/01.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 02 - Igor Stravinsky
        // ======================================

        {
            id: 2,

            composer: "Igor Stravinsky",

            title: "The Firebird (L'Oiseau de feu) – Infernal Dance of King Kashchei",

            aliases: {
                composer: [
                    "Stravinsky",
                    "Igor Fyodorovich Stravinsky"
                ],
                title: [
                    "The Firebird",
                    "Firebird",
                    "Infernal Dance",
                    "Infernal Dance of King Kashchei",
                    "L'Oiseau de feu"
                ]
            },

            period: "Early 20th century",
            genre: "Ballet suite",

            hint: "Throbbing beat, aggressive orchestration and asymmetrical accents",

            video: "MOWJuZqQMmk",
            start: 82,

            audio: "audio/02.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 03 - Igor Stravinsky
        // ======================================

        {
            id: 3,

            composer: "Igor Stravinsky",

            title: "The Rite of Spring (Le Sacre du printemps) – The Augurs of Spring: Dances of the Young Girls",

            aliases: {
                composer: [
                    "Stravinsky",
                    "Igor Fyodorovich Stravinsky"
                ],
                title: [
                    "The Rite of Spring",
                    "Rite of Spring",
                    "Le Sacre du printemps",
                    "The Augurs of Spring",
                    "Dances of the Young Girls"
                ]
            },

            period: "Early 20th century",
            genre: "Ballet",

            hint: "Repeated static chords used rhythmically, irregular accents and asymmetrical rhythm",

            video: "rhXX4KzztdA",
            start: 0,

            audio: "audio/03.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 04 - Claude Debussy
        // ======================================

        {
            id: 4,

            composer: "Claude Debussy",

            title: "Prélude à l'après-midi d'un faune (Prelude to the Afternoon of a Faun)",

            aliases: {
                composer: [
                    "Debussy",
                    "Achille Claude Debussy"
                ],
                title: [
                    "Prelude to the Afternoon of a Faun",
                    "Afternoon of a Faun",
                    "Prélude à l'après-midi d'un faune"
                ]
            },

            period: "Late 19th century / Impressionism",
            genre: "Orchestral prelude",

            hint: "Opening solo flute, fluid rhythm, timbral nuance and non-functional harmony",

            video: "-YazhxBA7oo",
            start: 0,

            audio: "audio/04.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 05 - Gustav Mahler
        // ======================================

        {
            id: 5,

            composer: "Gustav Mahler",

            title: "Symphony No. 2 in C minor (Resurrection) – Movement V: Finale",

            aliases: {
                composer: [
                    "Mahler"
                ],
                title: [
                    "Symphony No. 2",
                    "Symphony No. 2 Finale",
                    "Resurrection Symphony",
                    "Resurrection",
                    "Mahler Symphony No. 2",
                    "Symphony No. 2 Movement V"
                ]
            },

            period: "Late Romantic",
            genre: "Symphony",

            hint: "Monumental orchestral and choral scale, dramatic contrasts and resurrection theme",

            video: "M0Px44IuVKM",
            start: 0,

            audio: "audio/05.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 06 - Claudio Monteverdi
        // ======================================

        {
            id: 6,

            composer: "Claudio Monteverdi",

            title: "L'Orfeo (The Tale of Orpheus) – Act II: Tu se' morta",

            aliases: {
                composer: [
                    "Monteverdi",
                    "Claudio Giovanni Antonio Monteverdi"
                ],
                title: [
                    "L'Orfeo",
                    "Orfeo",
                    "Tu se' morta",
                    "Tu sei morta",
                    "The Tale of Orpheus"
                ]
            },

            period: "Baroque",
            genre: "Opera / recitative",

            hint: "Flexible vocal declamation, basso continuo and expressive text painting",

            video: "MIW3PRVQehw",
            start: 0,

            audio: "audio/06.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 07 - George Frideric Handel
        // ======================================

        {
            id: 7,

            composer: "George Frideric Handel",

            title: "Giulio Cesare in Egitto (Julius Caesar in Egypt), HWV 17 – Empio, dirò, tu sei",

            aliases: {
                composer: [
                    "Handel",
                    "Händel",
                    "George Frederick Handel",
                    "Georg Friedrich Händel",
                    "G. F. Handel"
                ],
                title: [
                    "Giulio Cesare",
                    "Giulio Cesare in Egitto",
                    "Julius Caesar",
                    "Julius Caesar in Egypt",
                    "Empio dirò tu sei",
                    "Empio dirò tu sei, togliti"
                ]
            },

            period: "Baroque",
            genre: "Da capo aria",

            hint: "Vocal ornamentation, coloratura and ABA da capo structure",

            video: "cI9nDGOfoOg",

            external: "https://www.opera-arias.com/handel/giulio-cesare/empio-diro-tu-sei-togliti/",

            start: 0,

            audio: "audio/07.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 08 - Giuseppe Verdi
        // ======================================

        {
            id: 8,

            composer: "Giuseppe Verdi",

            title: "La traviata – Act I: È strano! ... Ah, fors'è lui ... Sempre libera",

            aliases: {
                composer: [
                    "Verdi",
                    "Giuseppe Fortunino Francesco Verdi"
                ],
                title: [
                    "La Traviata",
                    "Sempre libera",
                    "Ah forse lui",
                    "Ah fors'è lui",
                    "È strano",
                    "E strano"
                ]
            },

            period: "Romantic",
            genre: "Opera aria and cabaletta",

            hint: "Reflective lyrical singing followed by a fast and virtuosic coloratura cabaletta",

            video: "iBk9h469e2Q",
            start: 1201,

            audio: "audio/08.mp3",
            audioStart: 1201,
            audioEnd: null
        },


        // ======================================
        // 09 - Richard Wagner
        // ======================================

        {
            id: 9,

            composer: "Richard Wagner",

            title: "Tristan und Isolde (Tristan and Isolde), WWV 90 – Prelude to Act I",

            aliases: {
                composer: [
                    "Wagner",
                    "Wilhelm Richard Wagner"
                ],
                title: [
                    "Tristan und Isolde",
                    "Tristan and Isolde",
                    "Tristan Prelude",
                    "Tristan und Isolde Prelude",
                    "Prelude to Act I"
                ]
            },

            period: "Romantic",
            genre: "Opera prelude",

            hint: "Unresolved Tristan chord, chromatic harmony and prolonged harmonic tension",

            video: "Fkj9OFhpb-M",
            start: 0,

            audio: "audio/09.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 10 - Seikilos
        // ======================================

        {
            id: 10,

            composer: "Seikilos",

            title: "Seikilos Epitaph (Song of Seikilos)",

            aliases: {
                composer: [
                    "Seikilos",
                    "Seicilos"
                ],
                title: [
                    "Song of Seikilos",
                    "Seikilos Song",
                    "Seikilos Epitaph",
                    "Epitaph of Seikilos"
                ]
            },

            period: "Antiquity",
            genre: "Ancient Greek song",

            hint: "Single melodic line with ancient Greek text",

            video: "9RjBePQV4xE",
            start: 24,

            audio: "audio/10.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 11 - Anonymous
        // ======================================

        {
            id: 11,

            composer: "Anonymous",

            title: "Tu Patris Sempiternus Es Filius",

            aliases: {
                composer: [
                    "Unknown",
                    "Anonymous composer"
                ],
                title: [
                    "Tu Patris",
                    "Tu Patris Sempiternus",
                    "Tu Patris Sempiternus Es Filius"
                ]
            },

            period: "Medieval",
            genre: "Parallel organum",

            hint: "Voices moving in parallel at consonant intervals",

            video: "W4rYZmEnZO8",
            start: 0,

            audio: "audio/11.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 12 - Pérotin
        // ======================================

        {
            id: 12,

            composer: "Pérotin (Perotinus Magnus)",

            title: "Viderunt omnes",

            aliases: {
                composer: [
                    "Perotin",
                    "Pérotin",
                    "Perotinus",
                    "Perotinus Magnus",
                    "Pérotin the Great"
                ],
                title: [
                    "Viderunt Omnes"
                ]
            },

            period: "Medieval",
            genre: "Four-voice organum",

            hint: "Multiple active upper voices over a sustained tenor derived from plainchant",

            video: "KA6oq_UYbyA",
            start: 0,

            audio: "audio/12.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 13 - Thomas Weelkes
        // ======================================

        {
            id: 13,

            composer: "Thomas Weelkes",

            title: "As Vesta Was from Latmos Hill Descending",

            aliases: {
                composer: [
                    "Weelkes"
                ],
                title: [
                    "As Vesta Was",
                    "As Vesta",
                    "As Vesta Was from Latmos Hill Descending"
                ]
            },

            period: "Renaissance",
            genre: "English madrigal",

            hint: "Text painting, ascending and descending melodic lines and changing vocal groupings",

            video: "95DJ7oqTWK8",
            start: 0,

            audio: "audio/13.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 14 - Johann Sebastian Bach
        // ======================================

        {
            id: 14,

            composer: "Johann Sebastian Bach",

            title: "Fugue in G minor, BWV 578 (Little Fugue)",

            aliases: {
                composer: [
                    "Bach",
                    "JS Bach",
                    "J. S. Bach",
                    "J.S. Bach"
                ],
                title: [
                    "Little Fugue",
                    "Little Fugue in G minor",
                    "Fugue in G minor",
                    "BWV 578"
                ]
            },

            period: "Baroque",
            genre: "Fugue",

            hint: "Fugue subject enters successively in different independent contrapuntal voices",

            video: "ddbxFi3-UO4",
            start: 0,

            audio: "audio/14.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 15 - Jean-Baptiste Lully
        // ======================================

        {
            id: 15,

            composer: "Jean-Baptiste Lully",

            title: "Le Bourgeois gentilhomme (The Bourgeois Gentleman), LWV 43 – Overture",

            aliases: {
                composer: [
                    "Lully",
                    "Jean Baptiste Lully",
                    "Giovanni Battista Lulli"
                ],
                title: [
                    "Le Bourgeois gentilhomme",
                    "The Bourgeois Gentleman",
                    "The Would-Be Gentleman",
                    "Le Bourgeois gentilhomme Overture",
                    "LWV 43"
                ]
            },

            period: "Baroque",
            genre: "French overture",

            hint: "Stately dotted rhythms followed by a fast imitative section",

            video: "6XS__xXC7Ko",
            start: 0,

            audio: "audio/15.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 16 - Johann Sebastian Bach
        // ======================================

        {
            id: 16,

            composer: "Johann Sebastian Bach",

            title: "Brandenburg Concerto No. 5 in D major, BWV 1050",

            aliases: {
                composer: [
                    "Bach",
                    "JS Bach",
                    "J. S. Bach",
                    "J.S. Bach"
                ],
                title: [
                    "Brandenburg Concerto No. 5",
                    "Brandenburg Concerto 5",
                    "Brandenburg Concerto No 5 in D major",
                    "BWV 1050"
                ]
            },

            period: "Baroque",
            genre: "Concerto grosso",

            hint: "Concertino consisting of flute, violin and harpsichord, contrasted with a larger ensemble",

            video: "V7oujd9djk",
            start: 0,

            audio: "audio/16.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 17 - George Frideric Handel
        // ======================================

        {
            id: 17,

            composer: "George Frideric Handel",

            title: "Keyboard Suite No. 7 in G minor, HWV 432 – Passacaille (Passacaglia)",

            aliases: {
                composer: [
                    "Handel",
                    "Händel",
                    "George Frederick Handel",
                    "Georg Friedrich Händel",
                    "G. F. Handel"
                ],
                title: [
                    "Passacaglia",
                    "Passacaille",
                    "Handel Passacaglia",
                    "Passacaglia in G minor",
                    "Keyboard Suite No. 7",
                    "HWV 432"
                ]
            },

            period: "Baroque",
            genre: "Passacaglia",

            hint: "Successive variations built over a recurring bass or harmonic pattern",

            video: "2j5eq-6-l60",
            start: 803,

            audio: "audio/17.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 18 - Camille Saint-Saëns
        // ======================================

        {
            id: 18,

            composer: "Camille Saint-Saëns",

            title: "Symphony No. 3 in C minor, Op. 78 (Organ Symphony) – Movement II: Maestoso–Allegro",

            aliases: {
                composer: [
                    "Saint-Saëns",
                    "Saint Saens",
                    "Camille Saint Saens",
                    "Charles Camille Saint-Saëns"
                ],
                title: [
                    "Organ Symphony",
                    "Symphony No. 3",
                    "Saint-Saëns Symphony No. 3",
                    "Symphony No. 3 Maestoso Allegro",
                    "Maestoso Allegro",
                    "Symphony No. 3 Op. 78"
                ]
            },

            period: "Romantic",
            genre: "Symphony",

            hint: "Prominent pipe organ, expansive orchestral sonority and recurring thematic material",

            video: "ZWCZq33BrOo",
            start: 1695,

            audio: "audio/18.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 19 - Johannes Brahms
        // ======================================

        {
            id: 19,

            composer: "Johannes Brahms",

            title: "Symphony No. 4 in E minor, Op. 98 – Movement IV: Allegro energico e passionato",

            aliases: {
                composer: [
                    "Brahms"
                ],
                title: [
                    "Symphony No. 4",
                    "Brahms Symphony No. 4",
                    "Symphony No. 4 Finale",
                    "Symphony No. 4 Movement IV",
                    "Symphony No. 4 Op. 98",
                    "Allegro energico e passionato"
                ]
            },

            period: "Romantic",
            genre: "Symphonic passacaglia",

            hint: "Orchestral variations based on a recurring eight-bar pattern",

            video: "HOhO1yIqIHA",
            start: 1821,

            audio: "audio/19.mp3",
            audioStart: 0,
            audioEnd: null
        },


        // ======================================
        // 20 - Ludwig van Beethoven
        // ======================================

        {
            id: 20,

            composer: "Ludwig van Beethoven",

            title: "Symphony No. 9 in D minor, Op. 125 (Choral Symphony) – Movement IV: Finale",

            aliases: {
                composer: [
                    "Beethoven",
                    "L. van Beethoven"
                ],
                title: [
                    "Symphony No. 9",
                    "Beethoven Symphony No. 9",
                    "Symphony No. 9 Finale",
                    "Symphony No. 9 Movement IV",
                    "Choral Symphony",
                    "Ode to Joy",
                    "Symphony No. 9 Op. 125"
                ]
            },

            period: "Classical–Romantic transition",
            genre: "Choral symphony",

            hint: "Ode to Joy theme, large orchestra, chorus and vocal soloists",

            video: "GWe2-0SGmRU",
            start: 3761,

            audio: "audio/20.mp3",
            audioStart: 0,
            audioEnd: null
        }

    ],


    // ==========================================
    // PART 2: VOCABULARY
    // ==========================================
    //
    // Format:
    // [
    //     "Term",
    //     "Definition"
    // ]
    //
    // app.js generates multiple-choice questions
    // automatically using these definitions.
    // ==========================================

    vocab: [

        ["Theme",
            "Main melodic idea underlying a composition"],

        ["Motif",
            "Short recurring musical fragment"],

        ["Development",
            "Transformation and working out of musical ideas"],

        ["Temp tracks",
            "Temporary music used as reference during film production"],

        ["Tin Pan Alley",
            "New York sheet-music publishing industry"],

        ["Rhythm",
            "Pattern of recurring musical events"],

        ["Beat",
            "Underlying pulse"],

        ["Meter",
            "Grouping of beats"],

        ["Tempo",
            "Speed of music"],

        ["Melody",
            "Succession of pitches forming a tune"],

        ["Contour",
            "Shape of a melody as it rises and falls"],

        ["Orchestration",
            "Assignment of musical material to instruments"],

        ["Form",
            "Architecture or structure of music"],

        ["Interpretation",
            "Performer's realization of a written work"],

        ["Concerto",
            "Work contrasting soloist or solo group with ensemble"],

        ["Virtuosity",
            "Exceptional technical performing skill"],

        ["Tone poem",
            "Orchestral work with an extra-musical program"],

        ["Program music",
            "Music associated with narrative or extra-musical ideas"],

        ["Character piece",
            "Short piece expressing a particular mood or character"],

        ["Cultural nationalism",
            "Musical identity shaped by national culture and folklore"],

        ["Mazurka",
            "Polish dance in triple meter"],

        ["Polonaise",
            "Stately Polish dance in triple meter"],

        ["Nocturne",
            "Piece evoking the night"],

        ["Arpeggio",
            "Notes of a chord sounded in succession"],

        ["Idée fixe",
            "Recurring musical idea associated with a person or obsession"],

        ["Congress of Vienna",
            "Post-Napoleonic diplomatic settlement of 1814–1815"],

        ["French Revolution",
            "Political upheaval beginning in 1789"],

        ["Romanticism",
            "Emphasis on emotion, imagination and individual expression"],

        ["Cyclicism",
            "Recurring thematic material across movements"],

        ["Sonata",
            "Multi-movement instrumental genre"],

        ["Sonata form",
            "Design involving exposition, development and recapitulation"],

        ["Exposition",
            "Initial presentation of thematic material"],

        ["Recapitulation",
            "Return of principal thematic material"],

        ["Coda",
            "Concluding section"],

        ["Cadenza",
            "Virtuosic solo passage, often near a cadence"],

        ["Cadence",
            "Musical gesture of closure"],

        ["Enlightenment",
            "Intellectual movement emphasizing reason"],

        ["Lyricism",
            "Songlike melodic expression"],

        ["Rondo",
            "Recurring refrain alternating with contrasting episodes"],

        ["Minuet and trio",
            "Dance section, contrasting trio and return of minuet"],

        ["Theme and variations",
            "Repeated transformations of a theme"],

        ["Scherzo",
            "Lively movement often replacing the minuet"],

        ["Symphony",
            "Large-scale orchestral work"],

        ["Tonic",
            "Home pitch or tonal center"],

        ["Dominant",
            "Fifth scale degree"],

        ["Diatonic",
            "Using pitches belonging to a given scale or mode"],

        ["Modulation",
            "Change of key"],

        ["Transition",
            "Passage linking sections"],

        ["Episode",
            "Contrasting section between thematic returns"],

        ["Interval",
            "Distance between two pitches"],

        ["Triad",
            "Three-note chord built in thirds"],

        ["Harmony",
            "Simultaneous sounding of different pitches"],

        ["Chamber music",
            "Music for a small ensemble"],

        ["Aria",
            "Self-contained expressive solo vocal section"],

        ["Recitative",
            "Speechlike singing used to advance the plot"],

        ["Bel canto",
            "Italian operatic style emphasizing beautiful and virtuosic singing"],

        ["Prelude",
            "Introductory musical piece or section"],

        ["Overture",
            "Instrumental introduction to a larger work"],

        ["French overture",
            "Stately dotted opening followed by faster imitative section"],

        ["Fugue",
            "Contrapuntal composition with successive subject entries"],

        ["Humanism",
            "Study and imitation of classical antiquity and its philosophy"],

        ["Florentine Camerata",
            "Group of thinkers whose experiments contributed to opera"],

        ["Patronage",
            "Financial or institutional support for musicians"],

        ["Da capo",
            "Return to the beginning"],

        ["Ornamentation",
            "Embellishment of a melody"],

        ["Coloratura",
            "Rapid elaborate vocal figures"],

        ["Castrato",
            "Historical male singer castrated before puberty to preserve high voice"],

        ["Doctrine of affections",
            "Baroque approach associating music with emotional states"],

        ["Imitation",
            "A melody echoed in another voice"],

        ["Counterpoint",
            "Independent melodic voices combined harmonically"],

        ["Polyphonic",
            "Texture with multiple independent melodic lines"],

        ["Homophonic",
            "Texture dominated by one melody with accompaniment"],

        ["Dynamics",
            "Relative loudness and softness"],

        ["Concertino",
            "Small solo group in concerto grosso"],

        ["Ripieno",
            "Larger ensemble in concerto grosso"],

        ["Theocratic",
            "Social order dominated by religious authority"],

        ["Church modes",
            "Modal pitch frameworks used in early church music"],

        ["Neume",
            "Early notation sign indicating melodic movement"],

        ["Organum",
            "Early polyphony based on chant"],

        ["Renaissance",
            "Rebirth of classical learning and humanism"],

        ["Protestant Reformation",
            "Religious reform movement challenging Catholic authority"],

        ["Mass",
            "Musical setting of texts of the Christian liturgy"],

        ["Madrigal",
            "Secular vocal polyphonic work, typically unaccompanied"],

        ["Text painting",
            "Musical depiction of the meaning of words"],

        ["Impressionism",
            "Color, nuance and nontraditional harmonic function"],

        ["Expressionism",
            "Expression of inner unconscious feeling without filtering"],

        ["Post-tonal",
            "Music moving beyond traditional tonal organization"],

        ["Asymmetrical rhythm",
            "Uneven or irregular rhythmic groupings"],

        ["Consonance",
            "Relatively stable or resolved combination of pitches"],

        ["Dissonance",
            "Relatively unstable or tense combination of pitches"],

        ["Monody",
            "Single vocal line with accompaniment"],

        ["Sprechstimme",
            "Speech-voice technique between speaking and singing"],

        ["Leitmotif",
            "Guiding motif associated with a dramatic idea"],

        ["Passacaglia",
            "Variations based on a repeated bass or pattern"],

        ["Ritornello",
            "Recurring ensemble passage alternating with contrasting material"],

        ["Cantus firmus",
            "Pre-existing melody forming the basis of a composition"],

        ["Plainchant",
            "Monophonic liturgical singing"],

        ["Gesamtkunstwerk",
            "Total work of art integrating music, drama and stage"],

        ["Doctrine of Ethos",
            "Ancient Greek idea of the moral quality of music"]

    ],


    // ==========================================
    // PART 3: LECTURE QUESTIONS
    // ==========================================
    //
    // Format:
    //
    // [
    //     "Week number",
    //     "Question",
    //     "Correct answer",
    //     "Incorrect answer 1",
    //     "Incorrect answer 2",
    //     "Incorrect answer 3"
    // ]
    //
    // The correct answer MUST be listed first.
    // app.js automatically shuffles the options.
    // ==========================================

    facts: [

        // ======================================
        // WEEK 1
        // Introduction and Musical Fundamentals
        // ======================================

        [
            "1",
            "What are the three tools of form in the lecture?",
            "Repetition, variation and contrast",
            "Pitch, volume and silence",
            "Aria, recitative and chorus",
            "Tonic, dominant and mediant"
        ],

        [
            "1",
            "What are the course's Baroque dates?",
            "1600–1750",
            "1400–1600",
            "1750–1820",
            "1820–1910"
        ],

        [
            "1",
            "What are the course's Classical dates?",
            "1750–1820",
            "1600–1750",
            "1820–1910",
            "1400–1600"
        ],

        [
            "1",
            "What are the course's Romantic dates?",
            "1820–1910",
            "1750–1820",
            "1600–1750",
            "1400–1600"
        ],


        // ======================================
        // WEEK 2
        // George Gershwin
        // ======================================

        [
            "2",
            "What opens Rhapsody in Blue?",
            "Clarinet glissando",
            "Organ pedal",
            "Solo trumpet fanfare",
            "Unaccompanied choir"
        ],

        [
            "2",
            "Who commissioned Rhapsody in Blue?",
            "Paul Whiteman",
            "Serge Diaghilev",
            "Nikolai Dahl",
            "King Ludwig II"
        ],

        [
            "2",
            "Who orchestrated Rhapsody in Blue?",
            "Ferde Grofé",
            "Ira Gershwin",
            "John Williams",
            "Ennio Morricone"
        ],

        [
            "2",
            "Which George Gershwin work includes taxi horns?",
            "An American in Paris",
            "Porgy and Bess",
            "Swanee",
            "Rhapsody in Blue"
        ],

        [
            "2",
            "Who was George Gershwin's lyricist brother?",
            "Ira Gershwin",
            "Ferde Grofé",
            "Paul Whiteman",
            "Leonard Bernstein"
        ],


        // ======================================
        // WEEK 3
        // Sergei Rachmaninoff
        // ======================================

        [
            "3",
            "Who helped Sergei Rachmaninoff overcome his creative crisis?",
            "Nikolai Dahl",
            "Alexander Glazunov",
            "Serge Diaghilev",
            "Pietro Metastasio"
        ],

        [
            "3",
            "What opens Sergei Rachmaninoff's Piano Concerto No. 2?",
            "Bell-like piano chords",
            "Clarinet glissando",
            "Solo organ",
            "Choral recitative"
        ],

        [
            "3",
            "What is the key of Rachmaninoff's Piano Concerto No. 2 second movement?",
            "E major",
            "C minor",
            "G minor",
            "D minor"
        ],


        // ======================================
        // WEEK 7
        // Musical Fundamentals
        // ======================================

        [
            "7",
            "What is the dominant scale degree?",
            "Fifth",
            "First",
            "Second",
            "Third"
        ],

        [
            "7",
            "What is the home pitch called?",
            "Tonic",
            "Dominant",
            "Mediant",
            "Leading tone"
        ],


        // ======================================
        // WEEK 8
        // Romantic Music
        // ======================================

        [
            "8",
            "Which camp emphasized inherited forms and absolute music?",
            "Johannes Brahms and the Schumanns",
            "Franz Liszt and Richard Wagner",
            "Claude Debussy and Maurice Ravel",
            "Arnold Schoenberg and Alban Berg"
        ],

        [
            "8",
            "Which camp emphasized program music and music drama?",
            "Franz Liszt and Richard Wagner",
            "Johannes Brahms and the Schumanns",
            "Léonin and Pérotin",
            "Joseph Haydn and Wolfgang Amadeus Mozart"
        ],

        [
            "8",
            "What text appears in Ludwig van Beethoven's Symphony No. 9 finale?",
            "Friedrich Schiller's Ode to Joy",
            "Stéphane Mallarmé's Faun",
            "Ovid's Metamorphoses",
            "The Hebrew slaves' chorus"
        ],

        [
            "8",
            "What is the form of Johannes Brahms's Symphony No. 4 finale?",
            "Passacaglia",
            "Minuet and trio",
            "Da capo aria",
            "French overture"
        ],

        [
            "8",
            "When was the Société Nationale de Musique founded?",
            "1871",
            "1824",
            "1607",
            "1912"
        ],

        [
            "8",
            "Camille Saint-Saëns balanced innovation with what?",
            "Classical clarity and craftsmanship",
            "Complete abandonment of tonality",
            "Speech-voice technique",
            "Parallel organum"
        ],

        [
            "8",
            "Which composer is associated with cyclic form in the French musical debate?",
            "César Franck",
            "Thomas Weelkes",
            "Jacopo Peri",
            "Arnold Schoenberg"
        ],

        [
            "8",
            "Which Giuseppe Verdi opera dates to 1853?",
            "La traviata",
            "Nabucco",
            "Aida",
            "Rigoletto"
        ],

        [
            "8",
            "What is the fast section of Violetta's Act I aria in La traviata called?",
            "Cabaletta",
            "Recitative secco",
            "Organum",
            "Ritornello"
        ],

        [
            "8",
            "What characterizes Richard Wagner's Tristan und Isolde prelude?",
            "Deferred harmonic resolution",
            "Strict parallel fifths",
            "Simple strophic form",
            "Unaccompanied plainchant"
        ],

        [
            "8",
            "How does Richard Wagner organize music drama?",
            "Transforming interwoven leitmotifs",
            "Only da capo arias",
            "Only dance suites",
            "Independent madrigals"
        ],

        [
            "8",
            "Who supported Richard Wagner financially and helped make the Bayreuth festival possible?",
            "King Ludwig II",
            "Paul Whiteman",
            "Giovanni Bardi",
            "Duke Vincenzo"
        ],


        // ======================================
        // WEEK 9
        // Opera
        // ======================================

        [
            "9",
            "Where did the Florentine Camerata gather in the 1570s and 1580s?",
            "Palace of Giovanni Bardi",
            "Bayreuth",
            "Aeolian Hall",
            "Moscow Conservatory"
        ],

        [
            "9",
            "Who composed the lost early opera Dafne?",
            "Jacopo Peri",
            "Claudio Monteverdi",
            "George Frideric Handel",
            "Giuseppe Verdi"
        ],

        [
            "9",
            "When did Claudio Monteverdi's L'Orfeo premiere?",
            "1607",
            "1724",
            "1853",
            "1912"
        ],

        [
            "9",
            "Who wrote the libretto for L'Orfeo?",
            "Alessandro Striggio",
            "Pietro Metastasio",
            "Friedrich Schiller",
            "Ira Gershwin"
        ],

        [
            "9",
            "What was the early opera ideal for setting text?",
            "Clear natural declamation",
            "Obscure text through dense imitation",
            "No vocal music",
            "Only instrumental dance"
        ],

        [
            "9",
            "What is stile rappresentativo associated with?",
            "Flexible declamatory singing",
            "A fast instrumental fugue",
            "A medieval rhythmic mode",
            "A keyboard dance suite"
        ],

        [
            "9",
            "What distinguishes secco recitative?",
            "Sparse basso continuo accompaniment, often using a keyboard",
            "Full orchestra only",
            "Unaccompanied chorus",
            "Organ solo"
        ],

        [
            "9",
            "Who helped codify opera seria?",
            "Pietro Metastasio",
            "Igor Stravinsky",
            "Thomas Weelkes",
            "Guido of Arezzo"
        ],

        [
            "9",
            "What is the usual da capo aria design?",
            "ABA",
            "ABCD",
            "ABACA",
            "Through-composed without return"
        ],

        [
            "9",
            "Where did George Frideric Handel's Giulio Cesare premiere in 1724?",
            "London",
            "Paris",
            "Venice",
            "Vienna"
        ],


        // ======================================
        // WEEK 10
        // Baroque Instrumental Music
        // ======================================

        [
            "10",
            "What follows the stately opening of a French overture?",
            "Fast imitative section",
            "Slow unaccompanied chant",
            "Spoken dialogue",
            "Silence"
        ],

        [
            "10",
            "Which instruments form the concertino of Johann Sebastian Bach's Brandenburg Concerto No. 5?",
            "Flute, violin and harpsichord",
            "Trumpet, horn and organ",
            "Oboe, bassoon and timpani",
            "Two violas and cello"
        ],

        [
            "10",
            "How many times is Bach's eight-measure C minor passacaglia theme repeated after its initial presentation?",
            "20",
            "4",
            "8",
            "12"
        ],

        [
            "10",
            "What is a musical sequence?",
            "Motif repeated at a different pitch level",
            "Return of a minuet",
            "A vocal solo in opera",
            "A change of meter only"
        ],

        [
            "10",
            "What is the literal sense of fugue?",
            "Flight or chase",
            "To dance",
            "To sing beautifully",
            "To return home"
        ],

        [
            "10",
            "What is a sarabande according to the suite lecture?",
            "Slow dance in three with accent on beat two",
            "Fast dance in two",
            "Unmeasured chant",
            "An orchestral prelude"
        ],


        // ======================================
        // WEEK 11
        // Medieval and Renaissance Music
        // ======================================

        [
            "11",
            "What was early church music intended to preserve?",
            "Sacred texts",
            "Instrumental dance",
            "Operatic spectacle",
            "Commercial sheet music"
        ],

        [
            "11",
            "What texture describes plainchant?",
            "Monophonic",
            "Homophonic accompaniment",
            "Four-part organum",
            "Imitative polyphony"
        ],

        [
            "11",
            "What helped develop solfeggio?",
            "Guido of Arezzo's use of Ut queant laxis",
            "Richard Wagner's Tristan chord",
            "George Gershwin's Rhapsody in Blue",
            "Johannes Brahms's Fourth Symphony"
        ],

        [
            "11",
            "Which intervals were consonances in early organum?",
            "Octave and fifth",
            "Minor second and tritone",
            "Major seventh and minor ninth",
            "Only thirds"
        ],

        [
            "11",
            "Who is associated with three- and four-voice organum?",
            "Pérotin",
            "Seikilos",
            "Thomas Weelkes",
            "George Frideric Handel"
        ],

        [
            "11",
            "What is florid organum?",
            "Elaborate upper voice over stationary tenor",
            "One unaccompanied melody",
            "A keyboard suite",
            "A da capo aria"
        ],

        [
            "11",
            "Which dates define the Renaissance in the lecture?",
            "1400–1600",
            "1600–1750",
            "1750–1820",
            "1820–1910"
        ],

        [
            "11",
            "Which mass texts remain the same in each service?",
            "Ordinary",
            "Proper",
            "Madrigal",
            "Recitative"
        ],

        [
            "11",
            "What is a defining feature of the English madrigal?",
            "Text painting",
            "Sprechstimme",
            "Orchestral ritornello",
            "Twelve-tone serialism"
        ],

        [
            "11",
            "Who composed As Vesta Was from Latmos Hill Descending?",
            "Thomas Weelkes",
            "Giovanni Pierluigi da Palestrina",
            "Pérotin",
            "Jean-Baptiste Lully"
        ],

        [
            "11",
            "Who is noted for highly chromatic madrigals?",
            "Carlo Gesualdo",
            "Guido of Arezzo",
            "Seikilos",
            "Jean-Baptiste Lully"
        ],

        [
            "11",
            "When was the Council of Trent?",
            "1545–1563",
            "1814–1815",
            "1870–1871",
            "1910–1912"
        ],


        // ======================================
        // WEEK 12
        // Impressionism and 20th-Century Music
        // ======================================

        [
            "12",
            "Which poet inspired Claude Debussy's Prelude to the Afternoon of a Faun?",
            "Stéphane Mallarmé",
            "Friedrich Schiller",
            "Ovid",
            "Ira Gershwin"
        ],

        [
            "12",
            "What does Impressionism elevate alongside other musical elements?",
            "Timbre",
            "Only functional cadences",
            "Only regular meter",
            "Only vocal virtuosity"
        ],

        [
            "12",
            "Who hired Igor Stravinsky to compose The Firebird?",
            "Serge Diaghilev",
            "King Ludwig II",
            "Paul Whiteman",
            "Nikolai Dahl"
        ],

        [
            "12",
            "What is the basis of Igor Stravinsky's The Firebird?",
            "Russian folk tale",
            "Greek tragedy",
            "Italian opera seria",
            "Medieval liturgy"
        ],

        [
            "12",
            "Which two features characterize Igor Stravinsky's The Rite of Spring?",
            "Static harmonies used as rhythm and asymmetrical rhythm",
            "Da capo form and coloratura",
            "Parallel organum and chant",
            "Minuet and trio"
        ],

        [
            "12",
            "How many songs comprise Arnold Schoenberg's Pierrot lunaire?",
            "21",
            "4",
            "12",
            "9"
        ],

        [
            "12",
            "Who commissioned Arnold Schoenberg's Pierrot lunaire?",
            "Albertine Zehme",
            "Cosima Liszt",
            "Clara Schumann",
            "Natalia Satina"
        ],

        [
            "12",
            "What is the central concern of Expressionism?",
            "Unfiltered inner unconscious expression",
            "Classical courtly restraint",
            "Commercial song publishing",
            "Liturgical textual preservation"
        ],

        [
            "12",
            "What is associated with neoclassicism in the lecture?",
            "Craft, form and balance",
            "Only medieval plainchant",
            "Only Italian opera",
            "Complete rejection of form"
        ],

        [
            "12",
            "What is associated with twentieth-century nationalism?",
            "Folk music as integral",
            "Only twelve-tone technique",
            "No cultural influence",
            "Only French overture"
        ]

    ]

};


// ==============================================
// PART 4: LECTURE FILES
// ==============================================
//
// These filenames correspond to the original
// lecture slides supplied in the HUMA1102 ZIP.
//
// Slide numbers are counted from the first slide,
// including the title slide.
// ==============================================

window.DATA.lectures = {

    W1P1: "Week 1 Part 1.pptx",
    W1P2: "Week 1 Part 2.pptx",

    W2P1: "Week 2 – Part 1.pptx",
    W2P2: "Week 2 - Part 2.pptx",

    W3P1: "Week 3 - Part 1.pptx",
    W3P2: "Week 3 - Part 2.pptx",

    W4: "Week 4.pptx",

    W5: "Week 5.pptx",

    W6P1: "Week 6 - Part 1.pptx",
    W6P2: "Week 6 - Part 2.pptx",

    W7: "Week 7.pptx",

    W8P1: "Week 8 - Part 1.pptx",
    W8P2: "Week 8 - Part 2.pptx",

    W9: "Week 9.pptx",

    W10P1: "Week 10 part 1.pptx",

    W11P1: "Week 11 - part 1.pptx",
    W11P2: "Week 11 part 2.pptx",

    W12: "HUMA1102 - Week 12.pptx"

};


// ==============================================
// PART 5: VOCABULARY REFERENCES
// ==============================================
//
// Format:
//
// "Vocabulary term": [
//     ["Lecture ID", "Slide numbers"]
// ]
//
// Multiple references are permitted.
//
// References point to relevant teaching material
// and examples, not necessarily a verbatim
// definition of the term.
// ==============================================

window.DATA.vocabReferences = {

    // ==========================================
    // GENERAL MUSICAL FUNDAMENTALS
    // ==========================================

    "Theme": [
        ["W2P1", "8"],
        ["W1P2", "6"]
    ],

    "Motif": [
        ["W2P1", "8"],
        ["W3P2", "14"]
    ],

    "Development": [
        ["W2P1", "9"],
        ["W6P1", "11"]
    ],

    "Temp tracks": [
        ["W2P1", "9"]
    ],

    "Tin Pan Alley": [
        ["W2P2", "3–4"]
    ],

    "Rhythm": [
        ["W1P2", "5"],
        ["W7", "5–6"]
    ],

    "Beat": [
        ["W1P2", "5"]
    ],

    "Meter": [
        ["W1P2", "5"],
        ["W7", "6"],
        ["W10P1", "12"]
    ],

    "Tempo": [
        ["W1P2", "5"],
        ["W10P1", "12"]
    ],

    "Melody": [
        ["W1P2", "6"],
        ["W10P1", "14"]
    ],

    "Contour": [
        ["W11P1", "14"]
    ],

    "Orchestration": [
        ["W1P2", "7"],
        ["W3P2", "14"]
    ],

    "Form": [
        ["W1P2", "8"],
        ["W10P1", "22"]
    ],

    "Interpretation": [
        ["W1P2", "11"],
        ["W3P2", "17"]
    ],

    "Concerto": [
        ["W10P1", "35–37"]
    ],

    "Virtuosity": [
        ["W3P1", "2"],
        ["W3P2", "3–6"],
        ["W4", "8"]
    ],


    // ==========================================
    // ROMANTIC MUSIC
    // ==========================================

    "Tone poem": [
        ["W3P2", "12"],
        ["W4", "10"]
    ],

    "Program music": [
        ["W4", "6"],
        ["W8P1", "4–6"]
    ],

    "Character piece": [
        ["W4", "7"]
    ],

    "Cultural nationalism": [
        ["W4", "2–4"],
        ["W5", "4"],
        ["W8P1", "2"]
    ],

    "Mazurka": [
        ["W4", "5–7"]
    ],

    "Polonaise": [
        ["W4", "5–7"]
    ],

    "Nocturne": [
        ["W4", "5–7"],
        ["W12", "31"]
    ],

    "Arpeggio": [],

    "Idée fixe": [
        ["W5", "14–19"]
    ],

    "Congress of Vienna": [
        ["W5", "2"]
    ],

    "French Revolution": [
        ["W5", "2"]
    ],

    "Romanticism": [
        ["W1P1", "10"],
        ["W5", "3–6"],
        ["W8P1", "2"]
    ],

    "Cyclicism": [
        ["W8P1", "11"]
    ],


    // ==========================================
    // CLASSICAL MUSIC AND MUSICAL FORM
    // ==========================================

    "Sonata": [
        ["W6P1", "12"],
        ["W6P2", "18"]
    ],

    "Sonata form": [
        ["W6P1", "11–12"],
        ["W6P2", "10"]
    ],

    "Exposition": [
        ["W6P1", "11–12"],
        ["W10P1", "28"]
    ],

    "Recapitulation": [
        ["W6P1", "11–12"]
    ],

    "Coda": [
        ["W6P1", "11–12"]
    ],

    "Cadenza": [
        ["W9", "20"]
    ],

    "Cadence": [
        ["W6P1", "11–12"],
        ["W8P2", "7"]
    ],

    "Enlightenment": [
        ["W6P1", "3–4"]
    ],

    "Lyricism": [
        ["W6P1", "5"],
        ["W10P1", "14"]
    ],

    "Rondo": [
        ["W6P1", "6–8"]
    ],

    "Minuet and trio": [
        ["W6P1", "6"],
        ["W6P1", "9"]
    ],

    "Theme and variations": [
        ["W6P1", "6–7"],
        ["W6P2", "15"]
    ],

    "Scherzo": [
        ["W6P2", "16"]
    ],

    "Symphony": [
        ["W6P2", "9–17"],
        ["W8P1", "3–5"]
    ],


    // ==========================================
    // MUSIC THEORY
    // ==========================================

    "Tonic": [
        ["W7", "19"],
        ["W7", "27"]
    ],

    "Dominant": [
        ["W7", "19"],
        ["W7", "27"]
    ],

    "Diatonic": [
        ["W7", "21–25"]
    ],

    "Modulation": [
        ["W6P1", "11–12"],
        ["W7", "27–28"]
    ],

    "Transition": [
        ["W6P1", "11–12"],
        ["W10P1", "28"]
    ],

    "Episode": [
        ["W10P1", "28–29"],
        ["W10P1", "33"]
    ],

    "Interval": [
        ["W7", "14–16"]
    ],

    "Triad": [
        ["W7", "20–25"]
    ],

    "Harmony": [
        ["W7", "20–28"],
        ["W12", "17–18"]
    ],

    "Chamber music": [
        ["W10P1", "34"]
    ],


    // ==========================================
    // OPERA
    // ==========================================

    "Aria": [
        ["W9", "18"]
    ],

    "Recitative": [
        ["W9", "9"],
        ["W9", "19"]
    ],

    "Bel canto": [
        ["W8P2", "4"]
    ],

    "Prelude": [
        ["W8P2", "4"],
        ["W8P2", "7"]
    ],

    "Overture": [
        ["W10P1", "15–20"]
    ],

    "French overture": [
        ["W10P1", "15–20"]
    ],

    "Fugue": [
        ["W10P1", "27–33"]
    ],

    "Humanism": [
        ["W9", "2"],
        ["W11P1", "4"]
    ],

    "Florentine Camerata": [
        ["W9", "2–3"]
    ],

    "Patronage": [
        ["W11P2", "18"],
        ["W9", "14"]
    ],

    "Da capo": [
        ["W9", "16"],
        ["W9", "20"]
    ],

    "Ornamentation": [
        ["W9", "20"]
    ],

    "Coloratura": [
        ["W9", "20"],
        ["W8P2", "4"]
    ],

    "Castrato": [
        ["W9", "21"]
    ],


    // ==========================================
    // BAROQUE MUSIC
    // ==========================================

    "Doctrine of affections": [
        ["W10P1", "5–6"]
    ],

    "Imitation": [
        ["W11P2", "8–10"],
        ["W10P1", "28"]
    ],

    "Counterpoint": [
        ["W10P1", "27–33"]
    ],

    "Polyphonic": [
        ["W11P2", "8–10"],
        ["W11P1", "29–32"]
    ],

    "Homophonic": [
        ["W11P2", "8"]
    ],

    "Dynamics": [
        ["W10P1", "13"],
        ["W11P2", "19"]
    ],

    "Concertino": [
        ["W10P1", "13"],
        ["W10P1", "36–37"]
    ],

    "Ripieno": [
        ["W10P1", "13"],
        ["W10P1", "36–37"]
    ],


    // ==========================================
    // ANTIQUITY AND MEDIEVAL MUSIC
    // ==========================================

    "Theocratic": [
        ["W11P1", "8–10"]
    ],

    "Church modes": [
        ["W11P1", "11–17"]
    ],

    "Neume": [
        ["W11P1", "11"]
    ],

    "Organum": [
        ["W11P1", "24–32"]
    ],


    // ==========================================
    // RENAISSANCE MUSIC
    // ==========================================

    "Renaissance": [
        ["W1P1", "7"],
        ["W11P2", "2–4"]
    ],

    "Protestant Reformation": [
        ["W11P2", "2"]
    ],

    "Mass": [
        ["W11P2", "4–7"]
    ],

    "Madrigal": [
        ["W11P2", "11–14"],
        ["W11P2", "17"]
    ],

    "Text painting": [
        ["W11P2", "11–13"],
        ["W9", "10"]
    ],


    // ==========================================
    // IMPRESSIONISM AND 20TH-CENTURY MUSIC
    // ==========================================

    "Impressionism": [
        ["W12", "12–18"]
    ],

    "Expressionism": [
        ["W12", "22–28"],
        ["W12", "30"]
    ],

    "Post-tonal": [
        ["W1P1", "11"],
        ["W12", "29–30"]
    ],

    "Asymmetrical rhythm": [
        ["W12", "20–21"]
    ],

    "Consonance": [
        ["W11P1", "24–25"],
        ["W12", "21"]
    ],

    "Dissonance": [
        ["W8P2", "7"],
        ["W12", "18–21"]
    ],

    "Monody": [
        ["W9", "3"],
        ["W9", "9"]
    ],

    "Sprechstimme": [
        ["W12", "27–28"]
    ],

    "Leitmotif": [
        ["W8P2", "6–7"]
    ],

    "Passacaglia": [
        ["W10P1", "23–24"],
        ["W10P1", "38"],
        ["W8P1", "5"]
    ],

    "Ritornello": [
        ["W10P1", "36–37"]
    ],

    "Cantus firmus": [
        ["W11P2", "5–7"]
    ],

    "Plainchant": [
        ["W11P1", "14"],
        ["W11P2", "5"]
    ],

    "Gesamtkunstwerk": [
        ["W8P2", "5"]
    ],

    "Doctrine of Ethos": [
        ["W11P1", "5"]
    ]

};


// ==============================================
// PART 6: THEORY QUESTION REFERENCES
// ==============================================
//
// Format:
//
// "Week": [
//     Reference for first question,
//     Reference for second question,
//     ...
// ]
//
// The order matches the questions within each
// week in your existing facts array.
//
// An empty array indicates that an exact
// supporting slide has not been verified.
// ==============================================

window.DATA.factReferences = {

    // ==========================================
    // WEEK 1
    // ==========================================

    "1": [

        // Three tools of musical form
        [["W1P2", "8"]],

        // Baroque dates
        [["W1P1", "8"]],

        // Classical dates
        [["W1P1", "9"]],

        // Romantic dates
        [["W1P1", "10"]]

    ],


    // ==========================================
    // WEEK 2
    // ==========================================

    "2": [

        // Opening of Rhapsody in Blue
        [["W2P2", "7"]],

        // Commissioned by Paul Whiteman
        [["W2P2", "7"]],

        // Orchestrated by Ferde Grofé
        [["W2P2", "7"]],

        // Taxi horns in An American in Paris
        [["W2P2", "9"]],

        // Ira Gershwin
        [["W2P2", "10"]]

    ],


    // ==========================================
    // WEEK 3
    // ==========================================

    "3": [

        // Nikolai Dahl
        [["W3P1", "7–8"]],

        // Bell-like piano chords
        [["W3P1", "9"]],

        // E major second movement
        [["W3P1", "10"]]

    ],


    // ==========================================
    // WEEK 7
    // ==========================================

    "7": [

        // Dominant scale degree
        [["W7", "19"], ["W7", "27"]],

        // Tonic
        [["W7", "19"], ["W7", "27"]]

    ],


    // ==========================================
    // WEEK 8
    // ==========================================

    "8": [

        // Brahms and the Schumanns
        [["W8P1", "4–5"]],

        // Liszt and Wagner
        [["W8P1", "4"], ["W8P1", "6"]],

        // Schiller's Ode to Joy
        [["W8P1", "3"]],

        // Brahms Symphony No. 4 Passacaglia
        [["W8P1", "5"]],

        // Société Nationale de Musique
        [["W8P1", "9"]],

        // Saint-Saëns and Classical clarity
        [["W8P1", "11"]],

        // César Franck and cyclic form
        [["W8P1", "11"]],

        // La traviata, 1853
        [["W8P2", "3–4"]],

        // Cabaletta
        [["W8P2", "4"]],

        // Tristan chord and deferred resolution
        [["W8P2", "7"]],

        // Wagner's transforming leitmotifs
        [["W8P2", "7"]],

        // King Ludwig II and Bayreuth
        [["W8P2", "5"]]

    ],


    // ==========================================
    // WEEK 9
    // ==========================================

    "9": [

        // Palace of Giovanni Bardi
        [["W9", "2"]],

        // Jacopo Peri and Dafne
        [],

        // L'Orfeo premiere in 1607
        [["W9", "5"]],

        // Alessandro Striggio
        [["W9", "5"]],

        // Natural declamation
        [["W9", "3"]],

        // Stile rappresentativo
        [["W9", "9–10"]],

        // Secco recitative
        [["W9", "19"]],

        // Pietro Metastasio
        [["W9", "16"]],

        // Da capo aria form
        [["W9", "16"], ["W9", "20"]],

        // Giulio Cesare premiere in London
        [["W9", "17"]]

    ],


    // ==========================================
    // WEEK 10
    // ==========================================

    "10": [

        // Fast section of French overture
        [["W10P1", "15–16"]],

        // Brandenburg Concerto No. 5 concertino
        [["W10P1", "37"]],

        // Bach's Passacaglia, 20 repetitions
        [["W10P1", "24"]],

        // Musical sequence
        [["W10P1", "28–29"]],

        // Literal meaning of fugue
        [],

        // Sarabande
        [["W10P1", "38"]]

    ],


    // ==========================================
    // WEEK 11
    // ==========================================

    "11": [

        // Purpose of early church music
        [["W11P1", "9–10"]],

        // Monophonic plainchant
        [["W11P1", "14"]],

        // Guidonian Hand and Ut queant laxis
        [["W11P1", "15–16"]],

        // Consonant octave and fifth
        [["W11P1", "24–25"]],

        // Pérotin
        [["W11P1", "29–32"]],

        // Florid organum
        [["W11P1", "27"]],

        // Renaissance dates
        [["W11P2", "2"]],

        // Ordinary of the Mass
        [["W11P2", "5–6"]],

        // English madrigal and text painting
        [["W11P2", "11–13"]],

        // Thomas Weelkes
        [["W11P2", "12–13"]],

        // Carlo Gesualdo and chromaticism
        [["W11P2", "14–15"]],

        // Council of Trent
        [["W11P2", "4"]]

    ],


    // ==========================================
    // WEEK 12
    // ==========================================

    "12": [

        // Stéphane Mallarmé
        [["W12", "16"]],

        // Impressionism and timbre
        [["W12", "13–18"]],

        // Serge Diaghilev
        [["W12", "20"]],

        // Russian folk tale
        [["W12", "20"]],

        // The Rite of Spring characteristics
        [["W12", "21"]],

        // Pierrot Lunaire, 21 songs
        [["W12", "27"]],

        // Albertine Zehme
        [["W12", "27"]],

        // Expressionism and the unconscious
        [["W12", "22"], ["W12", "30"]],

        // Neoclassicism
        [["W12", "31"]],

        // Twentieth-century nationalism
        [["W12", "33"]]

    ]

};


// ==============================================
// PART 7: REFERENCE LOOKUP FUNCTIONS
// ==============================================


// Convert reference codes into readable objects.

window.DATA.resolveReferences = function (references) {

    return (references || []).map(
        ([lectureId, slides]) => ({

            lectureId: lectureId,

            lecture:
                window.DATA.lectures[lectureId]
                || lectureId,

            slides: slides

        })
    );

};


// Get references for a vocabulary term.

window.DATA.getVocabReferences = function (term) {

    const references =
        window.DATA.vocabReferences[term] || [];

    return window.DATA.resolveReferences(references);

};


// Get references for a theory question.
//
// factIndex is the index of the question
// in the original DATA.facts array.

window.DATA.getFactReferences = function (factIndex) {

    const fact = window.DATA.facts[factIndex];

    if (!fact) {
        return [];
    }

    const week = String(fact[0]);

    // Find this question's position within its week.

    const indexWithinWeek = window.DATA.facts
        .slice(0, factIndex)
        .filter(item => String(item[0]) === week)
        .length;

    const references =
        window.DATA.factReferences[week]?.[
            indexWithinWeek
        ] || [];

    return window.DATA.resolveReferences(references);

};
