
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


// ==============================================
// PART 8: EXPANDED THEORY QUESTION BANK
// ==============================================
//
// Append this AFTER the existing data.js content.
//
// Format for each question:
//
// [
//     Lecture ID,
//     Slide number(s),
//     Question,
//     Correct answer,
//     Incorrect answer 1,
//     Incorrect answer 2,
//     Incorrect answer 3
// ]
//
// Correct answer must always be listed first.
// app.js automatically shuffles the options.
//
// ==============================================

(() => {

    const D = window.DATA;

    // Prevent accidental duplicate installation.

    if (D.expandedTheoryV1) {
        return;
    }


    const additionalQuestions = [

        // ======================================
        // WEEK 1
        // Introduction and Musical Fundamentals
        // ======================================

        ["W1P1", "2–4", "What is a fundamental characteristic of music?", "Organized sound", "Sound without any organization", "Written poetry only", "Instrumental virtuosity only"],

        ["W1P1", "3", "Which instrument is associated with Chinese classical music?", "Guqin", "Harpsichord", "French horn", "Pipe organ"],

        ["W1P1", "7", "Which historical period immediately precedes the Baroque period?", "Renaissance", "Romantic", "Classical", "Post-tonal"],

        ["W1P1", "11", "Which musical development is associated with the twentieth century?", "Post-tonal music", "The invention of organum", "The emergence of opera", "The invention of the madrigal"],

        ["W1P2", "2–4", "What is an important aspect of active listening?", "Paying attention to musical structure and context", "Listening only to background music", "Ignoring changes in musical material", "Focusing exclusively on the composer's biography"],

        ["W1P2", "5", "Which musical element refers to the grouping of beats?", "Meter", "Tempo", "Melody", "Harmony"],

        ["W1P2", "7", "What aspect of music is demonstrated by Britten's Young Person's Guide to the Orchestra?", "Instrumentation and orchestral colour", "Medieval notation", "Da capo aria", "Twelve-tone serialism"],

        ["W1P2", "11", "Which three parties are involved in the musical communication process?", "Composer, interpreter and audience", "Composer, publisher and conductor only", "Singer, dancer and actor", "Soloist, concertino and ripieno"],


        // ======================================
        // WEEK 2
        // Film Music and George Gershwin
        // ======================================

        ["W2P1", "3–5", "Which composer is closely associated with the films of Steven Spielberg and George Lucas?", "John Williams", "Ennio Morricone", "George Gershwin", "Franz Liszt"],

        ["W2P1", "6–7", "Which composer is associated with the Dollars trilogy of Western films?", "Ennio Morricone", "John Williams", "Claude Debussy", "Sergei Rachmaninoff"],

        ["W2P1", "8", "What is the difference between a theme and a motif?", "A theme is a more complete musical idea, while a motif is a shorter musical fragment", "A theme is always rhythmic, while a motif is always harmonic", "A motif must be longer than a theme", "There is no possible distinction"],

        ["W2P1", "9", "What are temp tracks used for?", "Providing temporary musical references during film production", "Preserving medieval manuscripts", "Tuning orchestral instruments", "Recording the final concert performance"],

        ["W2P1", "10", "Which Wagner composition is famously associated with film music?", "Ride of the Valkyries", "Tristan und Isolde Prelude", "Parsifal Prelude", "Siegfried Idyll"],

        ["W2P2", "3–4", "What was Tin Pan Alley?", "A centre of commercial sheet-music publishing in New York", "A Parisian opera house", "A German orchestral society", "A medieval monastery"],

        ["W2P2", "3–4", "What was Gershwin's early occupation in the music industry?", "Song plugger", "Church organist", "Opera conductor", "Violin maker"],

        ["W2P2", "4–6", "Which musical influences are central to Gershwin's style?", "Jazz, blues and Western classical traditions", "Gregorian chant and parallel organum", "Serialism and electronic music", "Only traditional French opera"],

        ["W2P2", "7", "In which year did Rhapsody in Blue premiere?", "1924", "1913", "1935", "1897"],

        ["W2P2", "7", "Where did Rhapsody in Blue premiere?", "Aeolian Hall in New York", "Bayreuth Festspielhaus", "Paris Conservatoire", "Vienna State Opera"],

        ["W2P2", "9", "What is the genre of An American in Paris?", "Tone poem", "Da capo aria", "Fugue", "String quartet"],

        ["W2P2", "11", "Which Gershwin work is an American opera?", "Porgy and Bess", "Rhapsody in Blue", "An American in Paris", "Swanee"],

        ["W2P2", "11", "Which famous song comes from Porgy and Bess?", "Summertime", "Swanee", "I Got Rhythm", "Someone to Watch Over Me"],


        // ======================================
        // WEEK 3 PART 1
        // Sergei Rachmaninoff
        // ======================================

        ["W3P1", "2–5", "Sergei Rachmaninoff is primarily associated with which musical tradition?", "Russian late Romanticism", "French Impressionism", "Italian Renaissance music", "German Expressionism"],

        ["W3P1", "5", "Which early opera by Rachmaninoff attracted Tchaikovsky's attention?", "Aleko", "The Firebird", "Boris Godunov", "Eugene Onegin"],

        ["W3P1", "6–7", "Which event contributed to Rachmaninoff's creative crisis?", "The unsuccessful premiere of his First Symphony", "The premiere of his Second Piano Concerto", "His appointment in New York", "The composition of Aleko"],

        ["W3P1", "8", "To whom did Rachmaninoff dedicate his Second Piano Concerto?", "Nikolai Dahl", "Pyotr Ilyich Tchaikovsky", "Alexander Glazunov", "Franz Liszt"],

        ["W3P1", "9", "What is the main key of Rachmaninoff's Second Piano Concerto?", "C minor", "E minor", "D major", "G minor"],

        ["W3P1", "9–11", "How many movements does Rachmaninoff's Second Piano Concerto contain?", "Three", "Four", "Five", "Two"],

        ["W3P1", "10", "What is the tempo marking of the second movement of Rachmaninoff's Second Piano Concerto?", "Adagio sostenuto", "Allegro con brio", "Presto", "Molto allegro"],

        ["W3P1", "11", "What is the tempo marking of the final movement of Rachmaninoff's Second Piano Concerto?", "Allegro scherzando", "Adagio sostenuto", "Largo", "Andante cantabile"],

        ["W3P1", "13", "Which popular song was influenced by the second movement of Rachmaninoff's Second Piano Concerto?", "All by Myself", "Summertime", "Swanee", "Ode to Joy"],

        ["W3P1", "16–17", "What happened to Rachmaninoff following the Russian Revolution?", "He left Russia and developed an international career as a touring pianist", "He became the director of the Ballets Russes", "He abandoned musical performance permanently", "He became a French opera composer"],

        ["W3P1", "18–19", "Which combination best describes Rachmaninoff's mature style?", "Lyricism, orchestral colour and virtuosity", "Strict medieval chant", "Atonal speech-voice technique", "Only repetitive dance rhythms"],


        // ======================================
        // WEEK 3 PART 2
        // Franz Liszt
        // ======================================

        ["W3P2", "4", "Which violin virtuoso inspired Liszt's revolutionary piano technique?", "Niccolò Paganini", "Antonio Vivaldi", "Johann Sebastian Bach", "Jean-Baptiste Lully"],

        ["W3P2", "5–6", "What was Lisztomania?", "Intense public fascination with Liszt's performances", "A compositional system based on twelve tones", "A French opera reform movement", "A method of musical notation"],

        ["W3P2", "6", "Which concert format did Liszt help establish?", "The solo piano recital", "The medieval mass", "The concerto grosso", "The da capo aria"],

        ["W3P2", "7–9", "Which composer is contrasted with Liszt through inward lyricism and character pieces?", "Robert Schumann", "Igor Stravinsky", "George Frideric Handel", "Richard Strauss"],

        ["W3P2", "11–12", "Which orchestral genre did Liszt help establish?", "Symphonic poem", "Concerto grosso", "Four-voice organum", "Opera seria"],

        ["W3P2", "12", "Which work by Liszt is a symphonic poem?", "Les Préludes", "The Well-Tempered Clavier", "Pierrot lunaire", "The Magic Flute"],

        ["W3P2", "13", "Which work by Liszt explores dramatic character portraits?", "Faust Symphony", "Organ Symphony", "Resurrection Symphony", "New World Symphony"],

        ["W3P2", "14", "What is thematic transformation?", "Changing the character of a theme while maintaining its musical identity", "Replacing every theme with an unrelated melody", "Repeating a melody without alteration", "Using only one unchanging rhythm"],

        ["W3P2", "15–17", "Besides composing and performing, what were important aspects of Liszt's legacy?", "Conducting, teaching and promoting new music", "Developing Gregorian chant", "Inventing the castrato tradition", "Reforming medieval notation"],

        ["W3P2", "17", "What did Liszt emphasize in his teaching?", "Interpretation, expression and artistic independence", "Mechanical repetition without interpretation", "Identical performances by every student", "Avoiding expressive differences"],


        // ======================================
        // WEEK 4
        // Romantic Nationalism
        // ======================================

        ["W4", "2–4", "What is a central aim of musical nationalism?", "Expressing national cultural identity through music", "Eliminating regional musical traditions", "Removing all folk influences", "Standardizing all national styles"],

        ["W4", "2–4", "Which materials are commonly used in nationalist music?", "Folk melodies, dances, legends and national history", "Only mathematical pitch systems", "Only Latin liturgical texts", "Only abstract twelve-tone rows"],

        ["W4", "2–4", "Which statement about musical nationalism is most accurate?", "It can express cultural pride but may also encourage exclusion", "It always eliminates cultural differences", "It is unrelated to politics and identity", "It requires the use of identical national anthems"],

        ["W4", "5", "Which country is most strongly associated with Chopin's musical identity?", "Poland", "France", "Germany", "Italy"],

        ["W4", "5–7", "Which two genres are associated with Chopin's Polish national identity?", "Mazurka and polonaise", "Fugue and passacaglia", "Sarabande and gigue", "Aria and recitative"],

        ["W4", "5–7", "Which instrument dominates Chopin's compositions?", "Piano", "Violin", "Flute", "Harpsichord"],

        ["W4", "6", "What distinguishes program music from absolute music?", "Program music refers to an extra-musical story, image or idea", "Program music must contain lyrics", "Absolute music always describes a narrative", "Program music cannot use musical forms"],

        ["W4", "7", "What is a character piece?", "A short instrumental composition expressing a mood or scene", "A complete multi-act opera", "A large choral mass", "A multi-movement concerto grosso"],

        ["W4", "7", "What does rubato describe?", "Expressive flexibility of musical timing", "A permanent change of key", "A fixed rhythmic pattern", "A repeated bass melody"],

        ["W4", "8", "Which work exemplifies Liszt's Hungarian musical influences?", "Hungarian Rhapsody No. 2", "Rhapsody in Blue", "Symphonie fantastique", "The Moldau"],

        ["W4", "8", "Which city became an important centre of Liszt's conducting and advocacy?", "Weimar", "Bayreuth", "London", "St Petersburg"],

        ["W4", "9", "Dvořák was born in which historical region?", "Bohemia", "Bavaria", "Normandy", "Tuscany"],

        ["W4", "9", "Which composer helped Dvořák gain international recognition?", "Johannes Brahms", "Richard Wagner", "Claude Debussy", "Arnold Schoenberg"],

        ["W4", "9", "Which Dvořák symphony is associated with his American period?", "Symphony No. 9, From the New World", "Symphony No. 2, Resurrection", "Symphony No. 3, Organ", "Symphony No. 6, Pastoral"],

        ["W4", "9", "Which institution did Dvořák direct in New York?", "National Conservatory of Music", "Juilliard School", "Metropolitan Opera", "New York Philharmonic"],

        ["W4", "10", "How many movements does a typical symphonic poem contain?", "One", "Two", "Four", "Five"],

        ["W4", "10–11", "Who composed The Moldau as part of Má vlast?", "Bedřich Smetana", "Antonín Dvořák", "Edvard Grieg", "Jean Sibelius"],

        ["W4", "11", "Which composer is associated with Norwegian nationalism and Peer Gynt?", "Edvard Grieg", "Jean Sibelius", "Modest Mussorgsky", "Franz Liszt"],

        ["W4", "11", "Who composed Finlandia?", "Jean Sibelius", "Edvard Grieg", "Bedřich Smetana", "Ottorino Respighi"],

        ["W4", "11", "Who composed Pictures at an Exhibition?", "Modest Mussorgsky", "Nikolai Rimsky-Korsakov", "Antonín Dvořák", "Camille Saint-Saëns"],

        ["W4", "11", "Which composer is associated with The Pines of Rome and The Fountains of Rome?", "Ottorino Respighi", "Giuseppe Verdi", "Giacomo Puccini", "Claudio Monteverdi"],

        ["W4", "11", "Who composed Scheherazade?", "Nikolai Rimsky-Korsakov", "Sergei Rachmaninoff", "Modest Mussorgsky", "Igor Stravinsky"],


        // ======================================
        // WEEK 5
        // Romanticism and Hector Berlioz
        // ======================================

        ["W5", "2", "When did the French Revolution begin?", "1789", "1815", "1830", "1871"],

        ["W5", "2", "Which diplomatic event followed the Napoleonic period?", "Congress of Vienna", "Council of Trent", "Edict of Milan", "Treaty of Versailles"],

        ["W5", "3–4", "Which four major trends are identified in the Romanticism lecture?", "Extreme emotion, cultural identity, the sublime and the macabre", "Reason, symmetry, proportion and restraint", "Meter, tempo, melody and orchestration", "Serialism, electronic music, minimalism and chance"],

        ["W5", "4", "What does the sublime refer to in Romantic aesthetics?", "Overwhelming natural power, grandeur and awe", "The rejection of emotion", "Strict musical symmetry", "A small comic dance"],

        ["W5", "4", "What does the macabre emphasize?", "Death, horror and supernatural imagery", "Only comedy and entertainment", "Scientific rationality", "Courtly elegance"],

        ["W5", "5", "How is the Romantic hero often characterized?", "Sensitive, alienated and uncompromising", "Emotionally detached and strictly conventional", "Obedient to all social expectations", "Concerned exclusively with scientific observation"],

        ["W5", "6", "Which subject is characteristic of Romantic artistic expression?", "Nature, fantasy and subjective experience", "The elimination of imagination", "Commercial song publishing only", "Strictly abstract mathematical thought"],

        ["W5", "7", "Who wrote Frankenstein?", "Mary Shelley", "Jane Austen", "Charlotte Brontë", "Emily Brontë"],

        ["W5", "11–12", "What career was Berlioz originally expected to pursue?", "Medicine", "Law", "Architecture", "Engineering"],

        ["W5", "13", "Which actress inspired Berlioz's Symphonie fantastique?", "Harriet Smithson", "Clara Schumann", "Cosima Wagner", "Albertine Zehme"],

        ["W5", "13", "Which major composition prize did Berlioz win in 1830?", "Prix de Rome", "Pulitzer Prize", "Nobel Prize", "Austrian State Stipend"],

        ["W5", "14", "In which year did Symphonie fantastique premiere?", "1830", "1824", "1853", "1876"],

        ["W5", "14", "How many movements does Symphonie fantastique contain?", "Five", "Four", "Three", "Six"],

        ["W5", "14–15", "What does the idée fixe represent in Symphonie fantastique?", "The beloved woman and the artist's obsession", "A national military anthem", "A medieval church mode", "An unrelated folk dance"],

        ["W5", "15", "What is the first movement of Symphonie fantastique called?", "Reveries – Passions", "A Ball", "Scene in the Country", "March to the Scaffold"],

        ["W5", "16", "Which dance characterizes the second movement of Symphonie fantastique?", "Waltz", "Mazurka", "Sarabande", "Gigue"],

        ["W5", "17", "Which musical imagery characterizes Scene in the Country?", "Shepherd calls and distant thunder", "A royal fanfare and ceremonial procession", "A grotesque witches' dance", "A virtuosic operatic aria"],

        ["W5", "18", "Which movement of Symphonie fantastique depicts an imagined execution?", "March to the Scaffold", "A Ball", "Reveries – Passions", "Scene in the Country"],

        ["W5", "18", "What happens to the idée fixe near the end of March to the Scaffold?", "It briefly returns before being abruptly interrupted", "It disappears from the entire movement", "It becomes an unaccompanied fugue", "It develops into a peaceful final chorale"],

        ["W5", "19", "Which traditional chant appears in the final movement of Symphonie fantastique?", "Dies irae", "Ut queant laxis", "Viderunt omnes", "Kyrie eleison"],

        ["W5", "19", "How is the idée fixe transformed in Dream of a Witches' Sabbath?", "Into a grotesque dance-like melody", "Into a solemn unaltered love theme", "Into a Classical minuet", "Into a silent pause"],


        // ======================================
        // WEEK 6 PART 1
        // Classical Period and Musical Forms
        // ======================================

        ["W6P1", "3–4", "Which intellectual movement influenced Classical-period aesthetics?", "The Enlightenment", "Expressionism", "Surrealism", "Medieval Scholasticism"],

        ["W6P1", "3–5", "Which qualities characterize Classical musical aesthetics?", "Clarity, balance, proportion and intelligibility", "Uncontrolled dissonance and fragmentation", "Extreme irregularity without formal organization", "Exclusive dependence on religious chant"],

        ["W6P1", "4", "What social change influenced musical life during the Classical period?", "Growth of public musical culture beyond traditional court patronage", "Disappearance of public concerts", "A return to exclusive medieval church control", "The disappearance of professional composers"],

        ["W6P1", "5", "What is lyricism?", "Songlike melodic expression", "Strict rhythmic repetition", "Unrelated chord progressions", "Complex instrumental scoring alone"],

        ["W6P1", "6–7", "Which form presents a theme followed by successive transformations?", "Theme and variations", "Rondo", "Sonata form", "French overture"],

        ["W6P1", "7", "Which Mozart work demonstrates theme and variations?", "Twelve Variations on Ah vous dirai-je, Maman, K.265", "Symphony No. 40, Movement III", "Requiem", "The Magic Flute"],

        ["W6P1", "6–8", "Which formal pattern is characteristic of a rondo?", "ABACA", "ABA only", "AB without return", "ABCD without repetition"],

        ["W6P1", "8", "Which Beethoven work is used as an example of rondo form?", "Rondo a capriccio, Op.129", "Symphony No. 9 finale", "Missa solemnis", "Symphony No. 3"],

        ["W6P1", "9", "What is the overall structure of a minuet and trio?", "Minuet – Trio – Minuet", "Exposition – Development – Recapitulation", "Theme – Variation – Cadenza", "Recitative – Aria – Chorus"],

        ["W6P1", "11", "What are the three principal sections of sonata form?", "Exposition, development and recapitulation", "Introduction, aria and chorus", "Minuet, trio and scherzo", "Prelude, fugue and passacaglia"],

        ["W6P1", "11", "What is the function of the exposition in sonata form?", "Presenting principal themes and contrasting key areas", "Concluding the entire work", "Repeating every theme in the tonic", "Presenting only a final cadence"],

        ["W6P1", "11", "What is the primary purpose of the development section?", "Transforming themes through fragmentation, modulation and contrast", "Presenting the main theme for the first time", "Ending the work without thematic return", "Repeating the exposition without any changes"],

        ["W6P1", "11–12", "What normally happens in the recapitulation?", "Principal thematic material returns with tonal resolution toward the home key", "All themes appear in unrelated keys", "The music introduces exclusively new material", "The development is repeated unchanged"],

        ["W6P1", "11", "What is the function of a bridge or transition in sonata form?", "Connecting thematic areas and often modulating", "Replacing the entire exposition", "Ending the composition immediately", "Providing an unrelated vocal solo"],

        ["W6P1", "11–12", "What is a coda?", "A concluding section following the main formal structure", "The opening thematic section", "The first modulation", "The contrasting trio"],

        ["W6P1", "12", "Which Mozart piano sonata is used to demonstrate sonata form?", "Piano Sonata No. 8 in A minor, K.310", "Piano Sonata No. 16 in C major, K.545", "Piano Sonata No. 11 in A major, K.331", "Piano Sonata No. 14 in C minor, K.457"],


        // ======================================
        // WEEK 6 PART 2
        // Mozart, Beethoven and Harmony
        // ======================================

        ["W6P2", "2", "Where was Wolfgang Amadeus Mozart born?", "Salzburg", "Bonn", "Leipzig", "Weimar"],

        ["W6P2", "2", "Who was Mozart's father and early music teacher?", "Leopold Mozart", "Joseph Haydn", "Johann Sebastian Bach", "Antonio Salieri"],

        ["W6P2", "3", "What major professional change occurred in Mozart's career in 1781?", "He left his Salzburg appointment and pursued a freelance career in Vienna", "He became director of the Paris Opera", "He retired from composing", "He joined the Ballets Russes"],

        ["W6P2", "4", "Which composition was left unfinished at Mozart's death?", "Requiem", "Symphony No. 40", "The Magic Flute", "Piano Sonata K.310"],

        ["W6P2", "4", "Which opera did Mozart complete during his final year?", "The Magic Flute", "Tristan und Isolde", "La traviata", "Giulio Cesare"],

        ["W6P2", "5–6", "What is the key of Mozart's Symphony No. 40, K.550?", "G minor", "C minor", "D minor", "E minor"],

        ["W6P2", "6", "Which form is used in the first movement of Mozart's Symphony No. 40?", "Sonata form", "Passacaglia", "Da capo aria", "French overture"],

        ["W6P2", "6", "Which dance form is used in the third movement of Mozart's Symphony No. 40?", "Minuet and trio", "Waltz", "Mazurka", "Sarabande"],

        ["W6P2", "7–8", "Which harmonic function provides a sense of home and stability?", "Tonic", "Dominant", "Leading tone", "Chromatic mediant"],

        ["W6P2", "8", "Which chord progression represents an authentic cadence?", "V–I", "IV–I", "V–vi", "I–V"],

        ["W6P2", "8", "Which chord progression represents a plagal cadence?", "IV–I", "V–I", "V–vi", "I–V"],

        ["W6P2", "8", "Which chord progression represents a deceptive cadence in a major key?", "V–vi", "V–I", "IV–I", "I–V"],

        ["W6P2", "8", "What characterizes a half cadence?", "It ends on the dominant", "It must end on the tonic", "It always ends on the submediant", "It avoids tonal harmony entirely"],

        ["W6P2", "9", "What is the typical function of the second movement of a Classical symphony?", "A slower lyrical contrast", "The opening fast sonata movement", "A compulsory fugue", "A fast closing rondo"],

        ["W6P2", "9", "Which form is commonly associated with the third movement of Classical symphonies?", "Minuet and trio", "Da capo aria", "Passacaglia", "French overture"],

        ["W6P2", "9", "Which form commonly appears in the finale of a Classical symphony?", "Rondo or sonata form", "Gregorian chant", "Parallel organum", "Recitative"],

        ["W6P2", "10", "What is the famous rhythmic motif of Beethoven's Fifth Symphony?", "Short–short–short–long", "Long–short–long–short", "Short–long–long–long", "Four identical long notes"],

        ["W6P2", "10", "What is the opening key of Beethoven's Fifth Symphony?", "C minor", "D minor", "E minor", "G minor"],

        ["W6P2", "10", "In which key does the contrasting second theme of the Fifth Symphony's first-movement exposition appear?", "E-flat major", "C major", "G minor", "F-sharp minor"],

        ["W6P2", "11", "Where was Beethoven born?", "Bonn", "Vienna", "Salzburg", "Berlin"],

        ["W6P2", "12", "Which major composer taught Beethoven after he moved to Vienna?", "Joseph Haydn", "Johann Sebastian Bach", "Franz Liszt", "Richard Wagner"],

        ["W6P2", "13", "What is the Heiligenstadt Testament associated with?", "Beethoven's hearing crisis and determination to continue creating music", "Mozart's final opera", "Berlioz's program symphony", "Wagner's theory of music drama"],

        ["W6P2", "14", "Which symphony did Beethoven initially associate with Napoleon?", "Symphony No. 3, Eroica", "Symphony No. 5", "Symphony No. 6, Pastoral", "Symphony No. 9"],

        ["W6P2", "14", "What characterizes Beethoven's heroic middle period?", "Expanded forms, rhythmic intensity and dramatic struggle", "Exclusive use of medieval modes", "Rejection of all thematic development", "Only miniature piano compositions"],

        ["W6P2", "15", "What is the form of the second movement of Beethoven's Fifth Symphony?", "Double theme and variations", "French overture", "Da capo aria", "Parallel organum"],

        ["W6P2", "16", "What is the third movement of Beethoven's Fifth Symphony?", "Scherzo", "Recitative", "Passacaglia", "Nocturne"],

        ["W6P2", "17", "In which key does Beethoven's Fifth Symphony triumphantly conclude?", "C major", "C minor", "D minor", "E-flat minor"],

        ["W6P2", "17", "Which instruments contribute to the expanded orchestral sound of Beethoven's Fifth Symphony finale?", "Piccolo and trombones", "Harpsichord and lute", "Electric guitar and synthesizer", "Solo organ and vocal chorus"],

        ["W6P2", "19", "How does Beethoven differ from Mozart in his treatment of inherited forms?", "He expands their scale and dramatic intensity", "He completely abandons all Classical forms", "He eliminates thematic development", "He returns exclusively to medieval polyphony"],

        ["W6P2", "20", "Which characteristic belongs to Beethoven's late compositional period?", "Structural experimentation and profound expressive concentration", "Exclusive use of simple court dances", "Avoidance of counterpoint", "Rejection of instrumental music"],

        ["W6P2", "20", "In which year did Beethoven's Ninth Symphony premiere?", "1824", "1808", "1830", "1791"],


        // ======================================
        // WEEK 7
        // Musical Theory
        // ======================================

        ["W7", "3–7", "What does a sharp do to a note?", "Raises it by a semitone", "Lowers it by a semitone", "Raises it by an octave", "Doubles its duration"],

        ["W7", "3–7", "What does a flat do to a note?", "Lowers it by a semitone", "Raises it by a semitone", "Changes its rhythmic duration", "Raises it by a perfect fifth"],

        ["W7", "3–7", "Which two notes are enharmonically equivalent on a standard piano keyboard?", "C-sharp and D-flat", "C-sharp and D-sharp", "C-natural and D-flat", "C-flat and C-sharp"],

        ["W7", "5", "How many quarter notes are equivalent to one whole note?", "Four", "Two", "Eight", "Six"],

        ["W7", "6", "What does the upper number of a 3/4 time signature indicate?", "Three beats per measure", "Three notes in the entire work", "Three changes of key", "Three instrumental parts"],

        ["W7", "6", "What does the lower number of a 4/4 time signature indicate?", "The quarter note is the beat unit", "Four sharps in the key signature", "Four measures in the piece", "Four simultaneous melodies"],

        ["W7", "14–16", "How many semitones are in a major third?", "Four", "Three", "Five", "Seven"],

        ["W7", "14–16", "How many semitones are in a minor third?", "Three", "Four", "Two", "Six"],

        ["W7", "14–16", "How many semitones are in a perfect fifth?", "Seven", "Five", "Six", "Eight"],

        ["W7", "14–16", "How many semitones are in an octave?", "Twelve", "Eight", "Seven", "Ten"],

        ["W7", "17–18", "Which notes form the C major scale?", "C D E F G A B", "C D E-flat F G A-flat B-flat", "C D-flat E F G-flat A B", "C D E F-sharp G A B-flat"],

        ["W7", "18–19", "What is the dominant note in C major?", "G", "F", "E", "B"],

        ["W7", "18–19", "What is the subdominant note in C major?", "F", "G", "A", "B"],

        ["W7", "20–21", "Which notes form a C major triad?", "C E G", "C E-flat G", "C F G", "C D G"],

        ["W7", "20–22", "Which notes form a C minor triad?", "C E-flat G", "C E G", "C F G", "C E-flat A"],

        ["W7", "20–21", "Which intervals build a major triad from bottom to top?", "Major third followed by minor third", "Minor third followed by major third", "Two minor thirds", "Two major thirds"],

        ["W7", "20–22", "Which intervals build a minor triad from bottom to top?", "Minor third followed by major third", "Major third followed by minor third", "Two major thirds", "Two perfect fourths"],

        ["W7", "20–23", "Which intervals build a diminished triad?", "Two minor thirds", "Two major thirds", "Major third followed by minor third", "Two perfect fifths"],

        ["W7", "21–25", "What does the Roman numeral I represent in a major key?", "Tonic major chord", "Dominant chord", "Subdominant chord", "Leading-tone chord"],

        ["W7", "21–25", "Which Roman numeral represents the dominant major chord?", "V", "IV", "I", "ii"],

        ["W7", "21–25", "Which Roman numeral represents the subdominant major chord?", "IV", "V", "vi", "iii"],

        ["W7", "22–23", "What changes when C natural minor becomes C harmonic minor?", "B-flat is raised to B-natural", "E-flat is raised to E-natural", "F becomes F-sharp", "G becomes G-sharp"],

        ["W7", "27–28", "Which chord progression strongly establishes the tonic?", "V–I", "ii–iii", "I–ii", "iii–vi"],


        // ======================================
        // WEEK 8 PART 1
        // War of the Romantics and French Music
        // ======================================

        ["W8P1", "2–4", "What was the central aesthetic disagreement in the War of the Romantics?", "The relationship between inherited musical forms and extra-musical expression", "Whether music should contain any rhythm", "Whether orchestras should use string instruments", "Whether music should be performed publicly"],

        ["W8P1", "4–5", "Which composer is particularly associated with the conservative Romantic camp?", "Johannes Brahms", "Franz Liszt", "Richard Wagner", "Hector Berlioz"],

        ["W8P1", "4–6", "Which composers are central to the New German School?", "Franz Liszt and Richard Wagner", "Johann Sebastian Bach and George Frideric Handel", "Wolfgang Amadeus Mozart and Joseph Haydn", "Claude Debussy and Maurice Ravel"],

        ["W8P1", "5", "What is the key of Brahms's Fourth Symphony?", "E minor", "D minor", "C minor", "G minor"],

        ["W8P1", "5", "Which historical technique connects Brahms's Fourth Symphony finale to earlier music?", "Variations over a recurring bass or harmonic pattern", "Twelve-tone serialism", "Gregorian chant without accompaniment", "Sprechstimme"],

        ["W8P1", "6", "What did the New German School emphasize?", "Programmatic ideas and the transformation of inherited musical forms", "Exclusive repetition of Classical-era structures", "The elimination of orchestral music", "The rejection of expressive harmony"],

        ["W8P1", "8–9", "Which historical conflict influenced French musical nationalism after 1870?", "Franco-Prussian War", "French Revolution", "Thirty Years' War", "Crimean War"],

        ["W8P1", "9", "What was a principal purpose of the Société Nationale de Musique?", "Promoting French instrumental music and composers", "Promoting Italian opera exclusively", "Eliminating instrumental music", "Preserving only medieval chant"],

        ["W8P1", "11", "Which instrument gives Saint-Saëns's Third Symphony its popular nickname?", "Organ", "Harpsichord", "Piano", "Violin"],

        ["W8P1", "11", "What is cyclic form?", "Recurrence and transformation of thematic material across movements", "A form in which all movements are unrelated", "An unaccompanied vocal form", "The repetition of a single measure without change"],

        ["W8P1", "11", "Which work demonstrates César Franck's symphonic approach to cyclicism?", "Symphony in D minor", "Symphony No. 4 in E minor", "Symphony No. 2, Resurrection", "Symphony No. 40 in G minor"],


        // ======================================
        // WEEK 8 PART 2
        // Verdi and Wagner
        // ======================================

        ["W8P2", "2–3", "Which Verdi opera is associated with Italian nationalistic sentiment?", "Nabucco", "L'Orfeo", "Tristan und Isolde", "Giulio Cesare"],

        ["W8P2", "3", "Which of the following works was composed by Giuseppe Verdi?", "Rigoletto", "The Magic Flute", "The Flying Dutchman", "Don Giovanni"],

        ["W8P2", "4", "Who is the principal female character in La traviata?", "Violetta", "Isolde", "Eurydice", "Cleopatra"],

        ["W8P2", "4", "What contrast is heard between Ah, fors'è lui and Sempre libera?", "Reflective lyrical singing followed by fast virtuosic expression", "A fugue followed by a passacaglia", "Medieval chant followed by organum", "A slow minuet followed by a trio"],

        ["W8P2", "4", "What does bel canto primarily emphasize?", "Beautiful, controlled and expressive singing", "The rejection of melodic singing", "Speech without musical pitches", "Only instrumental counterpoint"],

        ["W8P2", "5", "What does Gesamtkunstwerk mean?", "Total work of art", "Absolute instrumental music", "Unaccompanied sacred music", "Repeated bass pattern"],

        ["W8P2", "5–6", "Which opera cycle was composed by Richard Wagner?", "Der Ring des Nibelungen", "The Marriage of Figaro", "The Barber of Seville", "Giulio Cesare"],

        ["W8P2", "6–7", "What is a leitmotif?", "A recurring musical idea associated with a dramatic character, object or concept", "A compulsory orchestral cadence", "An unchanging bass accompaniment", "A type of medieval notation"],

        ["W8P2", "7", "Why is the Tristan chord important in the lecture?", "It creates harmonic ambiguity and delays resolution", "It establishes a completely conventional tonic cadence", "It demonstrates medieval parallel fifths", "It eliminates all chromatic notes"],

        ["W8P2", "7", "Which musical technique is particularly important in Wagner's Tristan und Isolde?", "Chromatic harmony and prolonged tension", "Strict unaccompanied monophony", "Simple strophic song form", "Regular Baroque dance rhythms"],

        ["W8P2", "7–8", "Which statement best distinguishes Wagner's music drama from traditional number opera?", "Wagner develops a continuous musical structure through interconnected motifs", "Wagner relies exclusively on separated da capo arias", "Wagner eliminates orchestral participation", "Wagner avoids thematic connections"],

        ["W8P2", "4–8", "Which comparison of Verdi and Wagner is most accurate?", "Verdi develops drama through vocal forms, while Wagner emphasizes continuous musical drama and leitmotifs", "Both compose exclusively medieval chant", "Verdi rejects the human voice, while Wagner rejects the orchestra", "Both abandon expressive harmony"],


        // ======================================
        // WEEK 9
        // Origins of Opera and Opera Seria
        // ======================================

        ["W9", "2–3", "Which ancient artistic tradition inspired the Florentine Camerata?", "Ancient Greek drama", "Medieval English madrigals", "Roman military marches", "French Impressionist painting"],

        ["W9", "2–3", "Why did early opera reformers oppose overly complicated vocal polyphony?", "It could obscure the meaning of the words", "It required too few instruments", "It made singing too quiet", "It prevented the use of any rhythm"],

        ["W9", "3", "What is monody?", "A single principal vocal melody with accompaniment", "Several independent unaccompanied melodies", "A purely instrumental fugue", "A chorus without any principal melody"],

        ["W9", "4", "Which Italian court employed Monteverdi before his appointment in Venice?", "The Gonzaga court in Mantua", "The Medici court in Florence only", "The Bourbon court in Paris", "The Habsburg court in Vienna"],

        ["W9", "4", "At which Venetian institution did Monteverdi later work?", "St Mark's Basilica", "La Scala", "Royal Academy of Music", "Bayreuth Festspielhaus"],

        ["W9", "5–6", "Which mythological figure is the protagonist of Monteverdi's L'Orfeo?", "Orpheus", "Odysseus", "Achilles", "Prometheus"],

        ["W9", "5–6", "Who is Orpheus's beloved in L'Orfeo?", "Eurydice", "Violetta", "Isolde", "Cleopatra"],

        ["W9", "9", "What was an important innovation in Monteverdi's instrumental writing?", "Specifying particular obligato instruments", "Prohibiting instruments from accompanying singers", "Using only one fixed instrument throughout the opera", "Removing all instrumental colour"],

        ["W9", "9–10", "How does Monteverdi's Tu sei morta express the text?", "Through flexible declamation and expressive musical gestures", "Through an unchanging dance rhythm", "Through strict instrumental sonata form", "Through twelve-tone serialism"],

        ["W9", "12–14", "What was the original social context of L'Orfeo's performance?", "Court entertainment supported by aristocratic patronage", "An outdoor commercial rock festival", "A public symphony concert in nineteenth-century Vienna", "A medieval church service"],

        ["W9", "14", "Which ruling family supported the production of L'Orfeo?", "Gonzaga", "Windsor", "Bourbon", "Hohenzollern"],

        ["W9", "15–16", "What does opera seria mean?", "Serious opera", "Comic opera", "Church opera", "Instrumental opera"],

        ["W9", "16", "How many acts were typically prescribed in Metastasio's opera seria model?", "Three", "One", "Four", "Five"],

        ["W9", "16", "Why were arias often placed at the ends of scenes in opera seria?", "They expressed a character's emotional response before the character exited", "They replaced all narrative development", "They introduced unrelated dance suites", "They provided purely instrumental transitions"],

        ["W9", "17", "Who wrote the libretto for Handel's Giulio Cesare?", "Nicola Haym", "Alessandro Striggio", "Pietro Metastasio", "Friedrich Schiller"],

        ["W9", "18–19", "What is the primary function of an aria?", "Expressing a character's emotional state", "Rapidly advancing the plot through speechlike dialogue", "Tuning the orchestra", "Introducing an instrumental dance"],

        ["W9", "18–19", "What is the primary function of recitative?", "Advancing the dramatic narrative", "Displaying an extended static emotional state only", "Presenting an instrumental fugue", "Repeating a dance theme"],

        ["W9", "19", "How does accompanied recitative differ from secco recitative?", "It uses orchestral accompaniment rather than sparse continuo alone", "It is always unaccompanied", "It contains no words", "It must follow ABA form"],

        ["W9", "20", "What typically happens when the A section returns in a da capo aria?", "The singer may introduce additional ornaments", "The singer must omit the melody", "The orchestra changes to Gregorian chant", "The work ends without repeating the A section"],

        ["W9", "20", "What is coloratura?", "Rapid elaborate vocal passages", "A repeated orchestral bass line", "A change from major to minor", "An early form of musical notation"],

        ["W9", "21", "Why were castrati historically employed in Baroque opera?", "To perform high vocal parts, including heroic male roles", "To provide instrumental accompaniment", "To replace all female characters", "To perform exclusively spoken dialogue"],

        ["W9", "21", "Which voice types commonly perform historical castrato roles today?", "Countertenors or mezzo-sopranos", "Only basses", "Only baritones", "Only tenors"],


        // ======================================
        // WEEK 10
        // Baroque Instrumental Music
        // ======================================

        ["W10P1", "2", "What is the traditional origin of the term Baroque?", "An irregularly shaped pearl", "A Greek musical mode", "A French court dance", "A type of German organ"],

        ["W10P1", "2–5", "Which qualities are associated with Baroque aesthetics?", "Grandeur, elaborate decoration and dynamic tension", "Extreme simplicity without decoration", "Complete rejection of dramatic expression", "Exclusive dependence on folk song"],

        ["W10P1", "5–6", "What is the Doctrine of Affections?", "The association of musical gestures with emotional states", "A system of twelve-tone composition", "The rejection of emotion in music", "A method of orchestral tuning"],

        ["W10P1", "6", "According to the lecture's discussion of Mattheson, which intervals are associated with joy?", "Expanding intervals", "Contracting intervals", "Unchanging pitches only", "Intervals that must be dissonant"],

        ["W10P1", "6", "According to the lecture's discussion of Mattheson, which intervals are associated with sadness?", "Contracting intervals", "Expanding intervals", "Only perfect fifths", "Only octaves"],

        ["W10P1", "12", "Which characteristic distinguishes Baroque meter from much earlier vocal music?", "More regular measures and precisely organized beats", "Complete absence of musical pulse", "Exclusive use of asymmetrical rhythm", "Prohibition of rhythmic organization"],

        ["W10P1", "13", "What are terraced dynamics?", "Relatively abrupt contrasts between dynamic levels", "Only gradual changes of loudness", "Unchanging tempo throughout a composition", "The elimination of dynamic contrast"],

        ["W10P1", "13", "How can contrasting instrumental groups create Baroque dynamic effects?", "By alternating smaller and larger performing forces", "By eliminating the bass line", "By removing all instrumental accompaniment", "By changing only the written key signature"],

        ["W10P1", "15–17", "For which monarch's court was the French overture developed?", "Louis XIV", "Ludwig II", "George III", "Napoleon Bonaparte"],

        ["W10P1", "15–16", "What characterizes the opening section of a French overture?", "A stately tempo and dotted rhythms", "Rapid unaccompanied vocal ornamentation", "Irregular atonal speech rhythms", "A light Classical scherzo"],

        ["W10P1", "17", "Which composer is associated with French court music and the French overture?", "Jean-Baptiste Lully", "Johannes Brahms", "Arnold Schoenberg", "Pérotin"],

        ["W10P1", "18", "In which city did Handel establish a major part of his career?", "London", "Leipzig", "Salzburg", "St Petersburg"],

        ["W10P1", "23–24", "What is the central structural principle of a passacaglia?", "Variations over a recurring bass or harmonic foundation", "Alternation of recitative and aria", "A single melody without accompaniment", "A sequence of unrelated musical themes"],

        ["W10P1", "24", "How long is the theme in Bach's C minor Passacaglia for organ?", "Eight measures", "Four measures", "Sixteen measures", "Two measures"],

        ["W10P1", "24", "What follows Bach's C minor organ Passacaglia?", "A fugue", "A minuet", "A da capo aria", "A concerto grosso"],

        ["W10P1", "27", "Which two composers are presented as masters of counterpoint?", "Johann Sebastian Bach and Giovanni Pierluigi da Palestrina", "Claude Debussy and Maurice Ravel", "George Gershwin and John Williams", "Franz Liszt and Hector Berlioz"],

        ["W10P1", "28–29", "What is the main theme of a fugue called?", "Subject", "Episode", "Coda", "Ripieno"],

        ["W10P1", "28–29", "What is a countersubject?", "A recurring melodic line accompanying the fugue subject", "The final cadence of an aria", "A passage without any melodic material", "The larger ensemble of a concerto"],

        ["W10P1", "28–29", "In which key does the fugue answer commonly enter after the initial tonic subject?", "Dominant", "Subdominant only", "Relative minor only", "A completely unrelated key"],

        ["W10P1", "28–33", "Which three components characterize the fugue structure discussed in class?", "Exposition, episodes and subject restatements", "Exposition, minuet and trio", "Recitative, aria and chorus", "Theme, cadenza and rondo"],

        ["W10P1", "28–29", "What often occurs in fugue episodes?", "Development of fragments through sequences", "Presentation of a completely unrelated opera plot", "Only silence between subject entries", "Replacement of counterpoint by spoken dialogue"],

        ["W10P1", "34", "What distinguishes chamber music from orchestral music in the lecture?", "Chamber music typically uses one player per part", "Chamber music requires a conductor and doubled parts", "Chamber music always uses a full orchestra", "Chamber music is always vocal"],

        ["W10P1", "35–36", "What distinguishes a solo concerto from a concerto grosso?", "A solo concerto contrasts one soloist with the ensemble, while a concerto grosso contrasts several soloists", "A solo concerto has no instruments", "A concerto grosso must contain a choir", "There is no difference in performing forces"],

        ["W10P1", "35", "What is a ripieno concerto?", "A concerto without specifically designated soloists", "A concerto featuring exactly one soloist", "An opera with an orchestral introduction", "A solo instrumental fugue"],

        ["W10P1", "36", "What does tutti mean?", "The full performing ensemble", "One solo singer", "The smallest instrumental group", "A repeated bass pattern"],

        ["W10P1", "36–37", "What is the concertino in a concerto grosso?", "The smaller group of soloists", "The entire orchestra", "The accompanying chorus", "The conductor"],

        ["W10P1", "36–37", "What is the ripieno?", "The larger accompanying ensemble", "The group of soloists", "A single unaccompanied voice", "An instrumental cadenza"],

        ["W10P1", "37", "What is ritornello form based on?", "A recurring ensemble section alternating with contrasting passages", "One theme repeated without any contrast", "Unaccompanied medieval chant", "A slow introduction followed by recitative"],

        ["W10P1", "37", "In which year did Bach dedicate his Brandenburg Concertos to the Margrave of Brandenburg?", "1721", "1607", "1750", "1824"],

        ["W10P1", "38", "What is a Baroque dance suite?", "A collection of stylized dance movements", "A single unaccompanied vocal melody", "An opera with a continuous plot", "A symphony in sonata form"],

        ["W10P1", "38", "Which dance is characteristically lively and often uses compound meter?", "Gigue", "Sarabande", "Minuet", "Polonaise"],

        ["W10P1", "38", "Which Handel composition contains the examinable Passacaglia?", "Keyboard Suite No. 7 in G minor, HWV 432", "Messiah", "Water Music", "Giulio Cesare"],


        // ======================================
        // WEEK 11 PART 1
        // Antiquity and Medieval Music
        // ======================================

        ["W11P1", "3–5", "What does the ancient Greek Doctrine of Ethos concern?", "The moral and emotional influence of music", "The formal structure of sonata form", "The commercial publication of music", "The repetition of a Baroque bass line"],

        ["W11P1", "4–5", "Which ancient Greek thinker is associated with mathematical relationships in music?", "Pythagoras", "Descartes", "Voltaire", "Rousseau"],

        ["W11P1", "6", "What makes the Seikilos Epitaph historically significant?", "It preserves an ancient Greek song with musical notation and text", "It is the first Romantic symphony", "It is an early Baroque opera", "It introduces twelve-tone serialism"],

        ["W11P1", "8–10", "What does a theocratic society emphasize?", "Religious authority in social and cultural life", "Complete separation of religion and society", "Commercial music publishing", "Individual artistic independence alone"],

        ["W11P1", "8", "Which event granted greater religious tolerance to Christians in the Roman Empire in 313 CE?", "Edict of Milan", "Council of Trent", "Congress of Vienna", "French Revolution"],

        ["W11P1", "9–10", "What was an important function of medieval church music?", "Preserving sacred texts and supporting worship", "Accompanying public opera spectacles", "Promoting nationalist symphonic poems", "Providing virtuosic piano entertainment"],

        ["W11P1", "11", "What are neumes?", "Early signs used to indicate melodic movement", "Baroque instrumental ornaments", "Romantic orchestral motifs", "Modern twelve-tone rows"],

        ["W11P1", "11", "What improvement made early musical notation more precise?", "The introduction of lines indicating pitch", "The removal of all written symbols", "The invention of recording technology", "The abandonment of vocal notation"],

        ["W11P1", "14", "What determines the rhythm of much Gregorian chant?", "The rhythm and stresses of the sacred text", "Regular orchestral dance rhythms", "The demands of a fixed drum pattern", "Twelve-tone serial organization"],

        ["W11P1", "14", "What does a conjunct melodic contour involve?", "Movement primarily by small steps", "Constant leaps of more than an octave", "Repeated notes with no melodic movement", "Multiple independent bass lines"],

        ["W11P1", "15–16", "Which musician is associated with the development of solmization and the Guidonian hand?", "Guido of Arezzo", "Pérotin", "Thomas Weelkes", "Giovanni Gabrieli"],

        ["W11P1", "24", "What is organum?", "Early polyphony developed from an existing chant", "A Romantic piano miniature", "An Italian opera aria", "A Classical orchestral form"],

        ["W11P1", "25", "What characterizes parallel organum?", "Voices move together at consonant intervals", "A single melody with no other voice", "Highly chromatic orchestral harmony", "An independent solo voice with piano accompaniment"],

        ["W11P1", "25–26", "What is oblique motion?", "One voice remains stationary while another moves", "Both voices move in opposite directions", "All voices move together in parallel", "All voices remain silent"],

        ["W11P1", "26", "How does free organum differ from strict parallel organum?", "It allows greater independence in the melodic movement of voices", "It eliminates the additional voice", "It requires every voice to move at a fixed interval", "It uses only instrumental accompaniment"],

        ["W11P1", "27", "What happens to the upper voice in florid organum?", "It elaborates multiple notes above sustained notes in the tenor", "It always sings exactly the same notes as the tenor", "It remains silent", "It performs spoken dialogue"],

        ["W11P1", "29", "Which composer is particularly associated with two-voice Notre Dame organum?", "Léonin", "Pérotin", "Thomas Weelkes", "Carlo Gesualdo"],

        ["W11P1", "29–32", "Which development is particularly associated with Pérotin?", "Three- and four-voice organum", "The invention of opera seria", "The symphonic poem", "Impressionist harmony"],

        ["W11P1", "28–30", "Why did rhythmic notation become increasingly important in medieval polyphony?", "Independent voices needed to be coordinated", "All voices had to become monophonic", "It prevented the use of consonant intervals", "Instrumental music had to be eliminated"],

        ["W11P1", "31–32", "Which medieval composition by Pérotin is included in the listening repertoire?", "Viderunt omnes", "Tu sei morta", "As Vesta Was", "Se la mia morte brami"],

        ["W11P1", "34", "Which factors contributed to the weakening of medieval church authority?", "Religious division, the Black Death and increasing secularization", "The invention of the piano alone", "The emergence of Romantic opera", "The development of twentieth-century recording"],


        // ======================================
        // WEEK 11 PART 2
        // Renaissance Music
        // ======================================

        ["W11P2", "2–3", "What does Renaissance literally mean?", "Rebirth", "Revolution", "Repetition", "Resolution"],

        ["W11P2", "2–4", "What intellectual movement is central to the Renaissance?", "Humanism", "Expressionism", "Serialism", "Neoclassicism"],

        ["W11P2", "2", "Which religious movement challenged the authority of the Catholic Church during the Renaissance?", "Protestant Reformation", "Counter-Reformation only", "The Enlightenment", "The Florentine Camerata"],

        ["W11P2", "4", "Why was musical complexity discussed at the Council of Trent?", "There was concern that elaborate polyphony could obscure sacred words", "There was concern that music lacked electric instruments", "There was concern about Romantic nationalism", "There was concern that opera contained too many arias"],

        ["W11P2", "5–6", "What is the Proper of the Mass?", "Texts that vary according to the particular liturgical occasion", "Texts that remain unchanged in every Mass", "A secular madrigal", "An instrumental introduction"],

        ["W11P2", "5–6", "Which of the following belongs to the Ordinary of the Mass?", "Kyrie", "A changing Introit", "A changing Gradual", "A changing Offertory"],

        ["W11P2", "5–7", "What is a cantus firmus?", "An existing melody used as the foundation of a new composition", "An improvised operatic cadenza", "A final symphonic movement", "An independent orchestral prelude"],

        ["W11P2", "7", "Which composer used the popular song L'homme armé as the basis of a Mass?", "Guillaume Du Fay", "Johannes Brahms", "Claude Debussy", "Richard Wagner"],

        ["W11P2", "8–10", "What distinguishes imitative polyphony?", "A musical idea enters successively in different voices", "One melody dominates a subordinate accompaniment", "All singers perform a single line in unison", "All musical phrases must be unrelated"],

        ["W11P2", "8", "What is non-imitative polyphony?", "Independent melodic lines without necessarily sharing the same motif", "A single melodic line without accompaniment", "A melody with subordinate chords", "An orchestral tutti followed by a solo"],

        ["W11P2", "8", "Which texture contains one predominant melody with supporting accompaniment?", "Homophony", "Imitative polyphony", "Monophony", "Parallel organum"],

        ["W11P2", "10", "Which Renaissance composer is associated with highly imitative sacred polyphony?", "Giovanni Pierluigi da Palestrina", "Franz Liszt", "Igor Stravinsky", "George Gershwin"],

        ["W11P2", "11", "What is a Renaissance madrigal?", "A secular vocal composition, often unaccompanied", "A Baroque instrumental concerto", "A Romantic piano sonata", "A medieval liturgical chant"],

        ["W11P2", "11", "What does through-composed mean in the context of a madrigal?", "Musical material changes with the unfolding text rather than repeating an identical stanza setting", "Every stanza must use exactly the same music", "The music contains no text", "The music consists entirely of repeated cadences"],

        ["W11P2", "12–13", "What is madrigalism?", "Musically depicting the meaning of individual words or phrases", "Removing the relationship between music and text", "Repeating a bass pattern throughout an aria", "Using a twelve-tone row"],

        ["W11P2", "12–13", "How might the word descending be represented through text painting?", "A descending melodic line", "An ascending melodic line", "A completely unrelated rhythmic figure", "A change of composer"],

        ["W11P2", "12–13", "Who is represented by Oriana in Weelkes's As Vesta Was?", "Queen Elizabeth I", "Queen Victoria", "Mary Shelley", "Harriet Smithson"],

        ["W11P2", "14–15", "Which musical characteristic distinguishes Gesualdo's madrigals?", "Extreme chromaticism and unusual harmonic relationships", "Strictly unchanging monophony", "Only major-key cadences", "Complete absence of expressive harmony"],

        ["W11P2", "14–15", "What does chromaticism involve?", "Using pitches outside the prevailing diatonic scale", "Using only pitches from one diatonic scale", "Removing every accidental from the music", "Using a fixed rhythmic meter"],

        ["W11P2", "18", "Who commonly provided institutional support for Renaissance musicians?", "The Church and wealthy aristocrats", "Only recording companies", "Only public radio stations", "Only cinema producers"],

        ["W11P2", "19", "What primarily determines rhythmic stress in Renaissance vocal music?", "The text and its syllables", "A permanently fixed instrumental drumbeat", "Electronic synchronization", "A twelve-tone pitch row"],

        ["W11P2", "19", "Which description best fits the Renaissance polyphonic ideal discussed in class?", "Horizontal unfolding of independent melodic lines", "Constant dramatic orchestral climaxes", "Extreme contrasts of amplified volume", "Complete dependence on a single accompanied melody"],


        // ======================================
        // WEEK 12
        // Modernism and Impressionism
        // ======================================

        ["W12", "3–10", "Which developments contributed to changes in twentieth-century musical culture?", "Industrialization, recording technology, transport and new media", "The exclusive return of medieval court culture", "The disappearance of technological development", "The elimination of public access to music"],

        ["W12", "7", "How did recording technology change musical listening?", "Music became available independently of a live performance", "Music could only be heard in opera houses", "Recorded performances became impossible", "All musical interpretation became identical"],

        ["W12", "11", "Which composer exemplifies the monumental scale of late Romantic symphonic music?", "Gustav Mahler", "Pérotin", "Thomas Weelkes", "Jean-Baptiste Lully"],

        ["W12", "11", "Which Richard Strauss composition appears as a late Romantic example?", "Don Juan", "Pierrot lunaire", "The Firebird", "La traviata"],

        ["W12", "12–15", "Which visual artist is associated with the origins of the term Impressionism?", "Claude Monet", "Edvard Munch", "Wassily Kandinsky", "Caspar David Friedrich"],

        ["W12", "13–18", "Which description best captures the Impressionist musical aesthetic?", "Nuance, atmosphere, colour and blurred harmonic direction", "Strictly functional harmony with regular cadences", "Harsh expression of unconscious inner conflict alone", "Exclusive use of medieval polyphonic forms"],

        ["W12", "14–16", "Which literary movement influenced Debussy?", "Symbolism", "Medieval Scholasticism", "Classical Rationalism", "Social Realism"],

        ["W12", "16", "Which group of poets is associated with French Symbolism?", "Mallarmé, Verlaine and Rimbaud", "Schiller, Goethe and Heine", "Shakespeare, Milton and Chaucer", "Dante, Petrarch and Boccaccio"],

        ["W12", "17–18", "How does Debussy often treat traditionally unstable harmonies?", "As colours or relatively stable sonorities without obligatory resolution", "As chords that must immediately resolve conventionally", "As sounds that must never appear", "As rhythms without identifiable pitch"],

        ["W12", "18", "Which pitch collections are associated with Impressionist music?", "Whole-tone, pentatonic and octatonic scales", "Only the major scale", "Only the harmonic minor scale", "Only twelve-tone serial rows"],

        ["W12", "16–18", "Which Debussy work is included in the final listening repertoire?", "Prélude à l'après-midi d'un faune", "La mer", "Clair de lune", "Pelléas et Mélisande"],

        ["W12", "16–18", "Which instrument introduces the principal opening melody of Prélude à l'après-midi d'un faune?", "Flute", "Trumpet", "Timpani", "Pipe organ"],


        // ======================================
        // WEEK 12
        // Igor Stravinsky
        // ======================================

        ["W12", "19", "Where was Igor Stravinsky born?", "St Petersburg", "Vienna", "Paris", "London"],

        ["W12", "19–20", "Which ballet company is associated with Stravinsky's early international success?", "Ballets Russes", "Royal Ballet", "Vienna State Opera", "Metropolitan Opera"],

        ["W12", "20", "In which year did The Firebird premiere?", "1910", "1912", "1913", "1924"],

        ["W12", "20", "What characterizes the Infernal Dance from The Firebird?", "Strong rhythmic drive and irregular accents", "Unaccompanied medieval chant", "A gentle unchanging nocturne texture", "A conventional da capo aria"],

        ["W12", "21", "In which year did The Rite of Spring premiere?", "1913", "1910", "1912", "1924"],

        ["W12", "21", "What is the dramatic subject of The Rite of Spring?", "Ancient Russian spring rituals and human sacrifice", "A nineteenth-century Parisian love story", "The resurrection of a Classical hero", "The myth of Orpheus and Eurydice"],

        ["W12", "21", "Which harmonies are combined in the repeated chord of the Dance of Adolescents?", "E-flat dominant seventh and E major", "C major and G major", "D minor and A minor", "F major and B-flat major"],

        ["W12", "21", "What makes the harmony of the Dance of Adolescents especially distinctive?", "A repeated complex chord functions as rhythmic material", "Every chord resolves through conventional cadences", "There is only one unaccompanied melodic pitch", "Harmony is absent from the composition"],

        ["W12", "20–21", "What is asymmetrical rhythm?", "Uneven groupings of beats or irregularly placed accents", "Strictly identical rhythmic groupings throughout", "A complete absence of rhythmic pulse", "A recurring sequence of major triads"],


        // ======================================
        // WEEK 12
        // Expressionism and Arnold Schoenberg
        // ======================================

        ["W12", "22–25", "Which visual artist is particularly associated with Expressionism?", "Edvard Munch", "Claude Monet", "Leonardo da Vinci", "Jacques-Louis David"],

        ["W12", "22–25", "Which thinker influenced the Expressionist interest in the unconscious?", "Sigmund Freud", "Isaac Newton", "Pythagoras", "Pietro Metastasio"],

        ["W12", "22", "What is the central contrast between Impressionism and Expressionism?", "Impressionism emphasizes perception and colour, while Expressionism emphasizes inner psychological experience", "Impressionism uses only vocal music, while Expressionism uses only instruments", "Impressionism is medieval, while Expressionism is Renaissance", "There is no meaningful aesthetic distinction"],

        ["W12", "26", "Which composer is central to the emancipation of dissonance?", "Arnold Schoenberg", "Wolfgang Amadeus Mozart", "George Frideric Handel", "Giovanni Pierluigi da Palestrina"],

        ["W12", "26", "Which composer taught Schoenberg counterpoint?", "Alexander von Zemlinsky", "Serge Diaghilev", "Johannes Brahms", "Nikolai Rimsky-Korsakov"],

        ["W12", "26", "Which early Schoenberg work still belongs to the late Romantic tonal tradition?", "Verklärte Nacht", "Pierrot lunaire", "The Rite of Spring", "Rhapsody in Blue"],

        ["W12", "26", "What does emancipation of dissonance mean?", "Dissonances no longer require conventional resolution to consonance", "Every dissonance must immediately resolve", "All music must use only consonant triads", "All melodies must be based on major scales"],

        ["W12", "26", "What became especially important in Schoenberg's music after abandoning conventional tonal hierarchy?", "Melody, polyphony and motivic development", "Only traditional dominant-tonic cadences", "Only recurring Baroque dance rhythms", "The elimination of thematic relationships"],

        ["W12", "27", "In which year was Pierrot lunaire composed?", "1912", "1910", "1913", "1924"],

        ["W12", "27", "Who wrote the original poems used in Pierrot lunaire?", "Albert Giraud", "Friedrich Schiller", "Stéphane Mallarmé", "Alessandro Striggio"],

        ["W12", "27", "Which performing forces are used in Pierrot lunaire?", "A female reciter and a small chamber ensemble", "A large symphony orchestra and mixed chorus", "A solo harpsichord", "An unaccompanied four-part choir"],

        ["W12", "27", "Which vocal technique is associated with Pierrot lunaire?", "Sprechstimme", "Bel canto", "Gregorian chant", "Parallel organum"],

        ["W12", "27", "What does Sprechstimme mean?", "A speech-voice technique between speaking and singing", "Rapid ornamental singing", "A repeated vocal bass pattern", "A form of unaccompanied sacred polyphony"],

        ["W12", "27–28", "Which combination of instruments belongs to the Pierrot lunaire ensemble?", "Piano, flute, clarinet, violin and cello", "Trumpets, trombones, timpani and organ", "Harpsichord, lute and recorders only", "Four pianos and a pipe organ"],

        ["W12", "28", "Which song opens Pierrot lunaire?", "Mondestrunken", "Sempre libera", "Tu sei morta", "Ode to Joy"],

        ["W12", "28", "What does the descending ostinato in Mondestrunken help depict?", "The imagery of flowing moonlight", "The rhythm of a military march", "A heroic victory celebration", "A Classical court dance"],

        ["W12", "28", "Which musical device helps unify the Pierrot lunaire cycle?", "A recurring Pierrot motive", "A repeated Classical minuet", "A fixed dominant-tonic cadence", "A conventional da capo aria structure"],


        // ======================================
        // WEEK 12
        // Later Twentieth-Century Musical Styles
        // ======================================

        ["W12", "29–31", "Which movement sought renewed emphasis on formal balance and craftsmanship after World War I?", "Neoclassicism", "Medieval organum", "Romantic nationalism", "Renaissance Humanism"],

        ["W12", "31", "Which composer is associated with twentieth-century neoclassicism?", "Igor Stravinsky", "Pérotin", "Claudio Monteverdi", "Hector Berlioz"],

        ["W12", "32", "Which description is associated with neo-Romantic music?", "Rich textures, expressive climaxes and comparatively accessible tonal language", "Exclusive use of medieval parallel fifths", "Complete rejection of emotional expression", "The elimination of all melodic ideas"],

        ["W12", "32", "Which composer appears in the lecture's neo-Romantic category?", "Samuel Barber", "Johann Sebastian Bach", "Thomas Weelkes", "Jean-Baptiste Lully"],

        ["W12", "33", "Which composer is associated with twentieth-century American musical nationalism?", "Aaron Copland", "Richard Wagner", "George Frideric Handel", "Giovanni Pierluigi da Palestrina"],

        ["W12", "33", "Which British composer incorporated folk music into a distinctive national style?", "Ralph Vaughan Williams", "John Williams", "George Gershwin", "Franz Liszt"],

        ["W12", "34", "What is a major characteristic of avant-garde music?", "Challenging traditional definitions and conventions of music", "Strict adherence to Classical-era rules", "Exclusive use of inherited dance forms", "Avoiding all experimentation"],

        ["W12", "34", "Which composer is associated with experimental avant-garde approaches?", "John Cage", "Wolfgang Amadeus Mozart", "Jean-Baptiste Lully", "George Frideric Handel"]

    ];


    // ==========================================
    // PART 9: ADDITIONAL VOCABULARY
    // ==========================================
    //
    // Format:
    //
    // [Term, Definition, Lecture ID, Slides]
    //
    // ==========================================

    const additionalVocabulary = [

        // Musical fundamentals

        ["Absolute music",
            "Instrumental music concerned primarily with musical structure rather than an explicit extra-musical narrative",
            "W8P1", "4–5"],

        ["Syncopation",
            "Rhythmic emphasis placed on normally weak beats or unexpected parts of the beat",
            "W2P2", "4–6"],

        ["Glissando",
            "A sliding movement between pitches",
            "W2P2", "7"],

        ["Rubato",
            "Expressive flexibility in musical timing",
            "W4", "7"],

        ["Thematic transformation",
            "Altering a theme's character, rhythm, harmony or orchestration while maintaining its identity",
            "W3P2", "14"],

        ["Symphonic poem",
            "A single-movement orchestral composition inspired by an extra-musical idea",
            "W4", "10"],

        ["Classical period",
            "Historical musical period associated with clarity, balance and formal intelligibility",
            "W6P1", "2–5"],

        ["Virtuoso",
            "A performer possessing exceptional technical and musical skill",
            "W3P2", "3–6"],

        ["Sublime",
            "An aesthetic experience of overwhelming grandeur, power or awe",
            "W5", "4"],

        ["Macabre",
            "Artistic interest in death, horror and disturbing supernatural imagery",
            "W5", "4–6"],


        // Musical forms and harmony

        ["Binary form",
            "A musical structure consisting of two principal sections, A and B",
            "W6P2", "18"],

        ["Ternary form",
            "A three-part musical structure commonly represented as ABA",
            "W6P2", "18"],

        ["Authentic cadence",
            "A harmonic closing gesture moving from the dominant to the tonic",
            "W6P2", "8"],

        ["Plagal cadence",
            "A harmonic closing gesture moving from the subdominant to the tonic",
            "W6P2", "8"],

        ["Deceptive cadence",
            "A progression that avoids an expected dominant-to-tonic resolution",
            "W6P2", "8"],

        ["Half cadence",
            "A phrase ending on the dominant rather than the tonic",
            "W6P2", "8"],

        ["Chord",
            "A combination of pitches sounding together",
            "W7", "20–25"],

        ["Subdominant",
            "The fourth degree of a diatonic scale",
            "W7", "18–25"],

        ["Leading tone",
            "A scale degree lying one semitone below and tending toward the tonic",
            "W7", "18–23"],

        ["Semitone",
            "The smallest interval between adjacent keys on a standard piano keyboard",
            "W7", "3–16"],

        ["Enharmonic equivalence",
            "Different written note names representing the same sounding pitch in equal temperament",
            "W7", "3–13"],

        ["Accidental",
            "A sharp, flat or natural that alters a written note's pitch",
            "W7", "3"],

        ["Chromaticism",
            "Use of pitches outside the prevailing diatonic scale",
            "W11P2", "14–15"],

        ["Roman numeral analysis",
            "Representation of chords according to their relationship to scale degrees",
            "W7", "21–25"],

        ["Cyclic form",
            "A structure unified through recurring or transformed themes across movements",
            "W8P1", "11"],


        // Opera

        ["Opera seria",
            "Serious Italian opera, commonly involving noble or heroic subjects",
            "W9", "15–16"],

        ["Libretto",
            "The text of an opera or other extended vocal work",
            "W9", "5, 17"],

        ["Cabaletta",
            "A fast concluding section of a multipart Italian operatic aria",
            "W8P2", "4"],

        ["Secco recitative",
            "Speechlike vocal writing accompanied by sparse continuo chords",
            "W9", "19"],

        ["Accompanied recitative",
            "Recitative supported by orchestral accompaniment",
            "W9", "19"],

        ["Stile rappresentativo",
            "An expressive declamatory vocal style associated with early opera",
            "W9", "9–10"],

        ["Obligato",
            "A specifically required instrumental part rather than an optional accompaniment",
            "W9", "9"],


        // Baroque music

        ["Baroque",
            "Historical period associated with grandeur, elaborate expression, regular meter and counterpoint",
            "W10P1", "2–14"],

        ["Basso continuo",
            "A continuing bass line supporting harmonic accompaniment",
            "W10P1", "35–37"],

        ["Terraced dynamics",
            "Relatively abrupt contrasts between levels of loudness",
            "W10P1", "13"],

        ["Dotted rhythm",
            "A rhythmic pattern combining relatively long and short note values",
            "W10P1", "15–16"],

        ["Subject",
            "The principal musical theme of a fugue",
            "W10P1", "28–29"],

        ["Countersubject",
            "A recurring melodic line accompanying the fugue subject",
            "W10P1", "28–29"],

        ["Sequence",
            "Repetition of a musical pattern at a different pitch level",
            "W10P1", "28–33"],

        ["Concerto grosso",
            "A concerto contrasting a smaller group of soloists with a larger ensemble",
            "W10P1", "35–37"],

        ["Solo concerto",
            "A concerto contrasting a single soloist with an ensemble",
            "W10P1", "35"],

        ["Ripieno concerto",
            "A concerto without specifically designated soloists",
            "W10P1", "35"],

        ["Tutti",
            "The entire performing ensemble",
            "W10P1", "36"],

        ["Dance suite",
            "A collection of stylized dance movements",
            "W10P1", "38"],

        ["Sarabande",
            "A slow dance in triple meter, characteristically emphasizing the second beat",
            "W10P1", "38"],

        ["Gigue",
            "A lively dance commonly written in compound meter",
            "W10P1", "38"],


        // Medieval and Renaissance music

        ["Monophony",
            "Musical texture consisting of one melodic line",
            "W11P1", "14"],

        ["Parallel organum",
            "Early polyphony in which voices move together at consonant intervals",
            "W11P1", "24–25"],

        ["Free organum",
            "Organum permitting greater melodic independence between voices",
            "W11P1", "26"],

        ["Florid organum",
            "Organum featuring an elaborate upper voice above sustained chant notes",
            "W11P1", "27"],

        ["Oblique motion",
            "One voice moves while another remains stationary",
            "W11P1", "25–26"],

        ["Conjunct melody",
            "A melody moving mainly through small stepwise intervals",
            "W11P1", "14"],

        ["Solfeggio",
            "A system of syllables used to identify and sing musical pitches",
            "W11P1", "15–16"],

        ["Hexachord",
            "A six-note pitch framework used in medieval musical teaching",
            "W11P1", "15–16"],

        ["Greek modes",
            "Ancient Greek frameworks for organizing pitches and their associated expressive qualities",
            "W11P1", "4–5"],

        ["Ordinary of the Mass",
            "Liturgical texts that remain unchanged from one Mass to another",
            "W11P2", "5–6"],

        ["Proper of the Mass",
            "Liturgical texts that vary according to the occasion",
            "W11P2", "5–6"],

        ["Imitative polyphony",
            "Multiple melodic voices that introduce shared musical ideas successively",
            "W11P2", "8–10"],

        ["Non-imitative polyphony",
            "Multiple independent melodic lines that need not imitate the same material",
            "W11P2", "8"],

        ["Madrigalism",
            "Musical gestures that depict particular words or images in a madrigal",
            "W11P2", "11–13"],

        ["Through-composed",
            "Music whose setting changes as the text progresses rather than repeating identical stanzas",
            "W11P2", "11"],


        // Twentieth-century music

        ["Timbre",
            "The distinctive colour or quality of a musical sound",
            "W12", "13–18"],

        ["Symbolism",
            "An artistic and literary approach using suggestion and imagery rather than direct representation",
            "W12", "14–16"],

        ["Whole-tone scale",
            "A scale consisting entirely of whole-tone intervals",
            "W12", "18"],

        ["Pentatonic scale",
            "A scale containing five distinct pitches per octave",
            "W12", "18"],

        ["Octatonic scale",
            "An eight-note scale commonly alternating whole tones and semitones",
            "W12", "18"],

        ["Bitonality",
            "The simultaneous use of two tonal centres or tonal layers",
            "W12", "21"],

        ["Ostinato",
            "A persistently recurring rhythmic or melodic pattern",
            "W12", "28"],

        ["Atonality",
            "Music without a conventional central tonic hierarchy",
            "W12", "26"],

        ["Emancipation of dissonance",
            "Treating dissonance as structurally valid without obligatory conventional resolution",
            "W12", "26"],

        ["Neoclassicism",
            "A twentieth-century approach renewing earlier ideals of form, balance and craftsmanship",
            "W12", "31"],

        ["Neo-Romanticism",
            "A modern approach reviving expressive Romantic sonorities and dramatic musical language",
            "W12", "32"],

        ["Avant-garde",
            "Experimental artistic approaches that challenge established conventions",
            "W12", "34"]

    ];


    // ==========================================
    // PART 10: REGISTER THE NEW QUESTIONS
    // ==========================================
    //
    // Existing questions remain in their original
    // positions to preserve saved progress IDs.
    //
    // New lecture references are registered
    // automatically.
    //
    // ==========================================

    const lectureNames = {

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


    D.lectures = {

        ...lectureNames,

        ...(D.lectures || {})

    };


    D.factReferences =
        D.factReferences || {};


    D.vocabReferences =
        D.vocabReferences || {};


    const originalFactCount = D.facts.length;

    const originalVocabCount = D.vocab.length;


    // ------------------------------------------
    // Count original questions within each week
    // ------------------------------------------

    const weekCounts = {};

    for (const fact of D.facts) {

        const week = String(fact[0]);

        weekCounts[week] =
            (weekCounts[week] || 0) + 1;

    }


    // ------------------------------------------
    // Ensure the reference arrays are aligned
    // with the existing question bank.
    // ------------------------------------------

    for (const [week, count] of Object.entries(weekCounts)) {

        if (!Array.isArray(D.factReferences[week])) {

            D.factReferences[week] = [];

        }

        while (D.factReferences[week].length < count) {

            D.factReferences[week].push([]);

        }

    }


    // ------------------------------------------
    // Prevent duplicate questions.
    // ------------------------------------------

    const normalize = value => String(value)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");


    const existingQuestions = new Set(

        D.facts.map(fact =>
            normalize(fact[1])
        )

    );


    // ------------------------------------------
    // Append additional theory questions.
    // ------------------------------------------

    for (const item of additionalQuestions) {

        const [

            lectureId,

            slides,

            question,

            correctAnswer,

            wrong1,

            wrong2,

            wrong3

        ] = item;


        const questionKey = normalize(question);


        if (existingQuestions.has(questionKey)) {

            continue;

        }


        const weekMatch = lectureId.match(/^W(\d+)/);

        if (!weekMatch) {

            console.warn(
                "Invalid lecture ID:",
                lectureId
            );

            continue;

        }


        const week = weekMatch[1];


        if (!Array.isArray(D.factReferences[week])) {

            D.factReferences[week] = [];

        }


        // Original fact format expected by app.js.

        D.facts.push([

            week,

            question,

            correctAnswer,

            wrong1,

            wrong2,

            wrong3

        ]);


        // Register matching lecture reference.

        D.factReferences[week].push([

            [lectureId, slides]

        ]);


        existingQuestions.add(questionKey);

    }


    // ------------------------------------------
    // Append additional vocabulary.
    // ------------------------------------------

    const existingTerms = new Set(

        D.vocab.map(item =>
            normalize(item[0])
        )

    );


    for (const item of additionalVocabulary) {

        const [

            term,

            definition,

            lectureId,

            slides

        ] = item;


        const termKey = normalize(term);


        if (existingTerms.has(termKey)) {

            continue;

        }


        D.vocab.push([

            term,

            definition

        ]);


        D.vocabReferences[term] = [

            [lectureId, slides]

        ];


        existingTerms.add(termKey);

    }


    // ==========================================
    // PART 11: REFERENCE LOOKUP
    // ==========================================
    //
    // Compatible with the previous app.js.
    //
    // ==========================================

    D.resolveReferences = function (references) {

        return (references || []).map(

            ([lectureId, slides]) => ({

                lectureId: lectureId,

                lecture:

                    D.lectures[lectureId]

                    || lectureId,

                slides: slides

            })

        );

    };


    D.getVocabReferences = function (term) {

        return D.resolveReferences(

            D.vocabReferences[term] || []

        );

    };


    D.getFactReferences = function (factIndex) {

        const fact = D.facts[factIndex];

        if (!fact) {

            return [];

        }


        const week = String(fact[0]);


        const indexWithinWeek = D.facts

            .slice(0, factIndex)

            .filter(item =>

                String(item[0]) === week

            )

            .length;


        return D.resolveReferences(

            D.factReferences[week]?.[
                indexWithinWeek
            ] || []

        );

    };


    // ==========================================
    // PART 12: VALIDATION AND SUMMARY
    // ==========================================

    const finalWeekCounts = {};


    for (const fact of D.facts) {

        const week = String(fact[0]);

        finalWeekCounts[week] =

            (finalWeekCounts[week] || 0) + 1;

    }


    D.expandedTheoryV1 = true;


    console.log(

        "HUMA1102 expanded data loaded."

    );


    console.log(

        "Original theory questions:",

        originalFactCount

    );


    console.log(

        "Additional theory questions:",

        D.facts.length - originalFactCount

    );


    console.log(

        "Total theory questions:",

        D.facts.length

    );


    console.log(

        "Original vocabulary terms:",

        originalVocabCount

    );


    console.log(

        "Additional vocabulary terms:",

        D.vocab.length - originalVocabCount

    );


    console.log(

        "Total vocabulary terms:",

        D.vocab.length

    );


    console.log(

        "Questions by lecture week:"

    );


    console.table(finalWeekCounts);


    // Check that every week's reference array
    // corresponds to its number of questions.

    for (const [week, count] of Object.entries(finalWeekCounts)) {

        const referenceCount =

            D.factReferences[week]?.length || 0;


        if (referenceCount !== count) {

            console.warn(

                "Reference count mismatch for Week",

                week,

                "Questions:", count,

                "References:", referenceCount

            );

        }

    }

})();
